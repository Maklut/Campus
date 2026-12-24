import { Component, OnInit, signal, computed } from '@angular/core';
import { forkJoin } from 'rxjs';
import { ScheduleService } from '../../shared/services/schedule.service';
import { GradesService } from '../../shared/services/grades.service';
import { SubjectsService } from '../../shared/services/subjects.service';
import { Schedule } from '../../shared/models/schedule.model';
import { Grade } from '../../shared/models/grade.model';
import { Subject } from '../../shared/models/subject.model';
import { Message } from '../../shared/models/message.model';
import { AuthService } from '../../shared/services/auth.service';

@Component({
    selector: 'vkr-dashboard-page',
    standalone: false,
    templateUrl: './dashboard-page.component.html'
})
export class DashboardPageComponent implements OnInit {
    schedule = signal<Schedule[]>([]);
    grades = signal<Grade[]>([]);
    subjects = signal<Subject[]>([]);
    message = signal<Message | null>(null);
    loading = signal(true);
    user = this.auth.getUser();

    constructor(
        private scheduleService: ScheduleService,
        private gradesService: GradesService,
        private subjectsService: SubjectsService,
        private auth: AuthService
    ) {}

    ngOnInit(): void {
        forkJoin({
            schedule: this.scheduleService.getSchedule(),
            grades: this.gradesService.getGrades(),
            subjects: this.subjectsService.getSubjects()
        }).subscribe({
            next: ({ schedule, grades, subjects }) => {
                this.schedule.set(schedule);
                this.grades.set(grades);
                this.subjects.set(subjects);
                this.loading.set(false);
            },
            error: () => {
                this.loading.set(false);
                this.message.set(new Message('danger', 'Сервер недоступен'));
            }
        });
    }

    myGrades = computed(() => this.grades().filter(g => g.studentId === this.user.id));

    average = computed(() => {
        const g = this.myGrades();
        if (!g.length) return 0;
        return g.reduce((s, x) => s + x.value, 0) / g.length;
    });

    subjectName(id: number): string {
        const s = this.subjects().find(x => x.id === id);
        return s ? s.name : '—';
    }

    todaySchedule = computed(() => {
        const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
        const today = days[new Date().getDay()];
        return this.schedule().filter(s => s.dayOfWeek === today);
    });
}