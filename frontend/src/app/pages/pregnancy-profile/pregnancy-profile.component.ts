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
import { PregnancyProfile } from '../../core/models/models';

@Component({
  selector: 'app-pregnancy-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatIconModule, MatButtonModule, MatChipsModule,
            MatFormFieldModule, MatInputModule, MatSelectModule, MatSnackBarModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      <h1 class="text-2xl font-poppins font-bold text-gray-800">Pregnancy Profile 🤰</h1>

      <div *ngIf="profile && !showForm">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <mat-card class="!rounded-cute !shadow-card p-6">
            <h3 class="font-poppins font-semibold text-mama-rose mb-4 flex items-center">
              <mat-icon class="mr-2">info</mat-icon> Basic Information
            </h3>
            <div class="space-y-3">
              <div class="flex justify-between"><span class="text-gray-500">Blood Type</span><span class="font-medium">{{ profile.bloodType }}</span></div>
              <div class="flex justify-between"><span class="text-gray-500">Height</span><span class="font-medium">{{ profile.height }} cm</span></div>
              <div class="flex justify-between"><span class="text-gray-500">Pre-pregnancy Weight</span><span class="font-medium">{{ profile.prePregnancyWeight }} kg</span></div>
              <div class="flex justify-between"><span class="text-gray-500">Current Weight</span><span class="font-medium">{{ profile.currentWeight }} kg</span></div>
              <div class="flex justify-between"><span class="text-gray-500">Medical Conditions</span><span class="font-medium">{{ profile.medicalConditions || 'None' }}</span></div>
              <div class="flex justify-between"><span class="text-gray-500">Allergies</span><span class="font-medium">{{ profile.allergies || 'None' }}</span></div>
            </div>
          </mat-card>

          <mat-card class="!rounded-cute !shadow-card p-6">
            <h3 class="font-poppins font-semibold text-mama-purple mb-4 flex items-center">
              <mat-icon class="mr-2">calendar_today</mat-icon> Timeline
            </h3>
            <div class="space-y-3">
              <div class="flex justify-between"><span class="text-gray-500">Last Menstrual Period</span><span class="font-medium">{{ profile.lastMenstrualPeriod | date:'mediumDate' }}</span></div>
              <div class="flex justify-between"><span class="text-gray-500">Expected Due Date</span><span class="font-medium text-mama-rose">{{ profile.expectedDueDate | date:'mediumDate' }}</span></div>
              <div class="flex justify-between"><span class="text-gray-500">Current Week</span><span class="font-medium text-mama-purple text-lg">Week {{ profile.currentWeek }}</span></div>
              <div class="flex justify-between"><span class="text-gray-500">Trimester</span><span class="font-medium">{{ profile.currentTrimester }}</span></div>
              <div class="flex justify-between"><span class="text-gray-500">Status</span>
                <mat-chip [class]="profile.status === 'ACTIVE' ? '!bg-green-100 !text-green-700' : '!bg-gray-100'">{{ profile.status }}</mat-chip>
              </div>
              <div class="flex justify-between"><span class="text-gray-500">Doctor</span><span class="font-medium">{{ profile.doctorName || 'Not assigned' }}</span></div>
            </div>
          </mat-card>
        </div>
      </div>

      <!-- Create/Edit Form -->
      <div *ngIf="showForm || !profile">
        <mat-card class="!rounded-cute !shadow-card p-8">
          <h3 class="text-xl font-poppins font-semibold text-mama-rose mb-6 flex items-center">
            <mat-icon class="mr-2">pregnant_woman</mat-icon> {{ profile ? 'Edit' : 'Create' }} Pregnancy Profile
          </h3>
          <form [formGroup]="profileForm" (ngSubmit)="onSubmit()" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Last Menstrual Period</mat-label>
                <input matInput type="date" formControlName="lastMenstrualPeriod">
                <mat-error>Required</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Expected Due Date</mat-label>
                <input matInput type="date" formControlName="expectedDueDate">
                <mat-error>Required</mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Blood Type</mat-label>
                <mat-select formControlName="bloodType">
                  <mat-option *ngFor="let t of bloodTypes" [value]="t">{{ t }}</mat-option>
                </mat-select>
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Height (cm)</mat-label>
                <input matInput type="number" formControlName="height">
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Pre-pregnancy Weight (kg)</mat-label>
                <input matInput type="number" formControlName="prePregnancyWeight">
              </mat-form-field>

              <mat-form-field appearance="outline" class="w-full">
                <mat-label>Current Weight (kg)</mat-label>
                <input matInput type="number" formControlName="currentWeight">
              </mat-form-field>
            </div>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Medical Conditions</mat-label>
              <textarea matInput formControlName="medicalConditions" rows="2" placeholder="e.g., gestational diabetes, anemia..."></textarea>
            </mat-form-field>

            <mat-form-field appearance="outline" class="w-full">
              <mat-label>Allergies</mat-label>
              <textarea matInput formControlName="allergies" rows="2" placeholder="e.g., penicillin, shellfish..."></textarea>
            </mat-form-field>

            <div class="flex gap-3 justify-end">
              <button *ngIf="profile" mat-button type="button" (click)="showForm = false" class="!rounded-full">Cancel</button>
              <button mat-raised-button type="submit" [disabled]="profileForm.invalid || saving"
                      class="!rounded-full !bg-gradient-to-r !from-mama-pink-dark !to-mama-lavender-dark !text-white">
                {{ saving ? 'Saving...' : 'Save Profile 🌸' }}
              </button>
            </div>
          </form>
        </mat-card>
      </div>
    </div>
  `
})
export class PregnancyProfileComponent implements OnInit {
  profile: PregnancyProfile | null = null;
  showForm = false;
  saving = false;
  profileForm!: FormGroup;
  bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private apiService: ApiService,
    private snackBar: MatSnackBar
  ) {
    this.profileForm = this.fb.group({
      lastMenstrualPeriod: ['', Validators.required],
      expectedDueDate: ['', Validators.required],
      bloodType: [''],
      height: [null],
      prePregnancyWeight: [null],
      currentWeight: [null],
      medicalConditions: [''],
      allergies: ['']
    });
  }

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    const userId = this.authService.user()?.id;
    if (userId) {
      this.apiService.getPregnancyProfiles(userId).subscribe({
        next: (res) => {
          this.profile = res.content.find(p => p.status === 'ACTIVE') || res.content[0] || null;
        }
      });
    }
  }

  onSubmit(): void {
    if (this.profileForm.invalid) return;
    this.saving = true;
    const userId = this.authService.user()?.id;
    if (!userId) return;

    this.apiService.createPregnancyProfile(userId, this.profileForm.value).subscribe({
      next: (res) => {
        this.profile = res;
        this.showForm = false;
        this.saving = false;
        this.snackBar.open('Pregnancy profile created successfully! 🌸', 'Close', { duration: 3000 });
        this.loadProfile();
      },
      error: (err) => {
        this.saving = false;
        this.snackBar.open(err.error?.message || 'Failed to save profile', 'Close', { duration: 3000 });
      }
    });
  }
}
