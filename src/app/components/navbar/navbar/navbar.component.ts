import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { AuthenticationService } from "src/app/services/authentication.service";

@Component({
    selector: "app-navbar",
    templateUrl: "./navbar.component.html",
    styleUrls: ["./navbar.component.scss"],
})
export class NavbarComponent {
    constructor(
        private router: Router,
        private authenticationService: AuthenticationService
    ) {}
    public fontIcons = { faUserCircle };
    public logout(event: Event): void {
        event.stopPropagation();
        this.authenticationService.endSession();
        this.router.navigateByUrl("/login");
    }
}
