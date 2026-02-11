package com.nestie.service;

import com.nestie.dto.PageResponse;
import com.nestie.dto.PregnancyProfileDTO;
import com.nestie.entity.PregnancyProfile;
import com.nestie.entity.PregnancyProfile.PregnancyStatus;
import com.nestie.entity.User;
import com.nestie.exception.ResourceNotFoundException;
import com.nestie.repository.PregnancyProfileRepository;
import com.nestie.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

@Service
@RequiredArgsConstructor
public class PregnancyProfileService {

    private final PregnancyProfileRepository profileRepository;
    private final UserRepository userRepository;

    public PregnancyProfileDTO.Response create(Long userId, PregnancyProfileDTO.Request request) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        PregnancyProfile profile = PregnancyProfile.builder()
            .user(user)
            .lastMenstrualPeriod(request.getLastMenstrualPeriod())
            .expectedDueDate(request.getExpectedDueDate())
            .bloodType(request.getBloodType())
            .prePregnancyWeight(request.getPrePregnancyWeight())
            .currentWeight(request.getCurrentWeight())
            .height(request.getHeight())
            .medicalConditions(request.getMedicalConditions())
            .allergies(request.getAllergies())
            .status(PregnancyStatus.ACTIVE)
            .build();

        if (request.getDoctorId() != null) {
            User doctor = userRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor", "id", request.getDoctorId()));
            profile.setDoctor(doctor);
        }

        calculateWeekAndTrimester(profile);
        return mapToResponse(profileRepository.save(profile));
    }

    public PageResponse<PregnancyProfileDTO.Response> getByUserId(Long userId, int page, int size) {
        Page<PregnancyProfile> profiles = profileRepository.findByUserId(userId,
            PageRequest.of(page, size, Sort.by("createdAt").descending()));

        return PageResponse.<PregnancyProfileDTO.Response>builder()
            .content(profiles.getContent().stream().map(this::mapToResponse).toList())
            .page(profiles.getNumber())
            .size(profiles.getSize())
            .totalElements(profiles.getTotalElements())
            .totalPages(profiles.getTotalPages())
            .last(profiles.isLast())
            .build();
    }

    public PregnancyProfileDTO.Response getById(Long id) {
        PregnancyProfile profile = profileRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("PregnancyProfile", "id", id));
        calculateWeekAndTrimester(profile);
        return mapToResponse(profile);
    }

    public PregnancyProfileDTO.Response update(Long id, PregnancyProfileDTO.Request request) {
        PregnancyProfile profile = profileRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("PregnancyProfile", "id", id));

        if (request.getCurrentWeight() != null) profile.setCurrentWeight(request.getCurrentWeight());
        if (request.getMedicalConditions() != null) profile.setMedicalConditions(request.getMedicalConditions());
        if (request.getAllergies() != null) profile.setAllergies(request.getAllergies());

        calculateWeekAndTrimester(profile);
        return mapToResponse(profileRepository.save(profile));
    }

    public void delete(Long id) {
        if (!profileRepository.existsById(id)) {
            throw new ResourceNotFoundException("PregnancyProfile", "id", id);
        }
        profileRepository.deleteById(id);
    }

    private void calculateWeekAndTrimester(PregnancyProfile profile) {
        long days = ChronoUnit.DAYS.between(profile.getLastMenstrualPeriod(), LocalDate.now());
        int weeks = (int) (days / 7);
        profile.setCurrentWeek(Math.min(weeks, 42));
        if (weeks <= 12) profile.setCurrentTrimester(1);
        else if (weeks <= 27) profile.setCurrentTrimester(2);
        else profile.setCurrentTrimester(3);
    }

    private PregnancyProfileDTO.Response mapToResponse(PregnancyProfile p) {
        return PregnancyProfileDTO.Response.builder()
            .id(p.getId())
            .userId(p.getUser().getId())
            .userName(p.getUser().getFullName())
            .lastMenstrualPeriod(p.getLastMenstrualPeriod())
            .expectedDueDate(p.getExpectedDueDate())
            .currentWeek(p.getCurrentWeek())
            .currentTrimester(p.getCurrentTrimester())
            .bloodType(p.getBloodType())
            .prePregnancyWeight(p.getPrePregnancyWeight())
            .currentWeight(p.getCurrentWeight())
            .height(p.getHeight())
            .medicalConditions(p.getMedicalConditions())
            .allergies(p.getAllergies())
            .status(p.getStatus())
            .doctorId(p.getDoctor() != null ? p.getDoctor().getId() : null)
            .doctorName(p.getDoctor() != null ? p.getDoctor().getFullName() : null)
            .createdAt(p.getCreatedAt())
            .build();
    }
}
