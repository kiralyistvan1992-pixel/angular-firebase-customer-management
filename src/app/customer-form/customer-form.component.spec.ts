import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { of } from "rxjs";

import { CustomerFormComponent } from "./customer-form.component";
import { CustomerService } from "../services/customer.service";

describe("CustomerFormComponent", () => {
  let component: CustomerFormComponent;
  let fixture: ComponentFixture<CustomerFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerFormComponent],
      providers: [
        provideRouter([]),

        {
          provide: CustomerService,
          useValue: {
            createCustomer: jasmine
              .createSpy("createCustomer")
              .and.returnValue(of(undefined)),

            getCustomerById: jasmine.createSpy("getCustomerById"),

            updateCustomer: jasmine
              .createSpy("updateCustomer")
              .and.resolveTo(undefined),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
