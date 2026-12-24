import { Component, Input } from '@angular/core';
import { Message } from '../../models/message.model';

@Component({
    selector: 'vkr-alert',
    standalone: false,
    templateUrl: './alert.component.html'
})
export class AlertComponent {
    @Input() message: Message | null = null;
}