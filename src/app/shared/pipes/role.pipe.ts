import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'roleName', standalone: false })
export class RoleNamePipe implements PipeTransform {
    transform(role: string): string {
        if (role === 'student') return 'Студент';
        if (role === 'teacher') return 'Преподаватель';
        if (role === 'admin') return 'Администратор';
        return role;
    }
}