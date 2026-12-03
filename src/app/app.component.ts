import { Component, inject } from "@angular/core";
import { AuthService } from "./services/auth.service";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.css",
  standalone: false,
})
export class AppComponent {
  title = "CustomerHub";

  private authService = inject(AuthService);

  user$ = this.authService.user$;
}
