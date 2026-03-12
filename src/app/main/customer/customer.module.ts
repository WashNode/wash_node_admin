import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CustomerComponent } from "./customer/customer.component";
import { FormsModule } from "@angular/forms";
import { Routes, RouterModule } from "@angular/router";
import { TableModule } from "ngx-easy-table";
import { customerResolver } from "src/app/resolvers/customer.resolver";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";

const routes: Routes = [
    {
        path: "",
        component: CustomerComponent,
        resolve: { data: customerResolver },
    },
];

@NgModule({
    declarations: [CustomerComponent],
    imports: [
        CommonModule,
        RouterModule.forChild(routes),
        TableModule,
        FormsModule,
        FontAwesomeModule,
    ],
})
export class CustomerModule {}
