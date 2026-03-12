import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { RouterModule } from "@angular/router";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";

@NgModule({
    declarations: [SidebarComponent],
    exports: [SidebarComponent],
    imports: [CommonModule, RouterModule, FontAwesomeModule],
})
export class SidebarModule {}
