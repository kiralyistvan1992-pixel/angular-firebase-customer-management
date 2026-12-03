import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

export type NotificationType = "success" | "error" | "warning" | "info";

export interface Notification {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
}

@Injectable({
  providedIn: "root",
})
export class NotificationService {
  private notificationsSubject = new BehaviorSubject<Notification[]>([]);

  public notifications$ = this.notificationsSubject.asObservable();

  private nextId: number = 0;

  private timers = new Map<number, ReturnType<typeof setTimeout>>();

  public show(
    type: NotificationType,
    title: string,
    message: string = "",
    duration: number = 5000,
  ): void {
    const notification: Notification = {
      id: ++this.nextId,
      type,
      title,
      message,
    };

    this.notificationsSubject.next([
      ...this.notificationsSubject.value,
      notification,
    ]);

    if (duration > 0) {
      const timer = setTimeout(() => {
        this.remove(notification.id);
      }, duration);

      this.timers.set(notification.id, timer);
    }
  }

  public success(title: string, message: string = ""): void {
    this.show("success", title, message);
  }

  public error(title: string, message: string = ""): void {
    this.show("error", title, message, 7000);
  }

  public warning(title: string, message: string = ""): void {
    this.show("warning", title, message);
  }

  public info(title: string, message: string = ""): void {
    this.show("info", title, message);
  }

  public remove(id: number): void {
    const timer = this.timers.get(id);

    if (timer !== undefined) {
      clearTimeout(timer);
      this.timers.delete(id);
    }

    this.notificationsSubject.next(
      this.notificationsSubject.value.filter(
        (notification) => notification.id !== id,
      ),
    );
  }

  public clear(): void {
    this.timers.forEach((timer) => clearTimeout(timer));
    this.timers.clear();
    this.notificationsSubject.next([]);
  }
}
