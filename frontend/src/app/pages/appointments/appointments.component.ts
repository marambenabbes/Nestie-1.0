import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../core/services/auth.service';
import { ApiService } from '../../core/services/api.service';
import { Appointment } from '../../core/models/models';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatIconModule, MatButtonModule, MatChipsModule,
            MatFormFieldModule, MatInputModule, MatSelectModule, MatSnackBarModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-poppins font-bold text-gray-800">Appointments 📅</h1>
        <button mat-raised-button (click)="showForm = !showForm"
                class="!rounded-full !bg-gradient-to-r !from-mama-pink-dark !to-mama-lavender-dark !text-white">
          <mat-icon>{{ showForm ? 'close' : 'add' }}</mat-icon> {{ showForm ? 'Cancel' : 'Book Appointment' }}
        </button>
      </div>

      <!-- Booking Form -->
      <mat-card *ngIf="showForm" class="!rounded-cute !shadow-card p-6">
        <h3 class="text-lg font-poppins font-semibold text-mama-purple mb-4">New Appointment</h3>
        <form [formGroup]="aptForm" (ngSubmit)="onSubmit()" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Appointment Date & Time</mat-label>
              <input matInput type="datetime-local" formControlName="appointmentDate">
              <mat-error>Required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Type</mat-label>
              <mat-select formControlName="type">
                <mat-option value="CHECKUP">Checkup</mat-option>
                <mat-option value="ULTRASOUND">Ultrasound</mat-option>
                <mat-option value="LAB_WORK">Lab Work</mat-option>
                <mat-option value="CONSULTATION">Consultation</mat-option>
                <mat-option value="EMERGENCY">Emergency</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Doctor ID</mat-label>
              <input matInput type="number" formControlName="doctorId" placeholder="Enter doctor ID">
              <mat-error>Required</mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Location</mat-label>
              <input matInput formControlName="location" placeholder="Hospital / Clinic name">
            </mat-form-field>
          </div>

          <mat-form-field appearance="outline" class="w-full">
            <mat-label>Reason</mat-label>
            <textarea matInput formControlName="reason" rows="2" placeholder="Reason for appointment..."></textarea>
          </mat-form-field>

          <mat-form-field appearance="outline" class="w-full">
            <mat-label>Notes</mat-label>
            <textarea matInput formControlName="notes" rows="2" placeholder="Additional notes..."></textarea>
          </mat-form-field>

          <div class="flex justify-end">
            <button mat-raised-button type="submit" [disabled]="aptForm.invalid || saving"
                    class="!rounded-full !bg-gradient-to-r !from-mama-pink-dark !to-mama-lavender-dark !text-white">
              {{ saving ? 'Booking...' : 'Book Appointment 📅' }}
            </button>
          </div>
        </form>
      </mat-card>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <mat-card *ngFor="let apt of appointments" class="!rounded-cute !shadow-card p-5 hover:!shadow-hover transition-all">
          <div class="flex items-start justify-between">
            <div class="flex items-center">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center mr-4"
                   [class]="getTypeColor(apt.type)">
                <mat-icon class="text-white">{{ getTypeIcon(apt.type) }}</mat-icon>
              </div>
              <div>
                <p class="font-semibold text-gray-700">{{ apt.type | titlecase }}</p>
                <p class="text-sm text-gray-400">Dr. {{ apt.doctorName || 'TBD' }}</p>
              </div>
            </div>
            <mat-chip [class]="getStatusColor(apt.status)" class="!text-xs">{{ apt.status }}</mat-chip>
          </div>
          <div class="mt-4 flex items-center text-sm text-gray-500">
            <mat-icon class="!text-lg mr-1">event</mat-icon>
            {{ apt.appointmentDate | date:'EEE, MMM d, y · h:mm a' }}
          </div>
          <div *ngIf="apt.location" class="mt-2 flex items-center text-sm text-gray-400">
            <mat-icon class="!text-lg mr-1">location_on</mat-icon>
            {{ apt.location }}
          </div>
          <p *ngIf="apt.reason" class="mt-3 text-sm text-gray-500 bg-gray-50 rounded-xl p-3">{{ apt.reason }}</p>
        </mat-card>
      </div>

      <div *ngIf="appointments.length === 0 && !showForm" class="text-center py-12">
        <mat-icon class="!text-6xl text-mama-lavender">calendar_today</mat-icon>
        <p class="text-gray-400 font-poppins mt-4">No appointments scheduled yet</p>
      </div>
    </div>
  `
})
export class AppointmentsComponent implements OnInit {
  appointments: Appointment[] = [];
  showForm = false;
  saving = false;
  aptForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private apiService: ApiService,
    private snackBar: MatSnackBar
  ) {
    this.aptForm = this.fb.group({
      appointmentDate: ['', Validators.required],
      type: ['CHECKUP'],
      doctorId: [null, Validators.required],
      location: [''],
      reason: [''],
      notes: ['']
    });
  }

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    const userId = this.authService.user()?.id;
    if (userId) {
      this.apiService.getPatientAppointments(userId).subscribe({
        next: (res) => this.appointments = res.content
      });
    }
  }

  onSubmit(): void {
    if (this.aptForm.invalid) return;
    this.saving = true;
    const userId = this.authService.user()?.id;
    if (!userId) return;

    this.apiService.createAppointment(userId, this.aptForm.value).subscribe({
      next: () => {
        this.showForm = false;
        this.saving = false;
        this.aptForm.reset({ type: 'CHECKUP' });
        this.snackBar.open('Appointment booked successfully! 📅', 'Close', { duration: 3000 });
        this.loadAppointments();
      },
      error: (err) => {
        this.saving = false;
        this.snackBar.open(err.error?.message || 'Failed to book appointment', 'Close', { duration: 3000 });
      }
    });
  }

  getTypeIcon(type: string): string {
    const map: Record<string, string> = { CHECKUP: 'check_circle', ULTRASOUND: 'monitor', LAB_WORK: 'science', EMERGENCY: 'emergency', CONSULTATION: 'forum' };
    return map[type] || 'event';
  }
  getTypeColor(type: string): string {
    const map: Record<string, string> = { CHECKUP: 'bg-mama-pink', ULTRASOUND: 'bg-mama-lavender', LAB_WORK: 'bg-mama-peach', EMERGENCY: 'bg-red-400', CONSULTATION: 'bg-blue-400' };
    return map[type] || 'bg-gray-400';
  }
  getStatusColor(status: string): string {
    const map: Record<string, string> = { SCHEDULED: '!bg-blue-100 !text-blue-700', CONFIRMED: '!bg-green-100 !text-green-700', COMPLETED: '!bg-gray-100', CANCELLED: '!bg-red-100 !text-red-700' };
    return map[status] || '';
  }
}
