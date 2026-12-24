import { Directive, Input, TemplateRef, ViewContainerRef, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Directive({
    selector: '[vkrRole]',
    standalone: false
})
export class RoleDirective implements OnInit {
    @Input('vkrRole') role: string = '';

    constructor(
        private tpl: TemplateRef<any>,
        private vcr: ViewContainerRef,
        private auth: AuthService
    ) {}

    ngOnInit(): void {
        if (this.auth.hasRole(this.role)) {
            this.vcr.createEmbeddedView(this.tpl);
        }
    }
}