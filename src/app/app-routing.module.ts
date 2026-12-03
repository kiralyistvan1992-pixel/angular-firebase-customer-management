import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LoginComponent } from "./components/login/login.component";
import { authGuard } from "./guards/auth.guard";

const routes: Routes = [
  { path: "login", component: LoginComponent },

  {
    path: "",
    loadComponent: () =>
      import("./components/home/home.component").then((m) => m.HomeComponent),
    canActivate: [authGuard],
  },

  {
    path: "customer-form",
    loadComponent: () =>
      import("./customer-form/customer-form.component").then(
        (m) => m.CustomerFormComponent,
      ),
    canActivate: [authGuard],
  },

  {
    path: "customer-form/:id/:isVIP",
    loadComponent: () =>
      import("./customer-form/customer-form.component").then(
        (m) => m.CustomerFormComponent,
      ),
    canActivate: [authGuard],
  },

  {
    path: "customer-list",
    loadComponent: () =>
      import("./customer-list/customer-list.component").then(
        (m) => m.CustomerListComponent,
      ),
    canActivate: [authGuard],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
