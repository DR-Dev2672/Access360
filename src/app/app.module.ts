import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ProfileComponent } from './profile/profile/profile.component';
import { EditProfileComponent } from './profile/edit-profile/edit-profile.component';
import { ServiceListComponent } from './services/service-list/service-list.component';
import { PlanListComponent } from './services/plan-list/plan-list.component';
import { SubscriptionListComponent } from './subscription/subscription-list/subscription-list.component';
import { PurchaseSubscriptionComponent } from './subscription/purchase-subscription/purchase-subscription.component';
import { RenewSubscriptionComponent } from './subscription/renew-subscription/renew-subscription.component';
import { PaymentHistoryComponent } from './payments/payment-history/payment-history.component';
import { NotificationListComponent } from './notifications/notification-list/notification-list.component';
import { JwtInterceptor } from './core/interceptors/jwt.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    LoginComponent,
    RegisterComponent,
    ProfileComponent,
    EditProfileComponent,
    ServiceListComponent,
    PlanListComponent,
    SubscriptionListComponent,
    PurchaseSubscriptionComponent,
    RenewSubscriptionComponent,
    PaymentHistoryComponent,
    NotificationListComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
