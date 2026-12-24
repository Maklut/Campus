import { Component, OnInit, signal, computed } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { UsersService } from '../../shared/services/users.service';
import { SessionsService } from '../../shared/services/sessions.service';
import { ScheduleService } from '../../shared/services/schedule.service';
import { GradesService } from '../../shared/services/grades.service';
import { SubjectsService } from '../../shared/services/subjects.service';
import { GroupsService } from '../../shared/services/groups.service';
import { User } from '../../shared/models/user.model';
import { Session } from '../../shared/models/session.model';
import { Schedule } from '../../shared/models/schedule.model';
import { Grade } from '../../shared/models/grade.model';
import { Subject } from '../../shared/models/subject.model';
import { Group } from '../../shared/models/group.model';
import { Message } from '../../shared/models/message.model';
import { notFutureDateValidator } from '../../shared/validators/custom.validators';

@Component({
    selector: 'vkr-admin-page',
    standalone: false,
    templateUrl: './admin-page.component.html'
})
export class AdminPageComponent implements OnInit {
    users = signal<User[]>([]);
    sessions = signal<Session[]>([]);
    schedule = signal<Schedule[]>([]);
    grades = signal<Grade[]>([]);
    subjects = signal<Subject[]>([]);
    groups = signal<Group[]>([]);

    message = signal<Message | null>(null);
    tab: 'users' | 'sessions' | 'schedule' | 'grades' | 'subjects' = 'users';
    search = signal('');

    scheduleForm!: FormGroup;
    gradeForm!: FormGroup;
    subjectForm!: FormGroup;

    editingScheduleId: number | null = null;
    editingSubjectId: number | null = null;

    constructor(
        private usersService: UsersService,
        private sessionsService: SessionsService,
        private scheduleService: ScheduleService,
        private gradesService: GradesService,
        private subjectsService: SubjectsService,
        private groupsService: GroupsService
    ) {}

    ngOnInit(): void {
        this.scheduleForm = new FormGroup({
            groupId: new FormControl('', Validators.required),
            subjectId: new FormControl('', Validators.required),
            dayOfWeek: new FormControl('Понедельник', Validators.required),
            time: new FormControl('09:00 - 10:30', Validators.required),
            room: new FormControl('', Validators.required)
        });

        this.gradeForm = new FormGroup({
            studentId: new FormControl('', Validators.required),
            subjectId: new FormControl('', Validators.required),
            value: new FormControl('5', [Validators.required, Validators.min(2), Validators.max(5)]),
            date: new FormControl(
                new Date().toISOString().slice(0, 10),
                [Validators.required, notFutureDateValidator()]
            )
        });

        this.subjectForm = new FormGroup({
            name: new FormControl('', Validators.required),
            teacher: new FormControl('', Validators.required)
        });

        this.loadAll();
    }

    loadAll(): void {
        forkJoin({
            users: this.usersService.getUsers(),
            sessions: this.sessionsService.getSessions(),
            schedule: this.scheduleService.getSchedule(),
            grades: this.gradesService.getGrades(),
            subjects: this.subjectsService.getSubjects(),
            groups: this.groupsService.getGroups()
        }).subscribe({
            next: ({ users, sessions, schedule, grades, subjects, groups }) => {
                this.users.set(users);
                this.sessions.set(sessions);
                this.schedule.set(schedule);
                this.grades.set(grades);
                this.subjects.set(subjects);
                this.groups.set(groups);
            },
            error: () => this.message.set(new Message('danger', 'Сервер недоступен'))
        });
    }

    filteredUsers = computed(() => {
        const q = this.search().toLowerCase();
        return this.users().filter(u =>
            u.fio.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            u.group.toLowerCase().includes(q)
        );
    });

    students = computed(() => this.users().filter(u => u.role === 'student'));

    subjectName(id: number): string {
        const s = this.subjects().find(x => x.id === id);
        return s ? s.name : '—';
    }

    groupName(id: number): string {
        const g = this.groups().find(x => x.id === id);
        return g ? g.name : '—';
    }

    studentName(id: number): string {
        const u = this.users().find(x => x.id === id);
        return u ? u.fio : '—';
    }

    deleteUser(id: number): void {
        if (!confirm('Удалить пользователя?')) return;
        this.usersService.deleteUser(id).subscribe({
            next: () => this.users.set(this.users().filter(u => u.id !== id)),
            error: () => this.message.set(new Message('danger', 'Не удалось удалить'))
        });
    }

    deleteSession(id: number): void {
        this.sessionsService.deleteSession(id).subscribe({
            next: () => this.sessions.set(this.sessions().filter(s => s.id !== id)),
            error: () => this.message.set(new Message('danger', 'Не удалось удалить'))
        });
    }

