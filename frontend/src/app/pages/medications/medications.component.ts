import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { AuthService } from '../../core/services/auth.service';
import { ApiService } from '../../core/services/api.service';
import { Medication } from '../../core/models/models';

@Component({
  selector: 'app-medications',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatSlideToggleModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-poppins font-bold text-gray-800">Medication Manager 💊</h1>
        <button mat-raised-button class="!rounded-full !bg-gradient-to-r !from-mama-lavender-dark !to-mama-pink-dark !text-white">
          <mat-icon>add</mat-icon> Add Medication
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <mat-card *ngFor="let med of medications" class="!rounded-cute !shadow-card p-5 hover:!shadow-hover transition-all"
                  [class.!border-l-4]="true" [class.!border-mama-pink]="med.active" [class.!border-gray-300]="!med.active">
          <div class="flex items-start justify-between">
            <div class="flex items-center">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center mr-4"
                   [class]="med.active ? 'bg-mama-pink-light' : 'bg-gray-100'">
                <mat-icon [class]="med.active ? 'text-mama-rose' : 'text-gray-400'">medication</mat-icon>
              </div>
              <div>
                <h3 class="font-semibold text-gray-700">{{ med.medicationName }}</h3>
                <p class="text-sm text-gray-400">{{ med.dosage }} · {{ med.frequency?.replace('_', ' ') }}</p>
              </div>
            </div>
            <mat-slide-toggle [checked]="med.active" color="primary" class="!scale-75"></mat-slide-toggle>
          </div>
          <div class="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div class="flex items-center text-gray-500">
              <mat-icon class="!text-lg mr-1 text-mama-lavender">alarm</mat-icon>
              {{ med.reminderTime || 'No reminder' }}
            </div>
            <div class="flex items-center text-gray-500">
              <mat-icon class="!text-lg mr-1 text-mama-peach">person</mat-icon>
              {{ med.prescribedBy || 'Self' }}
            </div>
          </div>
          <p *ngIf="med.instructions" class="mt-3 text-xs text-gray-400 bg-mama-cream rounded-xl p-3">
            📝 {{ med.instructions }}
          </p>
          <div *ngIf="med.startDate" class="mt-2 text-xs text-gray-400">
            {{ med.startDate | date:'mediumDate' }} → {{ med.endDate ? (med.endDate | date:'mediumDate') : 'Ongoing' }}
          </div>
        </mat-card>
      </div>
    </div>
  `
})
export class MedicationsComponent implements OnInit {
  medications: Medication[] = [];

  constructor(private authService: AuthService, private apiService: ApiService) {}

  ngOnInit(): void {
    const userId = this.authService.user()?.id;
    if (userId) {
      this.apiService.getMedications(userId).subscribe({ next: (res) => this.medications = res.content });
    }
  }
}
