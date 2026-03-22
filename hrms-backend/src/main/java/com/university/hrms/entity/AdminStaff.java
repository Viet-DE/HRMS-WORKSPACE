package com.university.hrms.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "admin_staff")
@Getter
@Setter
public class AdminStaff extends Employee {
    private String department; // Phòng ban (VD: Phòng Đào tạo)
    private String position; // Vị trí (Kế toán, Hành chính)

    @Override
    public Double calculateSalary() {
        // Lương cứng cố định cho nhân viên hành chính
        return getBaseSalary() != null ? getBaseSalary() : 0.0;
    }

    @Override
    public String toString() {
        return super.toString() + " -> AdminStaff [department=" + department + ", position=" + position + "]";
    }
}