import { Component } from "@angular/core";
import { NgForm } from "@angular/forms";
import { Router } from "@angular/router";
import { ApiResponse } from "src/app/models/ApiResponse";
import { AuthenticationService } from "src/app/services/authentication.service";
import { Utils } from "src/app/utils";

@Component({
    selector: "app-login",
    templateUrl: "./login.component.html",
    styleUrls: ["./login.component.scss"],
})
export class LoginComponent {
    public errorMessage = "";
    constructor(
        private authenticationService: AuthenticationService,
        private router: Router
    ) { }

    private loginSuccess(response: ApiResponse) {
        console.log(response);
        if (response.success) {
            this.authenticationService.authorizationToken =
                response.data.bearerToken;
            this.router.navigateByUrl("/");
        } else {
            this.errorMessage = response.message;
        }
    }

    private handleError() {
        Utils.showNotification("Login Failure", "error");
    }
    public async onSubmit(loginForm: NgForm): Promise<void> {
        const { email, password } = loginForm.value;
        this.authenticationService
            .loginAdmin(email, password)
            .subscribe({
                next: (res) => this.loginSuccess(res as ApiResponse),
                error: this.handleError,
            });
    }
}
