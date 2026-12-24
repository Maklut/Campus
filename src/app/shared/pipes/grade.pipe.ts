import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'gradeClass', standalone: false })
export class GradeClassPipe implements PipeTransform {
    transform(value: number): string {
        if (value === 5) return 'grade5';
        if (value === 4) return 'grade4';
        if (value === 3) return 'grade3';
        return 'grade2';
    }
}