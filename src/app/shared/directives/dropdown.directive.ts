import { Directive, ElementRef, HostBinding, HostListener } from '@angular/core';

@Directive({
    selector: '[vkrDropdown]',
    standalone: false
})
export class DropdownDirective {
    @HostBinding('class.open') isOpen = false;

    constructor(private el: ElementRef) {}

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent): void {
        if (!this.el.nativeElement.contains(event.target)) {
            this.isOpen = false;
        }
    }

    @HostListener('click', ['$event'])
    onHostClick(event: MouseEvent): void {
        if (event.target === this.el.nativeElement || this.el.nativeElement.contains(event.target as Node)) {
            this.isOpen = !this.isOpen;
        }
    }
}