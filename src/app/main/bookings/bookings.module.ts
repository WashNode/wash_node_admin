import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { BookingsComponent } from "./bookings/bookings.component";
import { RouterModule, Routes } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";
import { TableModule } from "ngx-easy-table";
import { bookingResolver } from "src/app/resolvers/booking.resolver";
import { bookingDefaultResolver } from "src/app/resolvers/booking.-default.resolver";

const routes: Routes = [
    {
        path: "",
        component: BookingsComponent,
        resolve: { data: bookingResolver, defaults: bookingDefaultResolver },
    },
];

@NgModule({
    declarations: [BookingsComponent],
    imports: [
        CommonModule,
        RouterModule.forChild(routes),
        TableModule,
        FormsModule,
        FontAwesomeModule,
    ],
})
export class BookingsModule {}
