-- Nestie AI - Sample SQL Data
-- Run after Spring Boot JPA auto-creates tables

-- Users (password = 'password123' BCrypt encoded)
INSERT INTO users (full_name, email, password, phone, role, enabled, created_at, updated_at) VALUES
('Dr. Sarah Johnson', 'sarah.doctor@nestie.ai', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '+1234567890', 'DOCTOR', true, NOW(), NOW()),
('Dr. Michael Chen', 'michael.doctor@nestie.ai', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '+1234567891', 'DOCTOR', true, NOW(), NOW()),
('Emily Williams', 'emily@nestie.ai', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '+1234567892', 'PATIENT', true, NOW(), NOW()),
('Jessica Brown', 'jessica@nestie.ai', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '+1234567893', 'PATIENT', true, NOW(), NOW()),
('Admin User', 'admin@nestie.ai', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '+1234567894', 'ADMIN', true, NOW(), NOW());

-- Pregnancy Profiles
INSERT INTO pregnancy_profiles (user_id, last_menstrual_period, expected_due_date, current_week, current_trimester, blood_type, pre_pregnancy_weight, current_weight, height, medical_conditions, allergies, status, doctor_id, created_at, updated_at) VALUES
(3, '2025-09-01', '2026-06-08', 23, 2, 'O+', 62.0, 68.5, 165.0, 'None', 'Penicillin', 'ACTIVE', 1, NOW(), NOW()),
(4, '2025-10-15', '2026-07-22', 17, 2, 'A+', 55.0, 59.0, 160.0, 'Mild anemia', 'None', 'ACTIVE', 2, NOW(), NOW());

-- Appointments
INSERT INTO appointments (patient_id, doctor_id, appointment_date, reason, notes, status, location, type, created_at) VALUES
(3, 1, '2026-02-15 10:00:00', 'Regular checkup', '23-week checkup', 'SCHEDULED', 'Nestie Clinic Room 3', 'CHECKUP', NOW()),
(3, 1, '2026-02-20 14:00:00', 'Ultrasound scan', 'Anatomy scan', 'SCHEDULED', 'Nestie Clinic Room 5', 'ULTRASOUND', NOW()),
(4, 2, '2026-02-18 09:30:00', 'Blood work follow-up', 'Check anemia levels', 'SCHEDULED', 'Nestie Clinic Lab', 'LAB_WORK', NOW()),
(4, 2, '2026-03-01 11:00:00', 'Monthly checkup', '18-week checkup', 'CONFIRMED', 'Nestie Clinic Room 2', 'CHECKUP', NOW());

-- Symptoms
INSERT INTO symptoms (user_id, pregnancy_id, symptom_name, severity, description, occurred_at, duration_minutes, pregnancy_week, flagged_by_ai, ai_recommendation, created_at) VALUES
(3, 1, 'Morning Nausea', 'MILD', 'Mild nausea after waking up', '2026-02-08 07:30:00', 45, 22, false, NULL, NOW()),
(3, 1, 'Back Pain', 'MODERATE', 'Lower back pain during afternoon', '2026-02-09 14:00:00', 120, 23, false, NULL, NOW()),
(3, 1, 'Headache', 'SEVERE', 'Persistent headache with dizziness', '2026-02-10 10:00:00', 180, 23, true, 'Severe headache with dizziness at week 23 may indicate preeclampsia. Please consult your doctor immediately.', NOW()),
(4, 2, 'Fatigue', 'MODERATE', 'Extreme tiredness throughout the day', '2026-02-09 12:00:00', 480, 17, false, NULL, NOW()),
(4, 2, 'Leg Cramps', 'MILD', 'Night cramps in both legs', '2026-02-10 02:00:00', 30, 17, false, NULL, NOW());

