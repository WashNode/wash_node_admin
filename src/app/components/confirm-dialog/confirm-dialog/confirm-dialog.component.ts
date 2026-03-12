import { Component } from "@angular/core";
import { MdbModalRef } from "mdb-angular-ui-kit/modal";
@Component({
    selector: "app-confirm-dialog",
    templateUrl: "./confirm-dialog.component.html",
    styleUrls: ["./confirm-dialog.component.scss"],
})
export class ConfirmDialogComponent {
    public title: string | null = null;
    public description: string | null = null;

    constructor(public modalRef: MdbModalRef<ConfirmDialogComponent>) {}
}
