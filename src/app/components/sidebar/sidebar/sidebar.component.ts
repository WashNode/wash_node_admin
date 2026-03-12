import { Component } from "@angular/core";
import {
    faDashboard,
    faUser,
    faWrench,
    faCheckCircle,
    faStar,
    faPercent,
} from "@fortawesome/free-solid-svg-icons";

@Component({
    selector: "app-sidebar",
    templateUrl: "./sidebar.component.html",
    styleUrls: ["./sidebar.component.scss"],
})
export class SidebarComponent {
    public fontIcons = {
        faUser,
        faDashboard,
        faWrench,
        faCheckCircle,
        faStar,
        faPercent,
    };
}
