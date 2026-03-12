import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MainComponent } from "./main/main.component";
import { SidebarModule } from "../components/sidebar/sidebar.module";
import { RouterModule, Routes } from "@angular/router";
import { NavbarModule } from "../components/navbar/navbar.module";
import { AuthGuard } from "../guards/auth-guard";

const routes: Routes = [
    {
        path: "",
        component: MainComponent,
        canActivate: [AuthGuard],
        children: [
            { path: "", redirectTo: "dashboard", pathMatch: "full" },
            {
                path: "dashboard",
                loadChildren: () =>
                    import("./dashboard/dashboard.module").then(
                        (m) => m.DashboardModule
                    ),
            },
            {
                path: "customers",
                loadChildren: () =>
                    import("./customer/customer.module").then(
                        (m) => m.CustomerModule
                    ),
            },
            {
                path: "vendors",
                loadChildren: () =>
                    import("./vendors/vendors.module").then(
                        (m) => m.VendorsModule
                    ),
            },
            {
                path: "services",
                loadChildren: () =>
                    import("./services/services.module").then(
                        (m) => m.ServicesModule
                    ),
            },
            {
                path: "reviews",
                loadChildren: () =>
                    import("./reviews/reviews.module").then(
                        (m) => m.ReviewsModule
                    ),
            },
            {
                path: "bookings",
                loadChildren: () =>
                    import("./bookings/bookings.module").then(
                        (m) => m.BookingsModule
                    ),
            },
            {
                path: "discounts",
                loadChildren: () =>
                    import("./discounts/discounts.module").then(
                        (m) => m.DiscountsModule
                    ),
            },
        ],
    },
];
@NgModule({
    declarations: [MainComponent],
    imports: [
        CommonModule,
        SidebarModule,
        NavbarModule,
        RouterModule.forChild(routes),
    ],
})
export class MainModule {}
