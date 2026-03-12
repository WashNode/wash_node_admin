import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";

@Injectable({
    providedIn: "root",
})
export class DashboardService {
    private DASHBOARD = "dashboard";

    constructor(private http: HttpClient) {}

    public getDashboardCardCount() {
        return this.http.get(`${environment.baseUrl}${this.DASHBOARD}`);
    }
}
