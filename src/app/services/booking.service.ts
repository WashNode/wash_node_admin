import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";

@Injectable({
    providedIn: "root",
})
export class BookingService {
    private BOOKING_LIST = "bookings";
    private BOOKING_DEFAULTS = "bookings/defaults";
    private BOOKING_REPORTS = "bookings/report";

    constructor(private http: HttpClient) { }

    public getBookings({
        requestBy = "",
        requestTo = ""
    }) {
        return this.http.get(
            `${environment.baseUrl}${this.BOOKING_LIST}?requestBy=${requestBy}&requestTo=${requestTo}`
        );
    }

    public getBookingDefaults() {
        return this.http.get(`${environment.baseUrl}${this.BOOKING_DEFAULTS}`);
    }

    public exportReport() {
        return this.http.get(`${environment.baseUrl}${this.BOOKING_REPORTS}`);
    }
}
