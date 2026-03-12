import {
    ActivatedRouteSnapshot,
    ResolveFn,
    RouterStateSnapshot,
} from "@angular/router";
import { ServicesService } from "../services/services.service";
import { inject } from "@angular/core";
import { Observable } from "rxjs";

export const serviceResolver: ResolveFn<object> = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
    servicesService: ServicesService = inject(ServicesService)
): Observable<object> => {
    const params = route.params;
    return params["serviceId"]
        ? servicesService.getService(params["serviceId"])
        : servicesService.getAllServices();
};
