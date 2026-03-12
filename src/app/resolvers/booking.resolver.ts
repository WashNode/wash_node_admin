import {
    ActivatedRouteSnapshot,
    ResolveFn,
    RouterStateSnapshot,
} from "@angular/router";
import { inject } from "@angular/core";
import { Observable } from "rxjs";
import { BookingService } from "../services/booking.service";

export const bookingResolver: ResolveFn<object> = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
    bookingService: BookingService = inject(BookingService)
): Observable<object> => {
    const queryParams = route.queryParams;
    return bookingService.getBookings({
        requestBy: queryParams["requestBy"],
        requestTo: queryParams["requestTo"],
    });
};
