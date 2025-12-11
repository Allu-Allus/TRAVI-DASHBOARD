import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { MentorsComponent } from './pages/mentors/mentors.component';
import { StudentsComponent } from './pages/students/students.component';
import { SettingsComponent } from './pages/settings/settings.component';
import { AnalyticsComponent } from './pages/analytics/analytics.component';
import { PnfComponent } from './pages/pnf/pnf.component';
import { AuthComponent } from './pages/auth/auth.component';
import { RegisterComponent } from './pages/register/register.component';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    {path:"",redirectTo:'home',pathMatch:'full'},
    {path:"home",component:HomeComponent},
    {path:"courses",component:CoursesComponent},
    {path:"mentors",component:MentorsComponent},
    {path:"students",component:StudentsComponent},
    {path:"settings",component:SettingsComponent},
    {path:"analytics",component:AnalyticsComponent},
    {path:"auth",component:AuthComponent},
    {path:"register",component:RegisterComponent},
    {path:"**",component:PnfComponent}

];
@NgModule({
    imports:[RouterModule.forRoot(routes)],
    exports:[RouterModule]
})
 export class AppRoutingModule{}