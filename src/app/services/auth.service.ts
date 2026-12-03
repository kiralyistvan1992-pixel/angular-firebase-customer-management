import { Injectable } from "@angular/core";
import {
  Auth,
  authState,
  signInWithEmailAndPassword,
  signOut,
  UserCredential,
} from "@angular/fire/auth";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  user$ = authState(this.auth);

  constructor(private auth: Auth) {}

  login(email: string, password: string): Promise<UserCredential> {
    return signInWithEmailAndPassword(this.auth, email, password);
  }

  logout(): Promise<void> {
    return signOut(this.auth);
  }
}
