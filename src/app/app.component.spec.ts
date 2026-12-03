import { TestBed } from "@angular/core/testing";
import { CommonModule } from "@angular/common";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { provideRouter, RouterOutlet } from "@angular/router";
import { BehaviorSubject } from "rxjs";
import { User } from "@angular/fire/auth";

import { AppComponent } from "./app.component";
import { AuthService } from "./services/auth.service";

describe("AppComponent", () => {
  let user$: BehaviorSubject<User | null>;

  beforeEach(async () => {
    user$ = new BehaviorSubject<User | null>(null);

    await TestBed.configureTestingModule({
      imports: [CommonModule, RouterOutlet],
      declarations: [AppComponent],
      providers: [
        provideRouter([]),

        {
          provide: AuthService,
          useValue: { user$ },
        },
      ],

      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  it("should create the app", () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();
  });

  it("should have the title CustomerHub", () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    expect(app.title).toBe("CustomerHub");
  });

  it("should hide the sidebar when logged out", () => {
    const fixture = TestBed.createComponent(AppComponent);

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector("app-header")).toBeNull();
  });
});
