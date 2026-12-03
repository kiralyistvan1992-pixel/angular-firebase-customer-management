import { ComponentFixture, TestBed } from "@angular/core/testing";
import { CommonModule } from "@angular/common";
import { provideRouter, RouterModule } from "@angular/router";
import { of } from "rxjs";

import { HeaderComponent } from "./header.component";
import { AuthService } from "../../services/auth.service";

describe("HeaderComponent", () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterModule],
      declarations: [HeaderComponent],
      providers: [
        provideRouter([]),

        {
          provide: AuthService,
          useValue: {
            user$: of(null),
            logout: jasmine.createSpy("logout").and.resolveTo(undefined),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });
});
