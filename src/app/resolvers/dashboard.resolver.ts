import {
    ActivatedRouteSnapshot,
    ResolveFn,
    RouterStateSnapshot,
} from "@angular/router";
import { inject } from "@angular/core";
import { Observable } from "rxjs";
import { DashboardService } from "../services/dashboard.service";

export const dashboardResolver: ResolveFn<object> = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
    dashboardService: DashboardService = inject(DashboardService)
): Observable<object> => {
    return dashboardService.getDashboardCardCount();
};
