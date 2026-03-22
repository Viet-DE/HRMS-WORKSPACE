package com.university.hrms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "employees")
@Getter
@Setter
public abstract class Employee extends Person {
    @Column(unique = true)
    private String employeeCode; // Mã nhân viên
    
    private LocalDate hireDate; // Ngày bắt đầu làm việc
    private Double baseSalary; // Lương cơ bản

    // Hàm trừu tượng tính lương theo đề bài
    public abstract Double calculateSalary();

    // Mẹo: Trả về tên Class để React hiển thị loại nhân viên (Fix lỗi N/A)
    @Transient
    public String getType() {
        return this.getClass().getSimpleName().toUpperCase();
    }

    @Override
    public String toString() {
        return super.toString() + ", Employee [code=" + employeeCode + ", hireDate=" + hireDate + ", baseSalary=" + baseSalary + "]";
    }
}