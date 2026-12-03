import { TestBed } from "@angular/core/testing";
import { FirebaseApp, initializeApp, deleteApp } from "firebase/app";
import { Firestore } from "@angular/fire/firestore";
import { getFirestore, terminate } from "firebase/firestore";

import { CustomerService } from "./customer.service";

describe("CustomerService", () => {
  let service: CustomerService;
  let firebaseApp: FirebaseApp;
  let firestore: Firestore;

  beforeEach(() => {
    firebaseApp = initializeApp(
      {
        apiKey: "fake-api-key",
        projectId: "demo-customerhub",
        appId: "1:123:web:test",
      },
      "customer-service-test",
    );

    firestore = getFirestore(firebaseApp);

    TestBed.configureTestingModule({
      providers: [
        CustomerService,

        {
          provide: Firestore,
          useValue: firestore,
        },
      ],
    });

    service = TestBed.inject(CustomerService);
  });

  afterEach(async () => {
    TestBed.resetTestingModule();
    await terminate(firestore);
    await deleteApp(firebaseApp);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });
});
