import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { User } from '../../shared/models/user.model';
import { Message } from '../../shared/models/message.model';
import {
    noSpacesValidator,
    fioValidator,
    passwordValidator
} from '../../shared/validators/custom.validators';

@Component({
    selector: 'vkr-signup',
    standalone: false,
    templateUrl: './signup.component.html'
})
export class SignupComponent implements OnInit {
    form!: FormGroup;
    message: Message | null = null;

    constructor(private auth: AuthService, private router: Router) {}

    ngOnInit(): void {
        this.form = new FormGroup({
            fio: new FormControl('', [Validators.required, fioValidator()]),
            group: new FormControl('', [Validators.required, noSpacesValidator()]),
            email: new FormControl('', [Validators.required, Validators.email, noSpacesValidator()]),
            password: new FormControl('', [Validators.required, passwordValidator(), noSpacesValidator()]),
            agree: new FormControl(false, Validators.requiredTrue)
        });
    }

    onSubmit(): void {
        const { fio, group, email, password } = this.form.value;
        const user = new User(fio, group, email, password, 'student');
        this.auth.signup(user).subscribe({
            next: () => this.router.navigate(['/login'], { queryParams: { registered: true } }),
            error: () => this.message = new Message('danger', 'Сервер недоступен')
        });
    }

    get fio() { return this.form.get('fio')!; }
    get group() { return this.form.get('group')!; }
    get email() { return this.form.get('email')!; }
    get password() { return this.form.get('password')!; }
}