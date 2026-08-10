import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { User } from '../../models';
import { ProfileService } from '../profile.service';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.css']
})
export class EditProfileComponent implements OnInit {
  profile: Partial<User> = {};
  errorMessage = '';

  constructor(private profileService: ProfileService, private router: Router) {}

  ngOnInit() {
    this.profileService.getProfile().subscribe(profile => {
      this.profile = profile;
    });
  }

  save() {
    this.profileService.updateProfile(this.profile).subscribe({
      next: () => this.router.navigate(['/profile']),
      error: () => {
        this.errorMessage = 'Failed to update profile.';
      }
    });
  }
}
