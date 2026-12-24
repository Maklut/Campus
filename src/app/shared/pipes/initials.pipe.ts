import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'initials', standalone: false })
export class InitialsPipe implements PipeTransform {
    transform(fio: string): string {
        if (!fio) return '?';
        return fio.split(' ').slice(0, 2).map(s => s[0]).join('').toUpperCase();
    }
}