import { Component } from "@angular/core";
import {
  NotificationService,
  NotificationType,
} from "../../services/notification.service";

@Component({
  selector: "app-notification",
  templateUrl: "./notification.component.html",
  styleUrls: ["./notification.component.css"],
  standalone: false,
})
export class NotificationComponent {
  constructor(private notificationService: NotificationService) {}

  get notifications$() {
    return this.notificationService.notifications$;
  }

  getIcon(type: NotificationType): string {
    switch (type) {
      case "success":
        return "bi-check-circle-fill";

      case "error":
        return "bi-x-circle-fill";

      case "warning":
        return "bi-exclamation-triangle-fill";

      case "info":
        return "bi-info-circle-fill";
    }
  }

  closeNotification(id: number): void {
    this.notificationService.remove(id);
  }
}
