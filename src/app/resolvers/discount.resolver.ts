import {
    ActivatedRouteSnapshot,
    ResolveFn,
    RouterStateSnapshot,
} from "@angular/router";
import { inject } from "@angular/core";
import { Observable } from "rxjs";
import { DiscountService } from "../services/discount.service";

export const discountResolver: ResolveFn<object> = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
    discountService: DiscountService = inject(DiscountService)
): Observable<object> => {
    const params = route.params;
    return params["discountId"]
        ? discountService.getDiscount(params["discountId"])
        : discountService.getAllDiscounts();
};
