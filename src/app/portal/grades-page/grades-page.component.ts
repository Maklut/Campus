import { Component, OnInit, signal, computed } from '@angular/core';
import { forkJoin } from 'rxjs';
import { GradesService } from '../../shared/services/grades.service';
import { SubjectsService } from '../../shared/services/subjects.service';
import { Grade } from '../../shared/models/grade.model';
import { Subject } from '../../shared/models/subject.model';
import { AuthService } from '../../shared/services/auth.service';

@Component({
    selector: 'vkr-grades-page',
    standalone: false,
    templateUrl: './grades-page.component.html'
})
export class GradesPageComponent implements OnInit {
    grades = signal<Grade[]>([]);
    subjects = signal<Subject[]>([]);
    user = this.auth.getUser();

    constructor(
        private gradesService: GradesService,
        private subjectsService: SubjectsService,
        private auth: AuthService
    ) {}

    ngOnInit(): void {
        forkJoin({
            grades: this.gradesService.getGrades(),
            subjects: this.subjectsService.getSubjects()
        }).subscribe(({ grades, subjects }) => {
            this.grades.set(grades);
            this.subjects.set(subjects);
        });
    }

    myGrades = computed(() => this.grades().filter(g => g.studentId === this.user.id));

    subjectName(id: number): string {
        const s = this.subjects().find(x => x.id === id);
        return s ? s.name : '—';
    }
}