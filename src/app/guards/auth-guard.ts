import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AuthenticationService } from "../services/authentication.service";

@Injectable({
    providedIn: "root",
})
export class AuthGuard {
    constructor(
        private router: Router,
        private authenticationService: AuthenticationService
    ) {}

    canActivate(): Promise<boolean> | boolean {
        // return false
        const isLoggedIn = this.authenticationService.isLoggedIn;
        if (!isLoggedIn) {
            return this.router.navigate(["/login"]);
        }
        return true;
    }
}
