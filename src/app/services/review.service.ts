import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import { Review } from "../models/review";

@Injectable({
    providedIn: "root",
})
export class ReviewService {
    private REVIEW_LIST = "review";

    constructor(private http: HttpClient) {}

    public getAllReviews() {
        return this.http.get(`${environment.baseUrl}${this.REVIEW_LIST}`);
    }

    public getReview(reviewId: string) {
        return this.http.get(
            `${environment.baseUrl}${this.REVIEW_LIST}/${reviewId}`
        );
    }

    public deleteReview(reviewId: string) {
        return this.http.delete(
            `${environment.baseUrl}${this.REVIEW_LIST}/${reviewId}`
        );
    }

    public createNewReview(reviewData: Review) {
        return this.http.post(`${environment.baseUrl}${this.REVIEW_LIST}`, {
            reviewData,
        });
    }

    public updateReview(reviewData: Review) {
        return this.http.put(`${environment.baseUrl}${this.REVIEW_LIST}`, {
            reviewData,
        });
    }
}
