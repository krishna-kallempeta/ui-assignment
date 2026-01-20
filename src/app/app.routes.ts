import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
// import { MainLayout } from './layout/main-layout/main-layout';
import { MainLayout } from './layout/main-layout';

import { TemplatesList } from './pages/templates-list/templates-list';
import { CreateTemplate } from './pages/create-template/create-template';
import { EditTemplate } from './pages/edit-template/edit-template';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'templates', component: TemplatesList },
      { path: 'create-template', component: CreateTemplate },
      { path: 'edit-template', component: EditTemplate },
      { path: '', redirectTo: 'templates', pathMatch: 'full' }
    ]
  }
];
