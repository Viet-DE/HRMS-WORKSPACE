package com.university.hrms.service;

import com.university.hrms.dto.EmployeeDto;
import com.university.hrms.entity.*;
import com.university.hrms.exception.ResourceNotFoundException;
import com.university.hrms.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeService {
    private final EmployeeRepository repository;
    private final PasswordEncoder passwordEncoder;

    public Employee createEmployee(EmployeeDto dto) {
        Employee employee;
        if ("LECTURER".equalsIgnoreCase(dto.getType())) {
            Lecturer lec = new Lecturer();
            lec.setDepartment(dto.getDepartment());
            lec.setTitle(dto.getTitle());
            lec.setCourses(dto.getCourses());
            employee = lec;
        } else {
            AdminStaff staff = new AdminStaff();
            staff.setDepartment(dto.getDepartment());
            staff.setPosition(dto.getPosition());
            employee = staff;
        }
        
        // Dữ liệu Person
        employee.setName(dto.getName());
        employee.setEmail(dto.getEmail());
        employee.setPassword(passwordEncoder.encode(dto.getPassword()));
        employee.setRole(Role.ROLE_EMPLOYEE);
        employee.setDob(dto.getDob());
        employee.setGender(dto.getGender());
        employee.setAddress(dto.getAddress());
        employee.setPhone(dto.getPhone());
        
        // Dữ liệu Employee
        employee.setEmployeeCode(dto.getEmployeeCode());
        employee.setHireDate(dto.getHireDate());
        employee.setBaseSalary(dto.getBaseSalary());
        
        return repository.save(employee);
    }

    public List<Employee> getAllEmployees() {
        return repository.findAll();
    }

    public Double calculatePay(Long id) {
        Employee emp = repository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
        // Đã sửa thành calculateSalary() chuẩn theo đề bài Phenikaa
        return emp.calculateSalary(); 
    }
}