import { Component, ViewChild, OnInit } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import {
    faArrowDown,
    faArrowUp,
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
import { Booking } from "src/app/models/booking";
import { Vendor } from "src/app/models/vendor";
import { BookingService } from "src/app/services/booking.service";
import { Utils } from "src/app/utils";
@Component({
    selector: "app-bookings",
    templateUrl: "./bookings.component.html",
    styleUrls: ["./bookings.component.scss"],
})
export class BookingsComponent implements OnInit {
    @ViewChild("table")
    table!: APIDefinition;
    public columns!: Columns[];
    public configuration!: Config;
    public data: Array<Booking> = [];
    public toggledRows = new Set<number>();

    public selectedVendor = "";
    public selectedCustomer = "";
    public customerType = "go2wash";
    public vendors: Array<Vendor> = [];
    public customers: Array<Customer> = [];

    public fontIcons = {
        faArrowDown,
        faArrowUp,
        faFileExport,
    };

    constructor(
        private activatedRoute: ActivatedRoute,
        private titleService: Title,
        private bookingService: BookingService
    ) {
        this.activatedRoute.data.subscribe((res) => {
            this.data = res["data"].data;
            this.vendors = res["defaults"].data.vendors;
            this.customers = res["defaults"].data.customers;
        });
        this.activatedRoute.queryParams.subscribe((res) => {
            this.setQueryParams(res);
        });
    }

    private setQueryParams({ requestTo = "", requestBy = "" }) {
        this.selectedVendor = requestTo;
        this.selectedCustomer = requestBy;
    }
    ngOnInit(): void {
        this.titleService.setTitle("Bookings");
        this.configuration = { ...DefaultConfig };
        this.configuration.searchEnabled = false;
        this.configuration.resizeColumn = true;
        this.configuration.fixedColumnWidth = false;
        this.configuration.detailsTemplate = true;
        this.configuration.showDetailsArrow = false;
        this.columns = [
            { key: "referenceId", title: "BookingId" },
            { key: "requestBy", title: "Customer Name" },
            { key: "requestBy", title: "Customer Number" },
            { key: "requestTo", title: "Shop Name" },
            { key: "date", title: "Date" },
            { key: "timeslot", title: "Slot Time" },
            { key: "requestStatus", title: "Status" },
            { key: "servicedBy", title: "servicedBy" },
            { key: "actions", title: "" },
        ];
        this.setClass("table table-striped table-sm");
    }

    private setClass(name: string): void {
        this.table?.apiEvent({
            type: API.setTableClass,
            value: name,
        });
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

    private handleServicesCreate(response: ApiResponse) {
        if (response.success) {
            this.data = response.data.bookings;
        } else {
            this.handleError();
        }
    }

    private handleBookingExport(response: ApiResponse) {
        if (response.success) {
            window.open(response.data.url, "_target");
        } else {
            this.handleError();
        }
        Utils.unBlockPage();
    }

    private handleError() {
        Utils.showNotification(`Error on filtering the service`, "error");
    }

    private getFilteredBookings(): void {
        this.bookingService
            .getBookings({
                requestBy: this.selectedCustomer,
                requestTo: this.selectedVendor,
            })
            .subscribe({
                next: (res) => this.handleServicesCreate(res as ApiResponse),
                error: this.handleError,
            });
    }

    public onSelectChange(): void {
        this.getFilteredBookings();
    }

    public exportReport(event: Event): void {
        event.stopPropagation();
        Utils.blockPage();
        this.bookingService.exportReport().subscribe({
            next: (res) => this.handleBookingExport(res as ApiResponse),
            error: this.handleError,
        });
    }
}
