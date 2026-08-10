import { Component, OnInit } from '@angular/core';
import { ServiceService } from '../service.service';
import { Service } from '../../models';

@Component({
  selector: 'app-service-list',
  templateUrl: './service-list.component.html',
  styleUrls: ['./service-list.component.css']
})
export class ServiceListComponent implements OnInit {
  services: Service[] = [];

  constructor(private serviceService: ServiceService) {}

  ngOnInit() {
    this.serviceService.getServices().subscribe(data => {
      this.services = data;
    });
  }
}
