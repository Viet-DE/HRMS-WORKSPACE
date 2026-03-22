package com.university.hrms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "lecturers")
@Getter
@Setter
public class Lecturer extends Employee {
    private String department; // Khoa (VD: CNTT)
    private String title; // Chức danh (Giảng viên, PGS, GS)
    
    // Mapping danh sách môn học thành 1 bảng phụ trong DB
    @ElementCollection
    @CollectionTable(name = "lecturer_courses", joinColumns = @JoinColumn(name = "lecturer_id"))
    @Column(name = "course_name")
    private List<String> courses; 

    @Override
    public Double calculateSalary() {
        double base = getBaseSalary() != null ? getBaseSalary() : 0.0;
        // Logic tính lương: Lương cơ bản + (Số môn dạy * 2.000.000)
        int courseCount = (courses != null) ? courses.size() : 0;
        return base + (courseCount * 2000000.0); 
    }

    @Override
    public String toString() {
        return super.toString() + " -> Lecturer [department=" + department + ", title=" + title + ", courses=" + courses + "]";
    }
}