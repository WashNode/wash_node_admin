import { Component, OnInit } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import {
    faUser,
    faAddressCard,
    faWrench,
} from "@fortawesome/free-solid-svg-icons";

@Component({
    selector: "app-dashboard",
    templateUrl: "./dashboard.component.html",
    styleUrls: ["./dashboard.component.scss"],
})
export class DashboardComponent implements OnInit {
    public totalVendors = 0;
    public cardCounts = {
        vendorCount: 0,
        serviceCount: 0,
        customerCount: 0,
        newBookings: 0,
        totalBookings: 0,
    };
    public fontIcons = {
        faUser,
        faAddressCard,
        faWrench,
    };

    constructor(
        private activatedRoute: ActivatedRoute,
        private titleService: Title
    ) {
        this.activatedRoute.data.subscribe((res) => {
            this.cardCounts = res["data"].data;
        });
    }

    ngOnInit(): void {
        this.titleService.setTitle("Dashboard");
    }
}
