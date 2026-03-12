import { Component, ViewChild, OnInit } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute, Router } from "@angular/router";
import {
    faArrowDown,
    faArrowUp,
    faCar,
    faFileExport,
} from "@fortawesome/free-solid-svg-icons";
import {
    API,
    APIDefinition,
    Columns,
    Config,
    DefaultConfig,
} from "ngx-easy-table";
import { ApiResponse } from "src/app/models/ApiResponse";
import { Customer } from "src/app/models/Customer";
import { CustomerService } from "src/app/services/customer.service";
import { Utils } from "src/app/utils";

@Component({
    selector: "app-customer",
    templateUrl: "./customer.component.html",
    styleUrls: ["./customer.component.scss"],
})
export class CustomerComponent implements OnInit {
    @ViewChild("table")
    table!: APIDefinition;
    public columns!: Columns[];
    public configuration!: Config;
    public data: Array<Customer> = [];
    public toggledRows = new Set<number>();
    public fontIcons = {
        faArrowDown,
        faArrowUp,
        faCar,
        faFileExport,
    };
    constructor(
        private activatedRoute: ActivatedRoute,
        private titleService: Title,
        private router: Router,
        private customerService: CustomerService
    ) {
        this.titleService.setTitle("Customers");
        this.activatedRoute.data.subscribe((res) => {
            this.data = res["data"].data.customers;
        });
    }

    ngOnInit(): void {
        this.configuration = { ...DefaultConfig };
        this.configuration.searchEnabled = true;
        this.configuration.resizeColumn = true;
        this.configuration.fixedColumnWidth = false;
        this.configuration.detailsTemplate = true;
        this.configuration.showDetailsArrow = false;
        this.columns = [
            { key: "name", title: "Name" },
            { key: "email", title: "Email" },
            { key: "phoneNumber", title: "Phone Number" },
            { key: "action", title: "", searchEnabled: false },
        ];
        this.setClass("table table-striped table-sm");
    }

    public expandRow(event: Event, index: number) {
        event.stopPropagation();
        this.table?.apiEvent({
            type: API.toggleRowIndex,
            value: index,
        });
        if (this.toggledRows.has(index)) {
            this.toggledRows.delete(index);
        } else {
            this.toggledRows.add(index);
        }
    }

    private setClass(name: string): void {
        this.table?.apiEvent({
            type: API.setTableClass,
            value: name,
        });
    }

    public showBookings(event: Event, customerId: string) {
        event.stopPropagation();
        this.router.navigateByUrl(`/bookings?requestBy=${customerId}`);
    }

    private handleError() {
        Utils.showNotification(`Error on filtering the service`, "error");
    }

    private handleCustomerExport(response: ApiResponse) {
        if (response.success) {
            window.open(response.data.url, "_target");
        } else {
            this.handleError();
        }
        Utils.unBlockPage();
    }
    public exportReport(event: Event): void {
        event.stopPropagation();
        Utils.blockPage();
        this.customerService.exportReport().subscribe({
            next: (res) => this.handleCustomerExport(res as ApiResponse),
            error: this.handleError,
        });
    }
}
