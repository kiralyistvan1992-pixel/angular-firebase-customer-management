import { Component, OnInit } from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  Validators,
  ValidationErrors,
} from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { CustomerService } from "../services/customer.service";
import { NotificationService } from "../services/notification.service";
import { Customer } from "../models/customer.model";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { ReactiveFormsModule } from "@angular/forms";

@Component({
  selector: "app-customer-form",
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: "./customer-form.component.html",
  styleUrl: "./customer-form.component.css",
})
export class CustomerFormComponent implements OnInit {
  isEditMode = false;

  customerId: string | null = null;

  originalIsVIP = false;

  isLoading = false;
  isSaving = false;
  errorMessage = "";

  showSuccessDialog = false;

  successTitle = "";
  successMessage = "";

  isGenderOpen = false;

  readonly genderOptions = [
    { value: "Male", icon: "bi-gender-male" },
    { value: "Female", icon: "bi-gender-female" },
    { value: "Other", icon: "bi-person" },
  ];

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private route: ActivatedRoute,
    private router: Router,
    private notificationService: NotificationService,
  ) {}

  customerForm = this.fb.nonNullable.group({
    firstName: ["", [Validators.required, this.nameValidator]],
    lastName: ["", [Validators.required, this.nameValidator]],
    email: ["", [Validators.required, Validators.email]],
    gender: ["", Validators.required],
    newsletter: [false, Validators.required],
    isVIP: [false, Validators.required],
  });

  async ngOnInit(): Promise<void> {
    this.customerId = this.route.snapshot.paramMap.get("id");

    if (this.customerId) {
      this.isEditMode = true;
      this.isLoading = true;

      this.originalIsVIP = this.route.snapshot.paramMap.get("isVIP") === "true";

      try {
        const customer = await this.customerService.getCustomerById(
          this.customerId,
          this.originalIsVIP,
        );

        this.customerForm.patchValue({
          firstName: customer.firstName,
          lastName: customer.lastName,
          email: customer.email,
          gender: customer.gender,
          newsletter: customer.newsletter,
          isVIP: customer.isVIP ?? false,
        });
      } catch (error) {
        console.error("Sikertelen adatbetöltés!", error);

        this.errorMessage = "Customer could not be loaded.";
        this.customerForm.disable();

        this.notificationService.error(
          "Customer could not be loaded",
          "Please try again.",
        );
      } finally {
        this.isLoading = false;
      }
    }
  }

  nameValidator(control: AbstractControl): ValidationErrors | null {
    const name = control.value;

    if (!name || !/^\p{L}[\p{L} '\-]{1,28}\p{L}$/u.test(name.trim())) {
      return { invalidName: true };
    }

    return null;
  }

  get firstName() {
    return this.customerForm.controls.firstName;
  }

  get lastName() {
    return this.customerForm.controls.lastName;
  }

  get email() {
    return this.customerForm.controls.email;
  }

  get gender() {
    return this.customerForm.controls.gender;
  }

  toggleGender(): void {
    if (this.gender.disabled || this.isSaving) {
      return;
    }

    if (this.isGenderOpen) {
      this.closeGender();
    } else {
      this.isGenderOpen = true;
    }
  }

  closeGender(): void {
    this.isGenderOpen = false;
    this.gender.markAsTouched();
  }

  selectGender(value: string): void {
    if (this.gender.disabled || this.isSaving) {
      return;
    }

    this.gender.setValue(value);
    this.gender.markAsDirty();
    this.closeGender();
  }

  openSuccessDialog(customer: Customer): void {
    this.successTitle = this.isEditMode
      ? "Customer successfully updated!"
      : "Customer successfully created!";

    this.successMessage = this.isEditMode
      ? `${customer.firstName} ${customer.lastName}'s information has been updated.`
      : `${customer.firstName} ${customer.lastName} has been successfully added to your database.`;

    this.showSuccessDialog = true;
  }

  async viewCustomers(): Promise<void> {
    this.showSuccessDialog = false;

    await this.router.navigate(["/customer-list"]);
  }

  addAnotherCustomer(): void {
    this.showSuccessDialog = false;
    this.isGenderOpen = false;
    this.customerForm.reset();
    this.errorMessage = "";
  }

  async createCustomer(): Promise<void> {
    if (
      this.customerForm.invalid ||
      this.customerForm.disabled ||
      this.isLoading ||
      this.isSaving ||
      this.showSuccessDialog
    ) {
      return;
    }

    this.isSaving = true;
    this.errorMessage = "";
    this.isGenderOpen = false;

    const customer: Customer = this.customerForm.getRawValue();

    if (this.isEditMode && this.customerId) {
      try {
        await this.customerService.updateCustomer(
          this.customerId,
          this.originalIsVIP,
          customer,
        );

        this.openSuccessDialog(customer);
      } catch (error) {
        console.error("Sikertelen módosítás!", error);

        this.errorMessage = "Customer update failed.";

        this.notificationService.error(
          "Customer update failed",
          "Please try again.",
        );
      } finally {
        this.isSaving = false;
      }
    } else {
      this.customerService.createCustomer(customer).subscribe({
        next: () => {
          this.openSuccessDialog(customer);

          this.customerForm.reset();

          this.isSaving = false;
        },
        error: (error) => {
          console.error("Sikertelen mentés!", error);

          this.errorMessage = "Customer creation failed.";

          this.notificationService.error(
            "Customer creation failed",
            "Please try again.",
          );

          this.isSaving = false;
        },
      });
    }
  }
}
