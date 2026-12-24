import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '../shared/shared.module';
import { PortalRoutingModule } from './portal-routing.module';
import { PortalComponent } from './portal.component';
import { DashboardPageComponent } from './dashboard-page/dashboard-page.component';
import { SchedulePageComponent } from './schedule-page/schedule-page.component';
import { GradesPageComponent } from './grades-page/grades-page.component';
import { ProfilePageComponent } from './profile-page/profile-page.component';
import { AdminPageComponent } from './admin-page/admin-page.component';
import { AboutPageComponent } from './about-page/about-page.component';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';
import { HeaderComponent } from './shared/components/header/header.component';

@NgModule({
    declarations: [
        PortalComponent,
        DashboardPageComponent,
        SchedulePageComponent,
        GradesPageComponent,
        ProfilePageComponent,
        AdminPageComponent,
        AboutPageComponent,
        SidebarComponent,
        HeaderComponent
    ],
    imports: [
        CommonModule,
        SharedModule,
        PortalRoutingModule
    ]
})
export class PortalModule { }