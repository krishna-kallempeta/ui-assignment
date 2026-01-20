import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-templates-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './templates-list.html',
  styleUrl: './templates-list.css',
})
export class TemplatesList {
  templates = [
    {
      id: 'T01',
      name: 'US-FDA-01',
      region: 'USA',
      modifiedBy: 'CuneSoft Support',
      modifiedOn: '01-01-1970'
    },
    {
      id: 'T02',
      name: 'US-FDA-02',
      region: 'USA',
      modifiedBy: 'CuneSoft Support',
      modifiedOn: '01-01-1970'
    },
    {
      id: 'T03',
      name: 'Europe-CESP-01',
      region: 'Europe',
      modifiedBy: 'CuneSoft Support',
      modifiedOn: '01-01-1970'
    }
  ];
}
