import { Component } from "@angular/core";
import { NgForm } from "@angular/forms";
import { Router, ActivatedRoute } from "@angular/router";
import { MdbModalService } from "mdb-angular-ui-kit/modal";
import { ConfirmDialogComponent } from "src/app/components/confirm-dialog/confirm-dialog/confirm-dialog.component";
import { ApiResponse } from "src/app/models/ApiResponse";
import { Service } from "src/app/models/service-category";
import { ServicesService } from "src/app/services/services.service";
import { Utils } from "src/app/utils";

@Component({
    selector: "app-service-add-edit",
    templateUrl: "./service-add-edit.component.html",
    styleUrls: ["./service-add-edit.component.scss"],
})
export class ServiceAddEditComponent {
    public type!: string;
    public service: Service = new Service();
    constructor(
        private modalService: MdbModalService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private servicesService: ServicesService
    ) {
        this.activatedRoute.data.subscribe((res) => {
            this.type = res["type"];
            if (this.type === "Edit") {
                this.service = res["data"].data.service;
            }
        });
    }

    private handleServicesCreate(response: ApiResponse) {
        if (response.success) {
            Utils.showNotification("Created successfully!", "success");
            this.router.navigateByUrl("/services");
        } else {
            this.handleError();
        }
    }

    private handleError() {
        const type = this.type == "Add" ? "creating" : "updating";
        Utils.showNotification(`Error on ${type} the service`, "error");
    }

    private handleServiceUpdate(response: ApiResponse) {
        if (response.success) {
            Utils.showNotification("Updated successfully!", "success");
        } else {
            this.handleError();
        }
    }

    public onSubmit(serviceForm: NgForm): void {
        if (!serviceForm.valid) {
            Utils.showNotification("Invalid details!", "error");
            return;
        }
        if (this.type === "Add") {
            this.servicesService.createNewService(serviceForm.value).subscribe({
                next: (res) => this.handleServicesCreate(res as ApiResponse),
                error: this.handleError,
            });
        } else {
            this.servicesService
                .updateService({ _id: this.service._id, ...serviceForm.value })
                .subscribe({
                    next: (res) => this.handleServiceUpdate(res as ApiResponse),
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
                this.router.navigateByUrl("/services");
            }
        });
    }
}
