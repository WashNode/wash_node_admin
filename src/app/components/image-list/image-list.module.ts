import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ImageListComponent } from "./image-list/image-list.component";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";

@NgModule({
    declarations: [ImageListComponent],
    imports: [CommonModule, FontAwesomeModule],
    exports: [ImageListComponent],
})
export class ImageListModule {}
