import { Component, Input } from "@angular/core";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";

@Component({
    selector: "app-dashboard-card",
    templateUrl: "./dashboard-card.component.html",
    styleUrls: ["./dashboard-card.component.scss"],
})
export class DashboardCardComponent {
    @Input() label!: string;
    @Input() cardCount = 0;
    @Input() icon!: IconDefinition;
}
