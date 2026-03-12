import { Component } from "@angular/core";
import { NgForm } from "@angular/forms";
import { Router, ActivatedRoute } from "@angular/router";
import { MdbModalService } from "mdb-angular-ui-kit/modal";
import { ConfirmDialogComponent } from "src/app/components/confirm-dialog/confirm-dialog/confirm-dialog.component";
import { ApiResponse } from "src/app/models/ApiResponse";
import { Discount } from "src/app/models/discount";
import { DiscountService } from "src/app/services/discount.service";
import { Utils } from "src/app/utils";
@Component({
    selector: "app-add-edit-discount",
    templateUrl: "./add-edit-discount.component.html",
    styleUrls: ["./add-edit-discount.component.scss"],
})
export class AddEditDiscountComponent {
    public type!: string;
    public discount: Discount = new Discount();
    constructor(
        private modalService: MdbModalService,
        private router: Router,
        private activatedRoute: ActivatedRoute,
        private discountService: DiscountService
    ) {
        this.activatedRoute.data.subscribe((res) => {
            this.type = res["type"];
            if (this.type === "Edit") {
                this.discount = res["data"].data;
            }
        });
    }

    private handleDiscountCreate(response: ApiResponse) {
        if (response.success) {
            Utils.showNotification("Created successfully!", "success");
            this.router.navigateByUrl("/discounts");
        } else {
            this.handleError();
        }
    }

    private handleError() {
        const type = this.type == "Add" ? "creating" : "updating";
        Utils.showNotification(`Error on ${type} the discount`, "error");
    }

    private handleDiscountUpdate(response: ApiResponse) {
        if (response.success) {
            Utils.showNotification("Updated successfully!", "success");
        } else {
            this.handleError();
        }
    }

    public onSubmit(discountForm: NgForm): void {
        if (!discountForm.valid) {
            Utils.showNotification("Invalid details!", "error");
            return;
        }
        if (this.type === "Add") {
            this.discountService
                .createNewDiscount(discountForm.value)
                .subscribe({
                    next: (res) =>
                        this.handleDiscountCreate(res as ApiResponse),
                    error: this.handleError,
                });
        } else {
            this.discountService
                .updateDiscount({
                    id: this.discount._id,
                    ...discountForm.value,
                })
                .subscribe({
                    next: (res) =>
                        this.handleDiscountUpdate(res as ApiResponse),
                    error: this.handleError,
                });
        }
    }

    public discardAddEdit(event: Event): void {
        event.stopPropagation();
        const modalRef = this.modalService.open(ConfirmDialogComponent, {
            data: {
                title: "Discard title",
                description: "Are you sure want to discard the changes?",
            },
        });
        modalRef.onClose.subscribe((canClose: boolean) => {
            if (canClose) {
                this.router.navigateByUrl("/discounts");
            }
        });
    }
}
