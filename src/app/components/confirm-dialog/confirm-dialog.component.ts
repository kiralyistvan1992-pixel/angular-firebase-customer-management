import { Component } from "@angular/core";
import { ConfirmDialogService } from "../../services/confirm-dialog.service";

@Component({
  selector: "app-confirm-dialog",
  templateUrl: "./confirm-dialog.component.html",
  styleUrls: ["./confirm-dialog.component.css"],
  standalone: false,
})
export class ConfirmDialogComponent {
  constructor(private confirmDialogService: ConfirmDialogService) {}

  get dialog$() {
    return this.confirmDialogService.dialog$;
  }

  confirm(): void {
    this.confirmDialogService.close(true);
  }

  cancel(): void {
    this.confirmDialogService.close(false);
  }

  openDialog(dialog: HTMLDialogElement): void {
    if (!dialog.open) {
      dialog.showModal();
    }
  }
}
