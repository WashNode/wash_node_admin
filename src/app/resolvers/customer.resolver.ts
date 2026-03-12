import {
    ActivatedRouteSnapshot,
    ResolveFn,
    RouterStateSnapshot,
} from "@angular/router";
import { inject } from "@angular/core";
import { Observable } from "rxjs";
import { CustomerService } from "../services/customer.service";

export const customerResolver: ResolveFn<object> = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
    customerService: CustomerService = inject(CustomerService)
): Observable<object> => {
    return customerService.getCustomers();
};
