import { Component, ViewChild, OnInit } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute, Router } from "@angular/router";
import {
    faArrowUp,
    faArrowDown,
    faEdit,
    faTrash,
} from "@fortawesome/free-solid-svg-icons";
import {
    API,
    APIDefinition,
    Columns,
    Config,
    DefaultConfig,
} from "ngx-easy-table";
import { Service } from "src/app/models/service-category";
import { ReviewService } from "src/app/services/review.service";

@Component({
    selector: "app-discounts",
    templateUrl: "./discounts.component.html",
    styleUrls: ["./discounts.component.scss"],
})
export class DiscountsComponent {
    @ViewChild("table")
    table!: APIDefinition;
    public columns!: Columns[];
    public configuration!: Config;
    public toggledRows = new Set<number>();
    public data: Array<Service> = [];
    public fontIcons = {
        faArrowDown,
        faArrowUp,
        faEdit,
        faTrash,
    };

    constructor(
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private titleService: Title,
        private reviewService: ReviewService
    ) {
        this.activatedRoute.data.subscribe((res) => {
            this.data = res["data"].data;
        });
    }

    ngOnInit(): void {
        this.titleService.setTitle("Discounts");
        this.configuration = { ...DefaultConfig };
        this.configuration.searchEnabled = true;
        this.configuration.resizeColumn = true;
        this.configuration.fixedColumnWidth = false;
        this.configuration.showDetailsArrow = false;
        this.columns = [
            { key: "name", title: "Name" },
            { key: "description", title: "Description" },
            { key: "percentage", title: "OFF Percentage" },
            { key: "isActive", title: "Active Status" },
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

    public editDiscount(event: Event, discountId: string): void {
        event.stopPropagation();
        this.router.navigateByUrl(`/discounts/edit/${discountId}`);
    }
}
