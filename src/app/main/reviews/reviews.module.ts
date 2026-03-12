import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ReviewsComponent } from "./reviews/reviews.component";
import { AddEditReviewComponent } from "./add-edit-review/add-edit-review.component";
import { RouterModule, Routes } from "@angular/router";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { TableModule } from "ngx-easy-table";
import { ConfirmDialogModule } from "src/app/components/confirm-dialog/confirm-dialog.module";
import { reviewResolver } from "src/app/resolvers/review.resolver";
import { FormsModule } from "@angular/forms";

const routes: Routes = [
    {
        path: "",
        component: ReviewsComponent,
        resolve: { data: reviewResolver },
    },
    {
        path: "add",
        component: AddEditReviewComponent,
        data: { type: "Add" },
    },
    {
        path: "edit/:reviewId",
        component: AddEditReviewComponent,
        data: { type: "Edit" },
        resolve: { data: reviewResolver },
    },
];

@NgModule({
    declarations: [ReviewsComponent, AddEditReviewComponent],
    imports: [
        CommonModule,
        RouterModule.forChild(routes),
        TableModule,
        FormsModule,
        FontAwesomeModule,
        ConfirmDialogModule,
    ],
})
export class ReviewsModule {}
