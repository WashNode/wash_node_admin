import { Component, ViewChild, OnInit } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute, Router } from "@angular/router";
import { faEdit, faCar, faTrash } from "@fortawesome/free-solid-svg-icons";
import {
    API,
    APIDefinition,
    Columns,
    Config,
    DefaultConfig,
} from "ngx-easy-table";
import { Vendor } from "src/app/models/vendor";
import { VendorService } from "src/app/services/vendor.service";
import { Utils } from "src/app/utils";

@Component({
    selector: "app-vendors",
    templateUrl: "./vendors.component.html",
    styleUrls: ["./vendors.component.scss"],
})
export class VendorsComponent implements OnInit {
    @ViewChild("table")
    table!: APIDefinition;
    public columns!: Columns[];
    public configuration!: Config;
    public data!: Array<Vendor>;
    public fontIcons = {
        faEdit,
        faCar,
        faTrash,
    };

    constructor(
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private titleService: Title,
        private vendorService: VendorService
    ) {
        this.activatedRoute.data.subscribe((res) => {
            this.data = res["data"].data.vendors;
        });
    }

    ngOnInit(): void {
        this.titleService.setTitle("Vendors");
        this.configuration = { ...DefaultConfig };
        this.configuration.searchEnabled = true;
        this.configuration.resizeColumn = true;
        this.configuration.fixedColumnWidth = false;
        this.configuration.detailsTemplate = true;
        this.configuration.showDetailsArrow = false;
        this.columns = [
            { key: "shopName", title: "Shop Name" },
            { key: "ownerName", title: "Owner Name" },
            { key: "email", title: "Email" },
            { key: "phoneNumber", title: "Phone Number" },
            { key: "establishmentYear", title: "Establishment Year" },
            { key: "actions", title: "", searchEnabled: false },
        ];
        this.setClass("table table-striped table-sm");
    }

    private setClass(name: string): void {
        this.table?.apiEvent({
            type: API.setTableClass,
            value: name,
        });
    }

    public editVendor(event: Event, vendorId: string) {
        event.stopPropagation();
        this.router.navigateByUrl(`/vendors/edit/${vendorId}`);
    }

    private handleError() {
        Utils.unBlockPage();
        Utils.showNotification(`Error on deleting the vendor`, "error");
    }

    public async deleteVendor(event: Event, vendorId: string) {
        event.stopPropagation();
        Utils.blockPage();
        this.vendorService.deleteVendor(vendorId).subscribe({
            next: () => {
                this.data = this.data.filter(
                    (vendor) => vendor._id !== vendorId
                );
                Utils.showNotification(`Deleted Successfully`, "success");
            },
            error: this.handleError,
        });
    }

    public showBookings(event: Event, vendorId: string) {
        event.stopPropagation();
        this.router.navigateByUrl(`/bookings?requestTo=${vendorId}`);
    }
}
