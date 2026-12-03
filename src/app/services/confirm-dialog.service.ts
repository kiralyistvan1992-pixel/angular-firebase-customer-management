import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

export interface ConfirmDialogOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  warning?: string;
}

@Injectable({
  providedIn: "root",
})
export class ConfirmDialogService {
  private dialogSubject = new BehaviorSubject<ConfirmDialogOptions | null>(
    null,
  );

  public dialog$ = this.dialogSubject.asObservable();

  private resolveConfirmation: ((confirmed: boolean) => void) | null = null;

  public confirm(options: ConfirmDialogOptions): Promise<boolean> {
    if (this.resolveConfirmation) {
      this.close(false);
    }

    return new Promise<boolean>((resolve) => {
      this.resolveConfirmation = resolve;

      this.dialogSubject.next({
        confirmText: "Confirm",
        cancelText: "Cancel",
        ...options,
      });
    });
  }

  public close(confirmed: boolean): void {
    const resolve = this.resolveConfirmation;

    this.resolveConfirmation = null;
    this.dialogSubject.next(null);

    resolve?.(confirmed);
  }
}
