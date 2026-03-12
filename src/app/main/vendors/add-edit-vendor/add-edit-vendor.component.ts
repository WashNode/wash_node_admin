import { Component } from "@angular/core";
import { NgForm } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { MdbModalService } from "mdb-angular-ui-kit/modal";
import { ConfirmDialogComponent } from "src/app/components/confirm-dialog/confirm-dialog/confirm-dialog.component";
import { ApiResponse } from "src/app/models/ApiResponse";
import { Discount } from "src/app/models/discount";
import { Service } from "src/app/models/service-category";
import { Vendor } from "src/app/models/vendor";
import { VendorMappedService } from "src/app/models/vendor-mapped-service";
import { Zone } from "src/app/models/zone";
import { VendorService } from "src/app/services/vendor.service";
import { Utils } from "src/app/utils";

@Component({
    selector: "app-add-edit-vendor",
    templateUrl: "./add-edit-vendor.component.html",
    styleUrls: ["./add-edit-vendor.component.scss"],
})
export class AddEditVendorComponent {
    public type = "Add";
    public vendor = new Vendor();
    public vendorImages: Array<string | ArrayBuffer | null> = [];
    public uploadedImages: Array<string | ArrayBuffer | File | null> = [];
    public allServices: Array<Service> = [];
    public vendorServices: Array<VendorMappedService> = [];
    public fontIcons = {
        faTrash,
    };

    public zones: Array<Zone> = [];

    public discounts: Array<Discount> = [];

    constructor(
        private modalService: MdbModalService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private vendorService: VendorService
    ) {
        this.activatedRoute.data.subscribe((res) => {
            this.type = res["type"];
            this.zones = res["data"].data.allZones;
            this.discounts = res["data"].data.allDiscounts;
            this.allServices = res["data"].data.allServices || [];
            if (this.type === "Edit") {
                this.vendor = res["data"].data.vendor;
                this.vendorImages = this.vendor?.images || [];
                this.vendorServices = res["data"].data.vendor.services.map(
                    (service: {
                        serviceId: { _id: string; serviceName: string };
                        servicePrice: number;
                        serviceIncludes: string;
                        isMinAmount: boolean;
                    }) => ({
                        serviceId: service.serviceId._id,
                        serviceName: service.serviceId.serviceName,
                        servicePrice: service.servicePrice,
                        serviceIncludes: service.serviceIncludes,
                        isMinAmount: service.isMinAmount,
                    })
                );
                this.vendor.discount =
                    res["data"].data?.vendor?.discount?.map(
                        (discount: Discount) => discount._id
                    ) || [];
            }
        });
    }

    private handleVendorCreate(response: ApiResponse) {
        if (response.success) {
            Utils.showNotification("Created successfully!", "success");
            this.router.navigateByUrl("/vendors");
        } else {
            this.handleError();
        }
    }

    private handleVendorUpdate(response: ApiResponse) {
        Utils.unBlockPage();
        if (response.success) {
            Utils.showNotification("Updated successfully!", "success");
        } else {
            this.handleError();
        }
    }

    private handleError() {
        Utils.unBlockPage();
        const type = this.type == "Add" ? "creating" : "updating";
        Utils.showNotification(`Error on ${type} the vendor`, "error");
    }

    public onSubmit(vendorForm: NgForm): void {
        if (!vendorForm.valid) {
            Utils.showNotification("Invalid details!", "error");
            return;
        }
        const formData = new FormData();
        if (this.uploadedImages.length) {
            for (const uploadedImage of this.uploadedImages) {
                formData.append(`formImage`, uploadedImage as string);
            }
        }
        const images = this.vendorImages.filter(
            (image) => (image as string).indexOf("https://") > -1
        );
        Utils.blockPage();
        if (this.type === "Add") {
            formData.append(
                "formData",
                JSON.stringify({
                    ...vendorForm.value,
                    services: this.vendorServices,
                })
            );
            this.vendorService.createNewVendor(formData).subscribe({
                next: (res) => this.handleVendorCreate(res as ApiResponse),
                error: this.handleError,
            });
        } else {
            formData.append(
                "formData",
                JSON.stringify({
                    _id: this.vendor._id,
                    ...vendorForm.value,
                    services: this.vendorServices,
                    images,
                })
            );
            this.vendorService.updateVendor(formData).subscribe({
                next: (res) => this.handleVendorUpdate(res as ApiResponse),
                error: this.handleError,
            });
        }
    }

    public discardAddEdit(event: Event): void {
        event.stopPropagation();
        const modalRef = this.modalService.open(ConfirmDialogComponent, {
            data: {
                title: "Discard title",
                description: "Are you sure want to discard the changes?",
            },
        });
        modalRef.onClose.subscribe((canClose: boolean) => {
            if (canClose) {
                this.router.navigateByUrl("/vendors");
            }
        });
    }

    public imagesSelected(files: File[]): void {
        console.log("Event ", files);
        if (files.length > 0) {
            // tslint:disable-next-line: prefer-for-of
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const size = file.size ? file.size : 0;
                const byte = 8242880; // 5 mb
                if (size <= byte) {
                    const reader = new FileReader();
                    reader.onload = () => {
                        this.vendorImages = [
                            ...this.vendorImages,
                            reader.result,
                        ];
                    };
                    reader.readAsDataURL(file);
                    this.uploadedImages = [...this.uploadedImages, file];
                }
            }
        }
    }

    public vendorServiceSelected(serviceId: string) {
        const selectedService = this.allServices.find(
            (service) => service._id === serviceId
        );
        this.vendorServices.pop();
        this.vendorServices.push({
            serviceId: selectedService?._id || "",
            serviceName: selectedService?.serviceName || "",
            servicePrice: selectedService?.servicePrice || 0,
            serviceIncludes: selectedService?.serviceIncludes || "",
            isMinAmount: false,
        });
    }

    public deleteSelectedImage(
        deletedImage: Event | string | ArrayBuffer | null
    ): void {
        this.vendorImages = this.vendorImages.filter(
            (vendorImage: string | ArrayBuffer | null) =>
                vendorImage !== deletedImage
        );
        this.uploadedImages = this.uploadedImages.filter(
            (vendorImage: string | File | ArrayBuffer | null) =>
                vendorImage !== deletedImage
        );
    }
    public addNewService(event: Event): void {
        event.stopPropagation();
        this.vendorServices.push(new VendorMappedService());
    }

    public isServiceNotSelected(service: Service): boolean {
        return this.vendorServices.every(
            (vendorService) => vendorService.serviceId !== service._id
        );
    }

    public getServicesToSelect(): Array<Service> {
        return this.allServices.filter(this.isServiceNotSelected.bind(this));
    }

    public deleteVendorService(event: Event, serviceId: string): void {
        event.stopPropagation();
        this.vendorServices = this.vendorServices.filter(
            (vendorService) => vendorService.serviceId !== serviceId
        );
    }
}
