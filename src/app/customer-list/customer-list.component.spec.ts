import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { of } from "rxjs";

import { CustomerListComponent } from "./customer-list.component";
import { CustomerService } from "../services/customer.service";

describe("CustomerListComponent", () => {
  let component: CustomerListComponent;
  let fixture: ComponentFixture<CustomerListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerListComponent],
      providers: [
        provideRouter([]),

        {
          provide: CustomerService,
          useValue: {
            getCustomers: jasmine
              .createSpy("getCustomers")
              .and.returnValue(of([])),

            getVipCustomers: jasmine
              .createSpy("getVipCustomers")
              .and.returnValue(of([])),

            deleteCustomer: jasmine
              .createSpy("deleteCustomer")
              .and.resolveTo(undefined),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
