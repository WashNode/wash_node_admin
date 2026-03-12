import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { Vendor } from "../models/vendor";

@Injectable({
    providedIn: "root",
})
export class VendorService {
    private VENDOR_LIST = "vendors";

    constructor(private http: HttpClient) { }

    public getAllVendors() {
        return this.http.get(`${environment.baseUrl}${this.VENDOR_LIST}`);
    }

    public getVendorDefaultValues() {
        return this.http.get(
            `${environment.baseUrl}${this.VENDOR_LIST}/default-values`
        );
    }

    public getVendor(vendorId: string) {
        return this.http.get(
            `${environment.baseUrl}${this.VENDOR_LIST}/${vendorId}`
        );
    }

    public createNewVendor(vendorData: FormData) {
        return this.http.post(
            `${environment.baseUrl}${this.VENDOR_LIST}`,
            vendorData
        );
    }

    public updateVendor(vendorData: FormData) {
        return this.http.put(
            `${environment.baseUrl}${this.VENDOR_LIST}`,
            vendorData
        );
    }
    public deleteVendor(vendorId: string) {
        return this.http.delete(
            `${environment.baseUrl}${this.VENDOR_LIST}/${vendorId}`
        );
    }
}
