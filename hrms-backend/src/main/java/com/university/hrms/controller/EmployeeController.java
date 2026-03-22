package com.university.hrms.controller;
import com.university.hrms.dto.EmployeeDto;
import com.university.hrms.entity.Employee;
import com.university.hrms.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class EmployeeController {
    private final EmployeeService service;

    @PostMapping
    public ResponseEntity<Employee> create(@RequestBody EmployeeDto dto) {
        return ResponseEntity.ok(service.createEmployee(dto));
    }

    @GetMapping
    public ResponseEntity<List<Employee>> getAll() {
        return ResponseEntity.ok(service.getAllEmployees());
    }

    @GetMapping("/{id}/pay")
    public ResponseEntity<Double> getMonthlyPay(@PathVariable Long id) {
        return ResponseEntity.ok(service.calculatePay(id));
    }
}