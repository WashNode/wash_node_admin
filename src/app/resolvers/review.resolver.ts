import {
    ActivatedRouteSnapshot,
    ResolveFn,
    RouterStateSnapshot,
} from "@angular/router";
import { inject } from "@angular/core";
import { Observable } from "rxjs";
import { ReviewService } from "../services/review.service";

export const reviewResolver: ResolveFn<object> = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
    reviewService: ReviewService = inject(ReviewService)
): Observable<object> => {
    const params = route.params;
    return params["reviewId"]
        ? reviewService.getReview(params["reviewId"])
        : reviewService.getAllReviews();
};
