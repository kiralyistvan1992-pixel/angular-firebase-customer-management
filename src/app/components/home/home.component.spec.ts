import { ComponentFixture, TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { of } from "rxjs";

import { HomeComponent } from "./home.component";
import { CustomerService } from "../../services/customer.service";

describe("HomeComponent", () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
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

            loadTestData: jasmine
              .createSpy("loadTestData")
              .and.resolveTo(undefined),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
