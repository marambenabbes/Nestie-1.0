import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { AuthService } from '../../core/services/auth.service';
import { ApiService } from '../../core/services/api.service';
import { BabyGrowth } from '../../core/models/models';

@Component({
  selector: 'app-baby-growth',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatTableModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-poppins font-bold text-gray-800">Baby Growth Tracking 👶</h1>
        <button mat-raised-button class="!rounded-full !bg-gradient-to-r !from-green-400 !to-mama-lavender-dark !text-white">
          <mat-icon>add</mat-icon> Record Growth
        </button>
      </div>

      <!-- Growth Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <mat-card *ngFor="let record of growthRecords" class="!rounded-cute !shadow-card p-5 hover:!shadow-hover transition-all">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center">
              <div class="w-10 h-10 rounded-full bg-mama-lavender-light flex items-center justify-center mr-3">
                <span class="font-bold text-mama-purple text-sm">W{{ record.weekNumber }}</span>
              </div>
              <div>
                <p class="font-semibold text-gray-700">Week {{ record.weekNumber }}</p>
                <p class="text-xs text-gray-400">{{ record.recordedDate | date:'mediumDate' }}</p>
              </div>
            </div>
            <span *ngIf="record.growthPercentile" class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
              {{ record.growthPercentile }}
            </span>
          </div>

          <div class="grid grid-cols-2 gap-3 text-sm">
            <div class="bg-mama-pink-light rounded-xl p-3 text-center">
              <p class="text-lg font-bold text-mama-rose">{{ record.weightGrams }}g</p>
              <p class="text-xs text-gray-400">Weight</p>
            </div>
            <div class="bg-mama-lavender-light rounded-xl p-3 text-center">
              <p class="text-lg font-bold text-mama-purple">{{ record.lengthCm }}cm</p>
              <p class="text-xs text-gray-400">Length</p>
            </div>
            <div class="bg-mama-peach-light rounded-xl p-3 text-center" *ngIf="record.headCircumferenceCm">
              <p class="text-lg font-bold text-orange-600">{{ record.headCircumferenceCm }}cm</p>
              <p class="text-xs text-gray-400">Head</p>
            </div>
            <div class="bg-red-50 rounded-xl p-3 text-center" *ngIf="record.heartRate">
              <p class="text-lg font-bold text-red-500">{{ record.heartRate }}</p>
              <p class="text-xs text-gray-400">BPM</p>
            </div>
          </div>

          <p *ngIf="record.developmentNotes" class="mt-3 text-xs text-gray-500 bg-gray-50 rounded-xl p-3">
            🌱 {{ record.developmentNotes }}
          </p>
          <p *ngIf="record.aiComparison" class="mt-2 text-xs text-mama-purple bg-mama-lavender-light rounded-xl p-3">
            🤖 {{ record.aiComparison }}
          </p>
        </mat-card>
      </div>

      <div *ngIf="growthRecords.length === 0" class="text-center py-12">
        <mat-icon class="!text-6xl text-mama-lavender">child_friendly</mat-icon>
        <p class="text-gray-400 font-poppins mt-4">No growth records yet</p>
      </div>
    </div>
  `
})
export class BabyGrowthComponent implements OnInit {
  growthRecords: BabyGrowth[] = [];

  constructor(private authService: AuthService, private apiService: ApiService) {}

  ngOnInit(): void {
    const userId = this.authService.user()?.id;
    if (userId) {
      this.apiService.getPregnancyProfiles(userId).subscribe({
        next: (res) => {
          const activeProfile = res.content.find(p => p.status === 'ACTIVE');
          if (activeProfile) {
            this.apiService.getGrowthRecords(activeProfile.id).subscribe({
              next: (records) => this.growthRecords = records
            });
          }
        }
      });
    }
  }
}
