import { Component } from "@angular/core";
import { NgForm } from "@angular/forms";
import { Router, ActivatedRoute } from "@angular/router";
import { MdbModalService } from "mdb-angular-ui-kit/modal";
import { ConfirmDialogComponent } from "src/app/components/confirm-dialog/confirm-dialog/confirm-dialog.component";
import { ApiResponse } from "src/app/models/ApiResponse";
import { Review } from "src/app/models/review";
import { ReviewService } from "src/app/services/review.service";
import { Utils } from "src/app/utils";

@Component({
    selector: "app-add-edit-review",
    templateUrl: "./add-edit-review.component.html",
    styleUrls: ["./add-edit-review.component.scss"],
})
export class AddEditReviewComponent {
    public type!: string;
    public userReview: Review = new Review();
    constructor(
        private modalService: MdbModalService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private reviewService: ReviewService
    ) {
        this.activatedRoute.data.subscribe((res) => {
            this.type = res["type"];
            if (this.type === "Edit") {
                this.userReview = res["data"].data.review;
            }
        });
    }

    private handleReviewCreate(response: ApiResponse) {
        if (response.success) {
            Utils.showNotification("Created successfully!", "success");
            this.router.navigateByUrl("/reviews");
        } else {
            this.handleError();
        }
    }

    private handleError() {
        const type = this.type == "Add" ? "creating" : "updating";
        Utils.showNotification(`Error on ${type} the review`, "error");
    }

    private handleReviewUpdate(response: ApiResponse) {
        if (response.success) {
            Utils.showNotification("Updated successfully!", "success");
        } else {
            this.handleError();
        }
    }

    public onSubmit(reviewForm: NgForm): void {
        if (!reviewForm.valid) {
            Utils.showNotification("Invalid details!", "error");
            return;
        }
        if (this.type === "Add") {
            this.reviewService.createNewReview(reviewForm.value).subscribe({
                next: (res) => this.handleReviewCreate(res as ApiResponse),
                error: this.handleError,
            });
        } else {
            this.reviewService
                .updateReview({ _id: this.userReview._id, ...reviewForm.value })
                .subscribe({
                    next: (res) => this.handleReviewUpdate(res as ApiResponse),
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
                this.router.navigateByUrl("/reviews");
            }
        });
    }
}
