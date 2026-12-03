import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "../../services/auth.service";

@Component({
  selector: "app-login",
  standalone: false,
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"],
})
export class LoginComponent {
  email: string = "";
  password: string = "";

  errorMessage: string = "";

  showPassword: boolean = false;

  isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  async login(): Promise<void> {
    if (this.isLoading || !this.email.trim() || !this.password) {
      return;
    }

    this.isLoading = true;

    this.errorMessage = "";

    try {
      await this.authService.login(this.email.trim(), this.password);

      this.password = "";

      await this.router.navigate(["/"]);
    } catch (error) {
      this.errorMessage =
        "Unable to sign in. Please check your credentials and try again.";
    } finally {
      this.isLoading = false;
    }
  }
}
