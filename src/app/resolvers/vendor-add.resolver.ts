import {
    ActivatedRouteSnapshot,
    ResolveFn,
    RouterStateSnapshot,
} from "@angular/router";
import { VendorService } from "../services/vendor.service";
import { inject } from "@angular/core";
import { Observable } from "rxjs";

export const vendorAddResolver: ResolveFn<object> = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
    vendorService: VendorService = inject(VendorService)
): Observable<object> => {
    return vendorService.getVendorDefaultValues();
};
