package com.nestie.repository;

import com.nestie.entity.NutritionPlan;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface NutritionPlanRepository extends JpaRepository<NutritionPlan, Long> {
    Page<NutritionPlan> findByUserId(Long userId, Pageable pageable);
    List<NutritionPlan> findByUserIdAndScheduledDate(Long userId, LocalDate date);
    List<NutritionPlan> findByUserIdAndMealType(Long userId, NutritionPlan.MealType mealType);
    List<NutritionPlan> findByPregnancyIdAndPregnancyWeek(Long pregnancyId, Integer week);
    List<NutritionPlan> findByAiGeneratedTrue();
}
