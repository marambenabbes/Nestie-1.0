package com.nestie.repository;

import com.nestie.entity.Symptom;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SymptomRepository extends JpaRepository<Symptom, Long> {
    Page<Symptom> findByUserId(Long userId, Pageable pageable);
    List<Symptom> findByUserIdAndOccurredAtBetween(Long userId, LocalDateTime start, LocalDateTime end);
    List<Symptom> findByUserIdAndSeverity(Long userId, Symptom.Severity severity);
    List<Symptom> findByFlaggedByAITrue();
    List<Symptom> findByPregnancyId(Long pregnancyId);
}
