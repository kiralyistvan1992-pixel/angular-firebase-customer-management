import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { initializeApp, provideFirebaseApp } from "@angular/fire/app";
import { getFirestore, provideFirestore } from "@angular/fire/firestore";
import { FooterComponent } from "./components/footer/footer.component";
import { HeaderComponent } from "./components/header/header.component";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { getAuth, provideAuth } from "@angular/fire/auth";
import { LoginComponent } from "./components/login/login.component";
import { NotificationComponent } from "./components/notification/notification.component";
import { ConfirmDialogComponent } from "./components/confirm-dialog/confirm-dialog.component";

@NgModule({
  declarations: [
    AppComponent,
    FooterComponent,
    HeaderComponent,
    LoginComponent,
    NotificationComponent,
    ConfirmDialogComponent,
  ],

  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule, FormsModule],

  providers: [
    provideFirebaseApp(() =>
      initializeApp({
        apiKey: "AIzaSyD3qNPJdtnf0f8oHIKXu7TmOEXg9biyCbY",
        authDomain: "customer-management-79ccb.firebaseapp.com",
        projectId: "customer-management-79ccb",
        storageBucket: "customer-management-79ccb.firebasestorage.app",
        messagingSenderId: "642924346333",
        appId: "1:642924346333:web:59394a3184ad33ead91434",
      }),
    ),

    provideFirestore(() => getFirestore()),
    provideAuth(() => getAuth()),
  ],

  bootstrap: [AppComponent],
})
export class AppModule {}
