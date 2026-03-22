package com.university.hrms.dto;
import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class EmployeeDto {
    private String type; 
    private String name;
    private String email;
    private String password;
    private String employeeCode;
    
    // Thuộc tính Person & Employee
    private LocalDate dob;
    private String gender;
    private String address;
    private String phone;
    private LocalDate hireDate;
    private Double baseSalary;
    
    // Lecturer specific
    private String department;
    private String title;
    private List<String> courses;
    
    // AdminStaff specific
    private String position;
}