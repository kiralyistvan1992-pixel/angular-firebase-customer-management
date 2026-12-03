import { Component } from "@angular/core";
import { combineLatest, map, Observable } from "rxjs";
import { CustomerService } from "../../services/customer.service";
import { NotificationService } from "../../services/notification.service";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

interface DashboardStats {
  total: number;
  regular: number;
  vip: number;
  newsletter: number;
  regularPercentage: number;
  vipPercentage: number;
}

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.css",
})
export class HomeComponent {
  public loadInProgress: boolean = false;

  public stats$: Observable<DashboardStats>;

  constructor(
    private customerService: CustomerService,
    private notificationService: NotificationService,
  ) {
    this.stats$ = combineLatest([
      this.customerService.getCustomers(),
      this.customerService.getVipCustomers(),
    ]).pipe(
      map(([customers, vipCustomers]) => {
        const allCustomers = [...customers, ...vipCustomers];

        const total = allCustomers.length;
        const regular = customers.length;
        const vip = vipCustomers.length;

        const newsletter = allCustomers.filter(
          (customer) => customer.newsletter,
        ).length;

        const regularPercentage =
          total > 0 ? Math.round((regular / total) * 100) : 0;

        const vipPercentage = total > 0 ? 100 - regularPercentage : 0;

        return {
          total,
          regular,
          vip,
          newsletter,
          regularPercentage,
          vipPercentage,
        };
      }),
    );
  }

  public async loadTestData(): Promise<void> {
    if (this.loadInProgress) return;

    this.loadInProgress = true;

    try {
      await this.customerService.loadTestData();

      this.notificationService.success(
        "Test data successfully loaded",
        "Your customer database is up to date.",
      );
    } catch (error) {
      console.error(error);

      this.notificationService.error(
        "Failed to load test data",
        "Please try again.",
      );
    } finally {
      this.loadInProgress = false;
    }
  }
}
