import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'dayShort', standalone: false })
export class DayShortPipe implements PipeTransform {
    private map: Record<string, string> = {
        'Понедельник': 'Пн', 'Вторник': 'Вт', 'Среда': 'Ср',
        'Четверг': 'Чт', 'Пятница': 'Пт', 'Суббота': 'Сб'
    };
    transform(value: string): string { return this.map[value] ?? value; }
}