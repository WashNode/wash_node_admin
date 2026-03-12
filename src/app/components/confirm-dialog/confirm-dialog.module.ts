import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { ConfirmDialogComponent } from "./confirm-dialog/confirm-dialog.component";
import { MdbModalService } from "mdb-angular-ui-kit/modal";

@NgModule({
    declarations: [ConfirmDialogComponent],
    exports: [ConfirmDialogComponent],
    imports: [CommonModule],
    providers: [MdbModalService],
})
export class ConfirmDialogModule {}
