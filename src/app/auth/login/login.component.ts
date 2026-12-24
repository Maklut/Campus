import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { Message } from '../../shared/models/message.model';
import { noSpacesValidator } from '../../shared/validators/custom.validators';

@Component({
    selector: 'vkr-login',
    standalone: false,
    templateUrl: './login.component.html'
})
export class LoginComponent implements OnInit {
    form!: FormGroup;
    message: Message | null = null;

    constructor(private auth: AuthService, private router: Router) {}

    ngOnInit(): void {
        this.message = null;
        this.form = new FormGroup({
            email: new FormControl('test@test.ru', [
                Validators.required,
                Validators.email,
                noSpacesValidator()
            ]),
            password: new FormControl('12345678', [
                Validators.required,
                Validators.minLength(6),
                noSpacesValidator()
            ])
        });
    }

    onSubmit(): void {
        const { email, password } = this.form.value;
        this.auth.login(email, password).subscribe({
            next: (users) => {
                if (users.length) {
                    this.router.navigate(['/portal/dashboard']);
                } else {
                    this.message = new Message('danger', 'Неверный email или пароль');
                }
            },
            error: () => this.message = new Message('danger', 'Сервер недоступен')
        });
    }

    get email() { return this.form.get('email')!; }
    get password() { return this.form.get('password')!; }
}