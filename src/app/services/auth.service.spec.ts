import { TestBed } from "@angular/core/testing";
import { FirebaseApp, initializeApp, deleteApp } from "firebase/app";
import { Auth } from "@angular/fire/auth";
import { initializeAuth, inMemoryPersistence } from "firebase/auth";

import { AuthService } from "./auth.service";

describe("AuthService", () => {
  let service: AuthService;
  let firebaseApp: FirebaseApp;

  beforeEach(() => {
    firebaseApp = initializeApp(
      {
        apiKey: "fake-api-key",
        projectId: "demo-customerhub",
        appId: "1:123:web:test",
      },
      "auth-service-test",
    );

    const auth = initializeAuth(firebaseApp, {
      persistence: inMemoryPersistence,
    });

    TestBed.configureTestingModule({
      providers: [
        AuthService,

        {
          provide: Auth,
          useValue: auth,
        },
      ],
    });

    service = TestBed.inject(AuthService);
  });

  afterEach(async () => {
    TestBed.resetTestingModule();
    await deleteApp(firebaseApp);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
