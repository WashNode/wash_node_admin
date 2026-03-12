import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { CookieService } from "ngx-cookie";
import { environment } from "src/environments/environment";

@Injectable({
    providedIn: "root",
})
export class AuthenticationService {
    private LOGIN = "login";

    private SESSION_COOKIE = `${environment.versionControl.env}_${environment.versionControl.v}_session`;
    private COOKIE_HANDLER = `${environment.versionControl.env}_${environment.versionControl.v}`;
    private COOKIE_OPTIONS:
        | {
            path: string;
            secure: boolean;
            sameSite: boolean | "lax" | "strict" | "none";
            storeUnencoded: boolean;
            expires: string | Date;
        }
        | undefined;

    constructor(
        private cookieService: CookieService,
        private http: HttpClient
    ) {
        // 24 hours cookie expiry
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);

        // Set the cookie name with version control
        this.COOKIE_HANDLER = `${environment.versionControl.env}_${environment.versionControl.v}`;

        // Setup the cookie options.
        this.COOKIE_OPTIONS = {
            path: "/",
            secure: environment.versionControl.secure,
            sameSite: environment.versionControl.sameSite as
                | boolean
                | "lax"
                | "strict"
                | "none",
            storeUnencoded: false,
            expires: tomorrow,
        };
    }

    /**
     * Check if the user is logged in.
     */
    public get isLoggedIn(): boolean {
        return (this.cookieService.get(this.COOKIE_HANDLER + "_session") &&
            this.cookieService.get(this.COOKIE_HANDLER + "_session") !==
            "undefined") as boolean;
    }
    /**
     * Remove the cookies from client side.
     */
    public endSession(): void {
        this.cookieService.remove(this.COOKIE_HANDLER + "_session", {
            path: "/",
        });
    }

    /**
     * User session stored in the cookie.
     */
    public get authorizationToken(): string {
        if (
            this.cookieService.get(this.COOKIE_HANDLER + "_session") &&
            this.cookieService.get(this.COOKIE_HANDLER + "_session") !==
            "undefined"
        ) {
            return this.cookieService.get(this.SESSION_COOKIE) as string;
        } else {
            return "";
        }
    }

    public set authorizationToken(token: string) {
        this.cookieService.put(
            this.COOKIE_HANDLER + "_session",
            token,
            this.COOKIE_OPTIONS
        );
    }

    public loginAdmin(email: string, password: string) {
        const requestUrl = environment.baseUrl + this.LOGIN;
        return this.http.post(requestUrl, { email, password });
    }
}
