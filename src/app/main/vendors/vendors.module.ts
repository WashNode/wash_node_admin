import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { VendorsComponent } from "./vendors/vendors.component";
import { RouterModule, Routes } from "@angular/router";
import { AddEditVendorComponent } from "./add-edit-vendor/add-edit-vendor.component";
import { TableModule } from "ngx-easy-table";
import { FormsModule } from "@angular/forms";
import { ConfirmDialogModule } from "src/app/components/confirm-dialog/confirm-dialog.module";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { FileDragAndDropModule } from "src/app/components/file-drag-and-drop/file-drag-and-drop.module";
import { ImageListModule } from "src/app/components/image-list/image-list.module";
import { vendorResolver } from "src/app/resolvers/vendor.resolver";
import { vendorAddResolver } from "src/app/resolvers/vendor-add.resolver";

const routes: Routes = [
    {
        path: "",
        component: VendorsComponent,
        resolve: { data: vendorResolver },
    },
    {
        path: "add",
        component: AddEditVendorComponent,
        data: { type: "Add" },
        resolve: { data: vendorAddResolver },
    },
    {
        path: "edit/:vendorId",
        component: AddEditVendorComponent,
        data: { type: "Edit" },
        resolve: { data: vendorResolver },
    },
];

@NgModule({
    declarations: [VendorsComponent, AddEditVendorComponent],
    imports: [
        CommonModule,
        RouterModule.forChild(routes),
        TableModule,
        FormsModule,
        ConfirmDialogModule,
        FontAwesomeModule,
        ImageListModule,
        FileDragAndDropModule,
    ],
})
export class VendorsModule {}
