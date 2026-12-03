import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { BehaviorSubject, combineLatest, map, Observable } from "rxjs";
import { Customer } from "../models/customer.model";
import { CustomerService } from "../services/customer.service";
import { NotificationService } from "../services/notification.service";
import { ConfirmDialogService } from "../services/confirm-dialog.service";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

type CustomerFilter = "all" | "vip" | "regular";

@Component({
  selector: "app-customer-list",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./customer-list.component.html",
  styleUrl: "./customer-list.component.css",
})
export class CustomerListComponent {
  customers$: Observable<Customer[]>;

  private searchSubject = new BehaviorSubject<string>("");
  private filterSubject = new BehaviorSubject<CustomerFilter>("all");
  private pageSubject = new BehaviorSubject<number>(1);

  readonly pageSize = 10;

  isFilterOpen: boolean = false;

  selectedFilter: CustomerFilter = "all";

  readonly filterOptions: {
    value: CustomerFilter;
    label: string;
    icon: string;
  }[] = [
    {
      value: "all",
      label: "All customers",
      icon: "bi-people",
    },
    {
      value: "vip",
      label: "VIP customers",
      icon: "bi-star",
    },
    {
      value: "regular",
      label: "Regular customers",
      icon: "bi-person",
    },
  ];

  get selectedFilterLabel(): string {
    return (
      this.filterOptions.find((option) => option.value === this.selectedFilter)
        ?.label ?? "All customers"
    );
  }

  toggleFilter(): void {
    this.isFilterOpen = !this.isFilterOpen;
  }

  closeFilter(): void {
    this.isFilterOpen = false;
  }

  selectFilter(value: CustomerFilter): void {
    this.selectedFilter = value;
    this.onFilter(value);
    this.closeFilter();
  }

  private isDeleting = false;

  viewModel$;

  constructor(
    private customerService: CustomerService,
    private router: Router,
    private notificationService: NotificationService,
    private confirmDialogService: ConfirmDialogService,
  ) {
    this.customers$ = combineLatest([
      this.customerService.getCustomers(),
      this.customerService.getVipCustomers(),
    ]).pipe(
      map(([customers, vipCustomers]) =>
        [...customers, ...vipCustomers].sort((a, b) =>
          a.firstName.localeCompare(b.firstName, "hu"),
        ),
      ),
    );

    this.viewModel$ = combineLatest([
      this.customers$,
      this.searchSubject,
      this.filterSubject,
      this.pageSubject,
    ]).pipe(
      map(([customers, search, filter, requestedPage]) => {
        const searchTerm = search.trim().toLowerCase();

        const filteredCustomers = customers.filter((customer) => {
          const fullName =
            `${customer.firstName} ${customer.lastName}`.toLowerCase();

          const reverseName =
            `${customer.lastName} ${customer.firstName}`.toLowerCase();

          const matchesSearch =
            fullName.includes(searchTerm) ||
            reverseName.includes(searchTerm) ||
            customer.email.toLowerCase().includes(searchTerm);

          const matchesFilter =
            filter === "all" ||
            (filter === "vip" && customer.isVIP === true) ||
            (filter === "regular" && !customer.isVIP);

          return matchesSearch && matchesFilter;
        });

        const totalPages = Math.max(
          1,
          Math.ceil(filteredCustomers.length / this.pageSize),
        );

        const currentPage = Math.min(Math.max(1, requestedPage), totalPages);

        const startIndex = (currentPage - 1) * this.pageSize;

        const paginatedCustomers = filteredCustomers.slice(
          startIndex,
          startIndex + this.pageSize,
        );

        return {
          customers: paginatedCustomers,
          totalCustomers: customers.length,
          filteredCount: filteredCustomers.length,
          currentPage,
          totalPages,
          pages: Array.from({ length: totalPages }, (_, index) => index + 1),
          start: filteredCustomers.length > 0 ? startIndex + 1 : 0,
          end: Math.min(startIndex + this.pageSize, filteredCustomers.length),
        };
      }),
    );
  }

  onSearch(value: string): void {
    this.pageSubject.next(1);
    this.searchSubject.next(value);
  }

  onFilter(value: string): void {
    if (value === "all" || value === "vip" || value === "regular") {
      this.pageSubject.next(1);
      this.filterSubject.next(value);
    }
  }

  changePage(page: number): void {
    this.pageSubject.next(Math.max(1, page));
  }

  getInitials(customer: Customer): string {
    return (
      customer.firstName.charAt(0) + customer.lastName.charAt(0)
    ).toUpperCase();
  }

  editCustomer(customer: Customer): void {
    if (typeof customer.id !== "string" || !customer.id) {
      this.notificationService.error(
        "Invalid customer ID",
        "The customer could not be opened.",
      );

      return;
    }

    this.router.navigate([
      "/customer-form",
      customer.id,
      customer.isVIP ?? false,
    ]);
  }

  async deleteCustomer(customer: Customer): Promise<void> {
    if (this.isDeleting) return;

    this.isDeleting = true;

    try {
      const confirmed = await this.confirmDialogService.confirm({
        title: "Delete customer?",
        message: `Are you sure you want to delete ${customer.firstName} ${customer.lastName}?`,
        confirmText: "Delete customer",
        cancelText: "Cancel",
        warning: "This action cannot be undone.",
      });

      if (!confirmed) return;

      await this.customerService.deleteCustomer(customer);

      this.notificationService.success(
        "Customer successfully deleted",
        `${customer.firstName} ${customer.lastName} has been removed.`,
      );
    } catch (error) {
      console.error(error);

      this.notificationService.error(
        "Customer deletion failed",
        "Please try again.",
      );
    } finally {
      this.isDeleting = false;
    }
  }
}
