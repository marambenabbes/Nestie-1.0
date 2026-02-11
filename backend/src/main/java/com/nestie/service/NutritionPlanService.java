package com.nestie.service;

import com.nestie.dto.NutritionPlanDTO;
import com.nestie.dto.PageResponse;
import com.nestie.entity.NutritionPlan;
import com.nestie.entity.User;
import com.nestie.exception.ResourceNotFoundException;
import com.nestie.repository.NutritionPlanRepository;
import com.nestie.repository.PregnancyProfileRepository;
import com.nestie.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class NutritionPlanService {

    private final NutritionPlanRepository nutritionPlanRepository;
    private final UserRepository userRepository;
    private final PregnancyProfileRepository pregnancyProfileRepository;

    public NutritionPlanDTO.Response create(Long userId, NutritionPlanDTO.Request request) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        NutritionPlan plan = NutritionPlan.builder()
            .user(user)
            .mealName(request.getMealName())
            .mealType(request.getMealType())
            .ingredients(request.getIngredients())
            .calories(request.getCalories())
            .proteinGrams(request.getProteinGrams())
            .carbsGrams(request.getCarbsGrams())
            .fatGrams(request.getFatGrams())
            .folicAcidMcg(request.getFolicAcidMcg())
            .ironMg(request.getIronMg())
            .calciumMg(request.getCalciumMg())
            .scheduledDate(request.getScheduledDate())
            .pregnancyWeek(request.getPregnancyWeek())
            .notes(request.getNotes())
            .build();

        if (request.getPregnancyId() != null) {
            plan.setPregnancy(pregnancyProfileRepository.findById(request.getPregnancyId())
                .orElseThrow(() -> new ResourceNotFoundException("PregnancyProfile", "id", request.getPregnancyId())));
        }

        return mapToResponse(nutritionPlanRepository.save(plan));
    }

    public PageResponse<NutritionPlanDTO.Response> getByUserId(Long userId, int page, int size) {
        Page<NutritionPlan> plans = nutritionPlanRepository.findByUserId(userId,
            PageRequest.of(page, size, Sort.by("scheduledDate").descending()));

        return PageResponse.<NutritionPlanDTO.Response>builder()
            .content(plans.getContent().stream().map(this::mapToResponse).toList())
            .page(plans.getNumber())
            .size(plans.getSize())
            .totalElements(plans.getTotalElements())
            .totalPages(plans.getTotalPages())
            .last(plans.isLast())
            .build();
    }

    public NutritionPlanDTO.Response getById(Long id) {
        NutritionPlan plan = nutritionPlanRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("NutritionPlan", "id", id));
        return mapToResponse(plan);
    }

    public NutritionPlanDTO.Response update(Long id, NutritionPlanDTO.Request request) {
        NutritionPlan plan = nutritionPlanRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("NutritionPlan", "id", id));

        if (request.getMealName() != null) plan.setMealName(request.getMealName());
        if (request.getMealType() != null) plan.setMealType(request.getMealType());
        if (request.getIngredients() != null) plan.setIngredients(request.getIngredients());
        if (request.getCalories() != null) plan.setCalories(request.getCalories());
        if (request.getNotes() != null) plan.setNotes(request.getNotes());

        return mapToResponse(nutritionPlanRepository.save(plan));
    }

    public void delete(Long id) {
        if (!nutritionPlanRepository.existsById(id)) {
            throw new ResourceNotFoundException("NutritionPlan", "id", id);
        }
        nutritionPlanRepository.deleteById(id);
    }

    private NutritionPlanDTO.Response mapToResponse(NutritionPlan n) {
        return NutritionPlanDTO.Response.builder()
            .id(n.getId())
            .userId(n.getUser().getId())
            .mealName(n.getMealName())
            .mealType(n.getMealType())
            .ingredients(n.getIngredients())
            .calories(n.getCalories())
            .proteinGrams(n.getProteinGrams())
            .carbsGrams(n.getCarbsGrams())
            .fatGrams(n.getFatGrams())
            .folicAcidMcg(n.getFolicAcidMcg())
            .ironMg(n.getIronMg())
            .calciumMg(n.getCalciumMg())
            .scheduledDate(n.getScheduledDate())
            .pregnancyWeek(n.getPregnancyWeek())
            .aiGenerated(n.isAiGenerated())
            .notes(n.getNotes())
            .createdAt(n.getCreatedAt())
            .build();
    }
}
