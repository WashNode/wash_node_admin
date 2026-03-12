import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ServicesComponent } from "./services/services.component";
import { RouterModule, Routes } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { TableModule } from "ngx-easy-table";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { ServiceAddEditComponent } from "./service-add-edit/service-add-edit.component";
import { ConfirmDialogModule } from "src/app/components/confirm-dialog/confirm-dialog.module";
import { serviceResolver } from "src/app/resolvers/services.resolver";

const routes: Routes = [
    {
        path: "",
        component: ServicesComponent,
        resolve: { data: serviceResolver },
    },
    {
        path: "add",
        component: ServiceAddEditComponent,
        data: { type: "Add" },
    },
    {
        path: "edit/:serviceId",
        component: ServiceAddEditComponent,
        data: { type: "Edit" },
        resolve: { data: serviceResolver },
    },
];

@NgModule({
    declarations: [ServicesComponent, ServiceAddEditComponent],
    imports: [
        CommonModule,
        RouterModule.forChild(routes),
        TableModule,
        FormsModule,
        FontAwesomeModule,
        ConfirmDialogModule,
    ],
})
export class ServicesModule {}