    // ---------- Расписание ----------
    submitSchedule(): void {
        if (this.scheduleForm.invalid) return;
        const { groupId, subjectId, dayOfWeek, time, room } = this.scheduleForm.value;
        const s = new Schedule(Number(groupId), Number(subjectId), dayOfWeek, time, room);

        if (this.editingScheduleId !== null) {
            this.scheduleService.updateSchedule(this.editingScheduleId, s).subscribe({
                next: (updated) => {
                    this.schedule.set(
                        this.schedule().map(x => x.id === updated.id ? updated : x)
                    );
                    this.cancelScheduleEdit();
                    this.message.set(new Message('success', 'Занятие обновлено'));
                },
                error: () => this.message.set(new Message('danger', 'Не удалось обновить занятие'))
            });
        } else {
            this.scheduleService.addSchedule(s).subscribe({
                next: (created) => {
                    this.schedule.set([...this.schedule(), created]);
                    this.scheduleForm.reset({
                        groupId: '', subjectId: '', dayOfWeek: 'Понедельник',
                        time: '09:00 - 10:30', room: ''
                    });
                    this.message.set(new Message('success', 'Занятие добавлено'));
                },
                error: () => this.message.set(new Message('danger', 'Не удалось добавить занятие'))
            });
        }
    }

    editSchedule(s: Schedule): void {
        this.editingScheduleId = s.id ?? null;
        this.scheduleForm.setValue({
            groupId: s.groupId,
            subjectId: s.subjectId,
            dayOfWeek: s.dayOfWeek,
            time: s.time,
            room: s.room
        });
    }

    cancelScheduleEdit(): void {
        this.editingScheduleId = null;
        this.scheduleForm.reset({
            groupId: '', subjectId: '', dayOfWeek: 'Понедельник',
            time: '09:00 - 10:30', room: ''
        });
    }

    deleteSchedule(id: number): void {
        this.scheduleService.deleteSchedule(id).subscribe({
            next: () => this.schedule.set(this.schedule().filter(s => s.id !== id)),
            error: () => this.message.set(new Message('danger', 'Не удалось удалить занятие'))
        });
    }

    // ---------- Оценки ----------
    addGrade(): void {
        if (this.gradeForm.invalid) return;
        const { studentId, subjectId, value, date } = this.gradeForm.value;
        const g = new Grade(Number(studentId), Number(subjectId), Number(value), date);
        this.gradesService.addGrade(g).subscribe({
            next: (created) => {
                this.grades.set([...this.grades(), created]);
                this.gradeForm.reset({
                    studentId: '', subjectId: '', value: '5',
                    date: new Date().toISOString().slice(0, 10)
                });
                this.message.set(new Message('success', 'Оценка выставлена'));
            },
            error: () => this.message.set(new Message('danger', 'Не удалось выставить оценку'))
        });
    }

    deleteGrade(id: number): void {
        this.gradesService.deleteGrade(id).subscribe({
            next: () => this.grades.set(this.grades().filter(g => g.id !== id)),
            error: () => this.message.set(new Message('danger', 'Не удалось удалить оценку'))
        });
    }

    // ---------- Предметы ----------
    submitSubject(): void {
        if (this.subjectForm.invalid) return;
        const { name, teacher } = this.subjectForm.value;
        const s = new Subject(name, teacher);

        if (this.editingSubjectId !== null) {
            this.subjectsService.updateSubject(this.editingSubjectId, s).subscribe({
                next: (updated) => {
                    this.subjects.set(
                        this.subjects().map(x => x.id === updated.id ? updated : x)
                    );
                    this.cancelSubjectEdit();
                    this.message.set(new Message('success', 'Предмет обновлён'));
                },
                error: () => this.message.set(new Message('danger', 'Не удалось обновить предмет'))
            });
        } else {
            this.subjectsService.addSubject(s).subscribe({
                next: (created) => {
                    this.subjects.set([...this.subjects(), created]);
                    this.subjectForm.reset({ name: '', teacher: '' });
                    this.message.set(new Message('success', 'Предмет добавлен'));
                },
                error: () => this.message.set(new Message('danger', 'Не удалось добавить предмет'))
            });
        }
    }

    editSubject(s: Subject): void {
        this.editingSubjectId = s.id ?? null;
        this.subjectForm.setValue({ name: s.name, teacher: s.teacher });
    }

    cancelSubjectEdit(): void {
        this.editingSubjectId = null;
        this.subjectForm.reset({ name: '', teacher: '' });
    }

    deleteSubject(id: number): void {
        if (!confirm('Удалить предмет?')) return;
        this.subjectsService.deleteSubject(id).subscribe({
            next: () => this.subjects.set(this.subjects().filter(s => s.id !== id)),
            error: () => this.message.set(new Message('danger', 'Не удалось удалить предмет'))
        });
    }
}