import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

interface SubscriptionFormValue {
  name: string;
  plan: string;
  status: string;
  nextBillingDate: string;
}

@Component({
  selector: 'app-subscription-form',
  templateUrl: './subscription-form.component.html',
  styleUrls: ['./subscription-form.component.css']
})
export class SubscriptionFormComponent implements OnInit {
  subscriptionForm!: FormGroup;
  isEditMode = false;
  plans = ['Monthly', 'Quarterly', 'Annual'];
  statuses = ['active', 'paused', 'canceled'];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.subscriptionForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      plan: [this.plans[0], Validators.required],
      status: [this.statuses[0], Validators.required],
      nextBillingDate: ['', Validators.required]
    });

    const id = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!id;

    if (this.isEditMode) {
      this.loadSubscription(id!);
    }
  }

  loadSubscription(id: string) {
    this.subscriptionForm.setValue({
      name: 'Sample Subscription',
      plan: 'Monthly',
      status: 'active',
      nextBillingDate: '2026-09-12'
    });
  }

  submit() {
    if (this.subscriptionForm.invalid) {
      this.subscriptionForm.markAllAsTouched();
      return;
    }

    const payload: SubscriptionFormValue = this.subscriptionForm.value;
    console.log('Saving subscription', payload);
    this.router.navigate(['/subscriptions']);
  }

  cancel() {
    this.router.navigate(['/subscriptions']);
  }
}
