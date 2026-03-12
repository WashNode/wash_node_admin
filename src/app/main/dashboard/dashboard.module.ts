import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { RouterModule, Routes } from "@angular/router";
import { DashboardCardComponent } from "./dashboard-card/dashboard-card.component";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { dashboardResolver } from "src/app/resolvers/dashboard.resolver";

const routes: Routes = [
    {
        path: "",
        component: DashboardComponent,
        resolve: { data: dashboardResolver },
    },
];
@NgModule({
    declarations: [DashboardComponent, DashboardCardComponent],
    imports: [CommonModule, RouterModule.forChild(routes), FontAwesomeModule],
})
export class DashboardModule {}
