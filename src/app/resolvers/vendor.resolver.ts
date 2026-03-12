import {
    ActivatedRouteSnapshot,
    ResolveFn,
    RouterStateSnapshot,
} from "@angular/router";
import { VendorService } from "../services/vendor.service";
import { inject } from "@angular/core";
import { Observable } from "rxjs";

export const vendorResolver: ResolveFn<object> = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
    vendorService: VendorService = inject(VendorService)
): Observable<object> => {
    const params = route.params;
    return params["vendorId"]
        ? vendorService.getVendor(params["vendorId"])
        : vendorService.getAllVendors();
};