-- Nutrition Plans
INSERT INTO nutrition_plans (user_id, pregnancy_id, meal_name, meal_type, ingredients, calories, protein_grams, carbs_grams, fat_grams, folic_acid_mcg, iron_mg, calcium_mg, scheduled_date, pregnancy_week, ai_generated, notes, created_at, updated_at) VALUES
(3, 1, 'Iron-Rich Breakfast Bowl', 'BREAKFAST', 'Spinach, eggs, whole wheat toast, orange juice', 450, 22.0, 48.0, 18.0, 200.0, 6.5, 150.0, '2026-02-10', 23, true, 'Great for combating 2nd trimester fatigue', NOW(), NOW()),
(3, 1, 'Salmon & Quinoa Lunch', 'LUNCH', 'Grilled salmon, quinoa, steamed broccoli, lemon', 580, 35.0, 52.0, 22.0, 150.0, 3.0, 200.0, '2026-02-10', 23, true, 'Rich in omega-3 for baby brain development', NOW(), NOW()),
(3, 1, 'Calcium Boost Snack', 'SNACK', 'Greek yogurt, almonds, berries, honey', 280, 14.0, 32.0, 12.0, 50.0, 1.0, 350.0, '2026-02-10', 23, true, 'Afternoon calcium boost', NOW(), NOW()),
(4, 2, 'Prenatal Vitamin Smoothie', 'BREAKFAST', 'Banana, spinach, almond milk, chia seeds, prenatal powder', 320, 12.0, 42.0, 10.0, 400.0, 8.0, 300.0, '2026-02-10', 17, true, 'Extra iron for anemia management', NOW(), NOW());

-- Medications
INSERT INTO medications (user_id, pregnancy_id, medication_name, dosage, frequency, reminder_time, start_date, end_date, prescribed_by, instructions, side_effects, active, created_at, updated_at) VALUES
(3, 1, 'Prenatal Multivitamin', '1 tablet', 'ONCE_DAILY', '08:00:00', '2025-09-01', '2026-06-08', 'Dr. Sarah Johnson', 'Take with breakfast', 'Mild nausea', true, NOW(), NOW()),
(3, 1, 'Folic Acid', '400mcg', 'ONCE_DAILY', '08:00:00', '2025-09-01', '2026-06-08', 'Dr. Sarah Johnson', 'Essential for neural tube development', 'None', true, NOW(), NOW()),
(3, 1, 'Iron Supplement', '27mg', 'ONCE_DAILY', '12:00:00', '2025-11-01', '2026-06-08', 'Dr. Sarah Johnson', 'Take with vitamin C', 'Constipation', true, NOW(), NOW()),
(4, 2, 'Prenatal Multivitamin', '1 tablet', 'ONCE_DAILY', '09:00:00', '2025-10-15', '2026-07-22', 'Dr. Michael Chen', 'Take with food', 'None', true, NOW(), NOW()),
(4, 2, 'Iron Supplement', '65mg', 'TWICE_DAILY', '09:00:00', '2025-11-15', '2026-07-22', 'Dr. Michael Chen', 'Higher dose for anemia - take with orange juice', 'Stomach upset', true, NOW(), NOW());

-- Baby Growth Records
INSERT INTO baby_growth (pregnancy_id, week_number, weight_grams, length_cm, head_circumference_cm, abdominal_circumference_cm, femur_length_cm, heart_rate, development_notes, recorded_date, ai_comparison, growth_percentile, created_at) VALUES
(1, 12, 14.0, 5.4, 7.0, 6.0, 0.8, 160.0, 'All organs formed, reflexes developing', '2025-11-24', 'Within normal range', '50th', NOW()),
(1, 16, 100.0, 11.6, 12.0, 10.0, 2.0, 155.0, 'Can hear sounds, bones hardening', '2025-12-22', 'Slightly above average weight', '62nd', NOW()),
(1, 20, 300.0, 16.5, 17.5, 15.0, 3.3, 150.0, 'Anatomy scan - all measurements normal', '2026-01-19', 'All metrics within normal range', '55th', NOW()),
(1, 23, 500.0, 20.0, 20.0, 18.0, 4.0, 148.0, 'Active movement, developing sleep patterns', '2026-02-09', 'Healthy growth trajectory', '58th', NOW()),
(2, 12, 13.0, 5.2, 6.8, 5.8, 0.7, 162.0, 'Normal development', '2026-01-07', 'Within normal range', '45th', NOW()),
(2, 16, 95.0, 11.2, 11.8, 9.8, 1.9, 158.0, 'Good growth, mother managing anemia', '2026-02-04', 'Slightly below average but normal', '42nd', NOW());
