import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PortalComponent } from './portal.component';
import { DashboardPageComponent } from './dashboard-page/dashboard-page.component';
import { SchedulePageComponent } from './schedule-page/schedule-page.component';
import { GradesPageComponent } from './grades-page/grades-page.component';
import { ProfilePageComponent } from './profile-page/profile-page.component';
import { AdminPageComponent } from './admin-page/admin-page.component';
import { AboutPageComponent } from './about-page/about-page.component';
import { AuthGuard } from '../shared/guards/auth.guard';
import { AdminGuard } from '../shared/guards/admin.guard';

const routes: Routes = [
    {
        path: 'portal',
        component: PortalComponent,
        canActivate: [AuthGuard],
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: DashboardPageComponent },
            { path: 'schedule', component: SchedulePageComponent },
            { path: 'grades', component: GradesPageComponent },
            { path: 'profile', component: ProfilePageComponent },
            { path: 'admin', component: AdminPageComponent, canActivate: [AdminGuard] },
            { path: 'about', component: AboutPageComponent }
        ]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class PortalRoutingModule { }