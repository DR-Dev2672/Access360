import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ServiceService } from '../service.service';
import { Plan } from '../../models';

@Component({
  selector: 'app-plan-list',
  templateUrl: './plan-list.component.html',
  styleUrls: ['./plan-list.component.css']
})
export class PlanListComponent implements OnInit {
  plans: Plan[] = [];
  serviceId = '';

  constructor(private route: ActivatedRoute, private serviceService: ServiceService) {}

  ngOnInit() {
    this.serviceId = this.route.snapshot.paramMap.get('id') || '';
    this.serviceService.getServiceById(this.serviceId).subscribe(() => {
      this.plans = [
        {
          id: 'plan-1',
          serviceId: this.serviceId,
          name: 'Standard Plan',
          price: 29.99,
          interval: 'monthly',
          description: 'A reliable monthly subscription.',
          active: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: 'plan-2',
          serviceId: this.serviceId,
          name: 'Premium Plan',
          price: 79.99,
          interval: 'annual',
          description: 'A premium annual subscription.',
          active: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];
    });
  }
}
