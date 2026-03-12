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
    selector: "app-reviews",
    templateUrl: "./reviews.component.html",
    styleUrls: ["./reviews.component.scss"],
})
export class ReviewsComponent implements OnInit {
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
            this.data = res["data"].data.reviews;
        });
    }

    ngOnInit(): void {
        this.titleService.setTitle("Reviews");
        this.configuration = { ...DefaultConfig };
        this.configuration.searchEnabled = true;
        this.configuration.resizeColumn = true;
        this.configuration.fixedColumnWidth = false;
        this.configuration.detailsTemplate = true;
        this.configuration.showDetailsArrow = false;
        this.columns = [
            { key: "title", title: "Title" },
            { key: "reviewerName", title: "Reviewer Name" },
            { key: "createdAt", title: "Created At" },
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

    public editReview(event: Event, reviewId: string): void {
        event.stopPropagation();
        this.router.navigateByUrl(`/reviews/edit/${reviewId}`);
    }

    public deleteReview(event: Event, reviewId: string): void {
        event.stopPropagation();
        this.reviewService.deleteReview(reviewId).subscribe();
        this.data = this.data.filter((review) => review._id !== reviewId);
    }
}
