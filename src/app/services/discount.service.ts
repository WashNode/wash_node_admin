import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { Review } from "../models/review";
import { Discount } from "../models/discount";

@Injectable({
    providedIn: "root",
})
export class DiscountService {
    private DISCOUNT = "discount";

    constructor(private http: HttpClient) {}

    public getAllDiscounts() {
        return this.http.get(`${environment.baseUrl}${this.DISCOUNT}`);
    }

    public getDiscount(discountId: string) {
        return this.http.get(
            `${environment.baseUrl}${this.DISCOUNT}/${discountId}`
        );
    }

    public createNewDiscount(discountData: Discount) {
        return this.http.post(`${environment.baseUrl}${this.DISCOUNT}`, {
            ...discountData,
        });
    }

    public updateDiscount(discountData: Discount) {
        return this.http.put(`${environment.baseUrl}${this.DISCOUNT}`, {
            ...discountData,
        });
    }
}
