import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../shared/services/auth.service';
import { User } from '../../../../shared/models/user.model';

@Component({
    selector: 'vkr-header',
    standalone: false,
    templateUrl: './header.component.html'
})
export class HeaderComponent implements OnInit {
    date = new Date();
    user!: User;

    constructor(private auth: AuthService, private router: Router) {}

    ngOnInit(): void {
        this.user = this.auth.getUser();
    }

    onLogout(): void {
        this.auth.logout();
        this.router.navigate(['/login']);
    }
}