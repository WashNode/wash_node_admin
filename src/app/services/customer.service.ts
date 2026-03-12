import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";

@Injectable({
    providedIn: "root",
})
export class CustomerService {
    private CUSTOMER_LIST = "customer";
    private CUSTOMER_EXPORT = "customer/export";

    constructor(private http: HttpClient) {}

    public getCustomers() {
        return this.http.get(`${environment.baseUrl}${this.CUSTOMER_LIST}`);
    }

    public exportReport() {
        return this.http.get(`${environment.baseUrl}${this.CUSTOMER_EXPORT}`);
    }
}
