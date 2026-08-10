import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SubscriptionService } from '../subscription.service';
import { Subscription } from '../../models';

@Component({
  selector: 'app-purchase-subscription',
  templateUrl: './purchase-subscription.component.html',
  styleUrls: ['./purchase-subscription.component.css']
})
export class PurchaseSubscriptionComponent {
  planId = '';
  userId = '';
  status = 'active';
  nextBillingDate = '';
  errorMessage = '';

  constructor(private subscriptionService: SubscriptionService, private router: Router) {}

  submit() {
    const payload: Partial<Subscription> = {
      userId: this.userId,
      planId: this.planId,
      status: this.status,
      nextBillingDate: this.nextBillingDate,
      startedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    this.subscriptionService.purchaseSubscription(payload).subscribe({
      next: () => this.router.navigate(['/subscriptions']),
      error: () => {
        this.errorMessage = 'Failed to purchase subscription.';
      }
    });
  }
}
