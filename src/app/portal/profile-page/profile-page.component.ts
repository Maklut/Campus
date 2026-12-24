import { Component } from '@angular/core';
import { AuthService } from '../../shared/services/auth.service';
import { User } from '../../shared/models/user.model';

@Component({
    selector: 'vkr-profile-page',
    standalone: false,
    templateUrl: './profile-page.component.html'
})
export class ProfilePageComponent {
    user: User = this.auth.getUser();
    constructor(private auth: AuthService) {}
}