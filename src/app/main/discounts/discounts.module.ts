import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { DiscountsComponent } from "./discounts/discounts.component";
import { FormsModule } from "@angular/forms";
import { Routes, RouterModule } from "@angular/router";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { TableModule } from "ngx-easy-table";
import { ConfirmDialogModule } from "src/app/components/confirm-dialog/confirm-dialog.module";
import { discountResolver } from "src/app/resolvers/discount.resolver";
import { AddEditDiscountComponent } from "./add-edit-discount/add-edit-discount.component";

const routes: Routes = [
    {
        path: "",
        component: DiscountsComponent,
        resolve: { data: discountResolver },
    },
    {
        path: "add",
        component: AddEditDiscountComponent,
        data: { type: "Add" },
    },
    {
        path: "edit/:discountId",
        component: AddEditDiscountComponent,
        data: { type: "Edit" },
        resolve: { data: discountResolver },
    },
];

@NgModule({
    declarations: [DiscountsComponent, AddEditDiscountComponent],
    imports: [
        CommonModule,
        RouterModule.forChild(routes),
        TableModule,
        FormsModule,
        FontAwesomeModule,
        ConfirmDialogModule,
    ],
})
export class DiscountsModule {}
