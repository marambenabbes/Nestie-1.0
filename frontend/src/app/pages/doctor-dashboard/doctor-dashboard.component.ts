import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      <h1 class="text-2xl font-poppins font-bold text-gray-800">Doctor Dashboard 🩺</h1>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <mat-card class="!rounded-cute !shadow-card p-6 !bg-gradient-to-br !from-mama-pink-light !to-white">
          <div class="flex items-center">
            <div class="w-14 h-14 rounded-full bg-mama-pink/20 flex items-center justify-center mr-4">
              <mat-icon class="text-mama-rose !text-3xl">people</mat-icon>
            </div>
            <div><p class="text-3xl font-bold text-mama-rose">12</p><p class="text-sm text-gray-400">Active Patients</p></div>
          </div>
        </mat-card>
        <mat-card class="!rounded-cute !shadow-card p-6 !bg-gradient-to-br !from-mama-lavender-light !to-white">
          <div class="flex items-center">
            <div class="w-14 h-14 rounded-full bg-mama-lavender/20 flex items-center justify-center mr-4">
              <mat-icon class="text-mama-purple !text-3xl">event</mat-icon>
            </div>
            <div><p class="text-3xl font-bold text-mama-purple">5</p><p class="text-sm text-gray-400">Today's Appointments</p></div>
          </div>
        </mat-card>
        <mat-card class="!rounded-cute !shadow-card p-6 !bg-gradient-to-br !from-red-50 !to-white">
          <div class="flex items-center">
            <div class="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mr-4">
              <mat-icon class="text-red-500 !text-3xl">warning</mat-icon>
            </div>
            <div><p class="text-3xl font-bold text-red-500">2</p><p class="text-sm text-gray-400">AI Flagged Cases</p></div>
          </div>
        </mat-card>
      </div>
    </div>
  `
})
export class DoctorDashboardComponent {}
