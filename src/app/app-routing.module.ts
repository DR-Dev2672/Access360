import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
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

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: 'profile/edit', component: EditProfileComponent, canActivate: [AuthGuard] },
  { path: 'services', component: ServiceListComponent, canActivate: [AuthGuard] },
  { path: 'services/:id/plans', component: PlanListComponent, canActivate: [AuthGuard] },
  { path: 'subscriptions', component: SubscriptionListComponent, canActivate: [AuthGuard] },
  { path: 'subscriptions/purchase', component: PurchaseSubscriptionComponent, canActivate: [AuthGuard] },
  { path: 'subscriptions/:id/renew', component: RenewSubscriptionComponent, canActivate: [AuthGuard] },
  { path: 'payments', component: PaymentHistoryComponent, canActivate: [AuthGuard] },
  { path: 'notifications', component: NotificationListComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: 'dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
