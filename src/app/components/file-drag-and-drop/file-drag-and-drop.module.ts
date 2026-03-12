import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FileDragAndDropComponent } from "./file-drag-and-drop/file-drag-and-drop.component";
import { NgxFileDropModule } from "ngx-file-drop";
import { FontAwesomeModule } from "@fortawesome/angular-fontawesome";

@NgModule({
    declarations: [FileDragAndDropComponent],
    imports: [CommonModule, NgxFileDropModule, FontAwesomeModule],
    exports: [FileDragAndDropComponent],
})
export class FileDragAndDropModule {}
