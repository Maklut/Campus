import { Pipe, PipeTransform } from '@angular/core';
import { SettingsService } from '../services/settings.service';

@Pipe({
    name: 't',
    standalone: false,
    pure: false   // пересчитывать при смене языка
})
export class TranslatePipe implements PipeTransform {
    constructor(private settings: SettingsService) {}

    transform(key: string): string {
        return this.settings.translate(key);
    }
}