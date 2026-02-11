package com.nestie.service;

import com.nestie.dto.AppointmentDTO;
import com.nestie.dto.PageResponse;
import com.nestie.entity.Appointment;
import com.nestie.entity.Appointment.AppointmentStatus;
import com.nestie.entity.User;
import com.nestie.exception.ResourceNotFoundException;
import com.nestie.repository.AppointmentRepository;
import com.nestie.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;

    public AppointmentDTO.Response create(Long patientId, AppointmentDTO.Request request) {
        User patient = userRepository.findById(patientId)
            .orElseThrow(() -> new ResourceNotFoundException("Patient", "id", patientId));
        User doctor = userRepository.findById(request.getDoctorId())
            .orElseThrow(() -> new ResourceNotFoundException("Doctor", "id", request.getDoctorId()));

        Appointment appointment = Appointment.builder()
            .patient(patient)
            .doctor(doctor)
            .appointmentDate(request.getAppointmentDate())
            .reason(request.getReason())
            .notes(request.getNotes())
            .location(request.getLocation())
            .type(request.getType())
            .status(AppointmentStatus.SCHEDULED)
            .build();

        return mapToResponse(appointmentRepository.save(appointment));
    }

    public PageResponse<AppointmentDTO.Response> getByPatientId(Long patientId, int page, int size) {
        Page<Appointment> appointments = appointmentRepository.findByPatientId(patientId,
            PageRequest.of(page, size, Sort.by("appointmentDate").descending()));
        return buildPageResponse(appointments);
    }

    public PageResponse<AppointmentDTO.Response> getByDoctorId(Long doctorId, int page, int size) {
        Page<Appointment> appointments = appointmentRepository.findByDoctorId(doctorId,
            PageRequest.of(page, size, Sort.by("appointmentDate").descending()));
        return buildPageResponse(appointments);
    }

    public AppointmentDTO.Response getById(Long id) {
        Appointment a = appointmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Appointment", "id", id));
        return mapToResponse(a);
    }

    public AppointmentDTO.Response updateStatus(Long id, AppointmentStatus status) {
        Appointment a = appointmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Appointment", "id", id));
        a.setStatus(status);
        return mapToResponse(appointmentRepository.save(a));
    }

    public void delete(Long id) {
        if (!appointmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Appointment", "id", id);
        }
        appointmentRepository.deleteById(id);
    }

    private AppointmentDTO.Response mapToResponse(Appointment a) {
        return AppointmentDTO.Response.builder()
            .id(a.getId())
            .patientId(a.getPatient().getId())
            .patientName(a.getPatient().getFullName())
            .doctorId(a.getDoctor().getId())
            .doctorName(a.getDoctor().getFullName())
            .appointmentDate(a.getAppointmentDate())
            .reason(a.getReason())
            .notes(a.getNotes())
            .status(a.getStatus())
            .location(a.getLocation())
            .type(a.getType())
            .createdAt(a.getCreatedAt())
            .build();
    }

    private PageResponse<AppointmentDTO.Response> buildPageResponse(Page<Appointment> page) {
        return PageResponse.<AppointmentDTO.Response>builder()
            .content(page.getContent().stream().map(this::mapToResponse).toList())
            .page(page.getNumber())
            .size(page.getSize())
            .totalElements(page.getTotalElements())
            .totalPages(page.getTotalPages())
            .last(page.isLast())
            .build();
    }
}
