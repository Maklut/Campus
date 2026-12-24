import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DropdownDirective } from './directives/dropdown.directive';
import { RoleDirective } from './directives/role.directive';
import { AlertComponent } from './components/alert/alert.component';
import { SettingsComponent } from './components/settings/settings.component';
import { GradeClassPipe } from './pipes/grade.pipe';
import { DayShortPipe } from './pipes/day.pipe';
import { InitialsPipe } from './pipes/initials.pipe';
import { RoleNamePipe } from './pipes/role.pipe';
import { TranslatePipe } from './pipes/translate.pipe';

@NgModule({
    declarations: [
        DropdownDirective,
        RoleDirective,
        AlertComponent,
        SettingsComponent,
        GradeClassPipe,
        DayShortPipe,
        InitialsPipe,
        RoleNamePipe,
        TranslatePipe
    ],
    imports: [CommonModule],
    exports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        DropdownDirective,
        RoleDirective,
        AlertComponent,
        SettingsComponent,
        GradeClassPipe,
        DayShortPipe,
        InitialsPipe,
        RoleNamePipe,
        TranslatePipe
    ]
})
export class SharedModule { }