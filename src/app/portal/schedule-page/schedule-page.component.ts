import { Component, OnInit, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { ScheduleService } from '../../shared/services/schedule.service';
import { SubjectsService } from '../../shared/services/subjects.service';
import { Schedule } from '../../shared/models/schedule.model';
import { Subject } from '../../shared/models/subject.model';
import { Message } from '../../shared/models/message.model';

@Component({
    selector: 'vkr-schedule-page',
    standalone: false,
    templateUrl: './schedule-page.component.html'
})
export class SchedulePageComponent implements OnInit {
    schedule = signal<Schedule[]>([]);
    subjects = signal<Subject[]>([]);
    message = signal<Message | null>(null);

    constructor(private scheduleService: ScheduleService, private subjectsService: SubjectsService) {}

    ngOnInit(): void {
        forkJoin({
            schedule: this.scheduleService.getSchedule(),
            subjects: this.subjectsService.getSubjects()
        }).subscribe({
            next: ({ schedule, subjects }) => {
                this.schedule.set(schedule);
                this.subjects.set(subjects);
            },
            error: () => this.message.set(new Message('danger', 'Сервер недоступен'))
        });
    }

    subjectName(id: number): string {
        const s = this.subjects().find(x => x.id === id);
        return s ? s.name : '—';
    }
}