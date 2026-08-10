import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SubscriptionService } from '../subscription.service';

@Component({
  selector: 'app-renew-subscription',
  templateUrl: './renew-subscription.component.html',
  styleUrls: ['./renew-subscription.component.css']
})
export class RenewSubscriptionComponent {
  subscriptionId = '';
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private subscriptionService: SubscriptionService,
    private router: Router
  ) {
    this.subscriptionId = this.route.snapshot.paramMap.get('id') || '';
  }

  renew() {
    if (!this.subscriptionId) {
      this.errorMessage = 'Missing subscription id.';
      return;
    }

    this.subscriptionService.renewSubscription(this.subscriptionId).subscribe({
      next: () => this.router.navigate(['/subscriptions']),
      error: () => {
        this.errorMessage = 'Failed to renew subscription.';
      }
    });
  }
}
