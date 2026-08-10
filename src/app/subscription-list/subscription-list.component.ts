import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface Subscription {
  id: string;
  name: string;
  plan: string;
  status: 'active' | 'paused' | 'canceled';
  nextBillingDate: string;
}

@Component({
  selector: 'app-subscription-list',
  templateUrl: './subscription-list.component.html',
  styleUrls: ['./subscription-list.component.css']
})
export class SubscriptionListComponent implements OnInit {
  subscriptions: Subscription[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    this.subscriptions = [
      {
        id: '1',
        name: 'Acme Pro Plan',
        plan: 'Monthly',
        status: 'active',
        nextBillingDate: '2026-09-12'
      },
      {
        id: '2',
        name: 'Enterprise Suite',
        plan: 'Annual',
        status: 'paused',
        nextBillingDate: '2027-04-01'
      },
      {
        id: '3',
        name: 'Startup Basic',
        plan: 'Monthly',
        status: 'canceled',
        nextBillingDate: '—'
      }
    ];
  }

  edit(subscription: Subscription) {
    this.router.navigate(['/subscriptions', subscription.id, 'edit']);
  }

  cancel(subscription: Subscription) {
    subscription.status = 'canceled';
  }

  toggleStatus(subscription: Subscription) {
    if (subscription.status === 'active') {
      subscription.status = 'paused';
    } else if (subscription.status === 'paused') {
      subscription.status = 'active';
    }
  }
}
