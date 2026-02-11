import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { AuthService } from '../../core/services/auth.service';
import { ApiService } from '../../core/services/api.service';
import { NutritionPlan } from '../../core/models/models';

@Component({
  selector: 'app-nutrition',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatChipsModule],
  template: `
    <div class="space-y-6 animate-fade-in">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-poppins font-bold text-gray-800">Nutrition Planner 🥗</h1>
        <button mat-raised-button class="!rounded-full !bg-gradient-to-r !from-mama-peach-dark !to-mama-pink-dark !text-white">
          <mat-icon>add</mat-icon> Add Meal
        </button>
      </div>

      <!-- Summary -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <mat-card class="!rounded-cute !shadow-card p-4 text-center !bg-mama-peach-light">
          <p class="text-2xl font-bold text-orange-600">{{ totalCalories }}</p>
          <p class="text-xs text-gray-500">Total Calories</p>
        </mat-card>
        <mat-card class="!rounded-cute !shadow-card p-4 text-center !bg-mama-pink-light">
          <p class="text-2xl font-bold text-mama-rose">{{ totalProtein }}g</p>
          <p class="text-xs text-gray-500">Protein</p>
        </mat-card>
        <mat-card class="!rounded-cute !shadow-card p-4 text-center !bg-mama-lavender-light">
          <p class="text-2xl font-bold text-mama-purple">{{ totalIron }}mg</p>
          <p class="text-xs text-gray-500">Iron</p>
        </mat-card>
        <mat-card class="!rounded-cute !shadow-card p-4 text-center !bg-green-50">
          <p class="text-2xl font-bold text-green-600">{{ totalCalcium }}mg</p>
          <p class="text-xs text-gray-500">Calcium</p>
        </mat-card>
      </div>

      <!-- Meal Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <mat-card *ngFor="let meal of meals" class="!rounded-cute !shadow-card overflow-hidden hover:!shadow-hover transition-all">
          <div class="h-3" [class]="getMealTypeBar(meal.mealType)"></div>
          <div class="p-5">
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center">
                <mat-icon class="mr-2" [style.color]="getMealTypeColor(meal.mealType)">{{ getMealTypeIcon(meal.mealType) }}</mat-icon>
                <span class="text-xs font-medium text-gray-400 uppercase">{{ meal.mealType }}</span>
              </div>
              <span *ngIf="meal.aiGenerated" class="text-xs bg-mama-lavender-light text-mama-purple px-2 py-0.5 rounded-full">
                🤖 AI Generated
              </span>
            </div>
            <h3 class="font-semibold text-gray-700 text-lg mb-2">{{ meal.mealName }}</h3>
            <p class="text-sm text-gray-400 mb-3">{{ meal.ingredients }}</p>
            <div class="grid grid-cols-3 gap-2 text-center text-xs">
              <div class="bg-mama-peach-light rounded-xl py-2">
                <p class="font-bold text-orange-600">{{ meal.calories }}</p>
                <p class="text-gray-400">kcal</p>
              </div>
              <div class="bg-mama-pink-light rounded-xl py-2">
                <p class="font-bold text-mama-rose">{{ meal.proteinGrams }}g</p>
                <p class="text-gray-400">protein</p>
              </div>
              <div class="bg-mama-lavender-light rounded-xl py-2">
                <p class="font-bold text-mama-purple">{{ meal.carbsGrams }}g</p>
                <p class="text-gray-400">carbs</p>
              </div>
            </div>
            <p *ngIf="meal.notes" class="mt-3 text-xs text-gray-400 italic">💡 {{ meal.notes }}</p>
          </div>
        </mat-card>
      </div>
    </div>
  `
})
export class NutritionComponent implements OnInit {
  meals: NutritionPlan[] = [];
  totalCalories = 0; totalProtein = 0; totalIron = 0; totalCalcium = 0;

  constructor(private authService: AuthService, private apiService: ApiService) {}

  ngOnInit(): void {
    const userId = this.authService.user()?.id;
    if (userId) {
      this.apiService.getNutritionPlans(userId).subscribe({
        next: (res) => {
          this.meals = res.content;
          this.totalCalories = this.meals.reduce((s, m) => s + (m.calories || 0), 0);
          this.totalProtein = Math.round(this.meals.reduce((s, m) => s + (m.proteinGrams || 0), 0));
          this.totalIron = Math.round(this.meals.reduce((s, m) => s + (m.ironMg || 0), 0) * 10) / 10;
          this.totalCalcium = Math.round(this.meals.reduce((s, m) => s + (m.calciumMg || 0), 0));
        }
      });
    }
  }

  getMealTypeIcon(type: string): string {
    const map: Record<string, string> = { BREAKFAST: 'wb_sunny', LUNCH: 'restaurant', DINNER: 'nightlight', SNACK: 'cookie', SUPPLEMENT: 'medication' };
    return map[type] || 'restaurant';
  }
  getMealTypeColor(type: string): string {
    const map: Record<string, string> = { BREAKFAST: '#ffab91', LUNCH: '#f48fb1', DINNER: '#ce93d8', SNACK: '#a5d6a7', SUPPLEMENT: '#90caf9' };
    return map[type] || '#bdbdbd';
  }
  getMealTypeBar(type: string): string {
    const map: Record<string, string> = { BREAKFAST: 'bg-mama-peach', LUNCH: 'bg-mama-pink', DINNER: 'bg-mama-lavender', SNACK: 'bg-green-300', SUPPLEMENT: 'bg-blue-300' };
    return map[type] || 'bg-gray-300';
  }
}
