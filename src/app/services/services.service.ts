import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { Service } from "../models/service-category";

@Injectable({
    providedIn: "root",
})
export class ServicesService {
    private SERVICE_LIST = "services";

    constructor(private http: HttpClient) { }

    public getAllServices() {
        return this.http.get(`${environment.baseUrl}${this.SERVICE_LIST}`);
    }

    public getService(serviceId: string) {
        return this.http.get(
            `${environment.baseUrl}${this.SERVICE_LIST}/${serviceId}`
        );
    }

    public createNewService(serviceData: Service) {
        return this.http.post(`${environment.baseUrl}${this.SERVICE_LIST}`, {
            ...serviceData,
        });
    }

    public updateService(serviceData: Service) {
        return this.http.put(`${environment.baseUrl}${this.SERVICE_LIST}`, {
            ...serviceData,
        });
    }
}
