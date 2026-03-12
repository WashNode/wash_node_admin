import {
    ActivatedRouteSnapshot,
    ResolveFn,
    RouterStateSnapshot,
} from "@angular/router";
import { inject } from "@angular/core";
import { Observable } from "rxjs";
import { BookingService } from "../services/booking.service";

export const bookingDefaultResolver: ResolveFn<object> = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
    bookingService: BookingService = inject(BookingService)
): Observable<object> => {
    return bookingService.getBookingDefaults();
};
