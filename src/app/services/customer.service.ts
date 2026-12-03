import { Injectable } from "@angular/core";
import {
  addDoc,
  collection,
  doc,
  Firestore,
  getDocs,
  getDoc,
  writeBatch,
  collectionData,
  deleteDoc,
  updateDoc,
} from "@angular/fire/firestore";
import { Customer } from "../models/customer.model";
import { customers } from "../models/customers";
import { vipCustomers } from "../models/customers";
import { Observable, from, map, tap } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class CustomerService {
  private readonly customersCollectionRef = collection(
    this.firestore,
    "customers",
  );

  private readonly vipCustomersCollectionRef = collection(
    this.firestore,
    "vipCustomers",
  );

  constructor(private firestore: Firestore) {}

  public createCustomer(customer: Customer): Observable<void> {
    const { isVIP, ...customerData } = customer;

    const collectionRef = isVIP
      ? this.vipCustomersCollectionRef
      : this.customersCollectionRef;

    return from(addDoc(collectionRef, customerData)).pipe(
      tap(() => console.log("Customer successfully created!")),
      map(() => undefined),
    );
  }

  public getCustomers(): Observable<Customer[]> {
    return (
      collectionData(this.customersCollectionRef, {
        idField: "id",
      }) as Observable<Customer[]>
    ).pipe(
      map((customers) =>
        customers.map((customer) => ({
          ...customer,
          isVIP: false,
        })),
      ),
    );
  }

  public getVipCustomers(): Observable<Customer[]> {
    return (
      collectionData(this.vipCustomersCollectionRef, {
        idField: "id",
      }) as Observable<Customer[]>
    ).pipe(
      map((customers) =>
        customers.map((customer) => ({
          ...customer,
          isVIP: true,
        })),
      ),
    );
  }

  public async getCustomerById(id: string, isVIP: boolean): Promise<Customer> {
    const collectionRef = isVIP
      ? this.vipCustomersCollectionRef
      : this.customersCollectionRef;

    const customerRef = doc(collectionRef, id);
    const snapshot = await getDoc(customerRef);

    if (!snapshot.exists()) {
      throw new Error("Customer not found!");
    }

    return {
      ...snapshot.data(),
      id: snapshot.id,
      isVIP,
    } as Customer;
  }

  public async updateCustomer(
    id: string,
    originalIsVIP: boolean,
    customer: Customer,
  ): Promise<void> {
    const { id: customerId, isVIP, ...customerData } = customer;

    const originalCollectionRef = originalIsVIP
      ? this.vipCustomersCollectionRef
      : this.customersCollectionRef;

    const targetCollectionRef = isVIP
      ? this.vipCustomersCollectionRef
      : this.customersCollectionRef;

    const originalCustomerRef = doc(originalCollectionRef, id);

    if (originalIsVIP === Boolean(isVIP)) {
      await updateDoc(originalCustomerRef, customerData);
    } else {
      const targetCustomerRef = doc(targetCollectionRef);

      const batch = writeBatch(this.firestore);

      batch.set(targetCustomerRef, customerData);

      batch.delete(originalCustomerRef);

      await batch.commit();
    }

    console.log("Customer successfully updated!");
  }

  public async deleteCustomer(customer: Customer): Promise<void> {
    if (typeof customer.id !== "string" || !customer.id) {
      throw new Error("Customer ID is missing or invalid!");
    }

    const collectionRef = customer.isVIP
      ? this.vipCustomersCollectionRef
      : this.customersCollectionRef;

    const customerRef = doc(collectionRef, customer.id);

    await deleteDoc(customerRef);

    console.log("Customer successfully deleted!");
  }

  public async loadTestData(): Promise<void> {
    const normalSnapshot = await getDocs(this.customersCollectionRef);
    const vipSnapshot = await getDocs(this.vipCustomersCollectionRef);

    const existingEmails = new Set<string>();

    [...normalSnapshot.docs, ...vipSnapshot.docs].forEach((document) => {
      const email = document.data()["email"];

      if (typeof email === "string") {
        existingEmails.add(email.trim().toLowerCase());
      }
    });

    const batch = writeBatch(this.firestore);

    for (const customer of customers) {
      const email = customer.email.trim().toLowerCase();

      if (!existingEmails.has(email)) {
        const { id, isVIP, ...customerData } = customer;

        batch.set(doc(this.customersCollectionRef), customerData);
        existingEmails.add(email);
      }
    }

    for (const customer of vipCustomers) {
      const email = customer.email.trim().toLowerCase();

      if (!existingEmails.has(email)) {
        const { id, isVIP, ...customerData } = customer;

        batch.set(doc(this.vipCustomersCollectionRef), customerData);
        existingEmails.add(email);
      }
    }

    await batch.commit();

    console.log("Test data successfully loaded!");
  }
}
