package com.university.hrms.config;

import com.university.hrms.entity.AdminStaff;
import com.university.hrms.entity.Role;
import com.university.hrms.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final EmployeeRepository repository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (repository.count() == 0) {
            AdminStaff admin = new AdminStaff();
            // Thông tin cá nhân (Person)
            admin.setName("System Admin");
            admin.setEmail("admin@hrms.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ROLE_ADMIN);
            admin.setDob(LocalDate.of(1990, 1, 1));
            admin.setGender("Nam");
            admin.setAddress("Hà Nội");
            admin.setPhone("0123456789");

            // Thông tin công việc (Employee & AdminStaff)
            admin.setEmployeeCode("ADMIN-001");
            admin.setHireDate(LocalDate.now());
            admin.setBaseSalary(15000000.0);
            admin.setDepartment("IT Support");
            admin.setPosition("Trưởng phòng IT"); // Đã thay thế jobTitle/overtimeHours bằng position

            repository.save(admin);
            
            System.out.println("=====================================================");
            System.out.println("✅ TÀI KHOẢN ADMIN MẶC ĐỊNH ĐÃ ĐƯỢC TẠO TỰ ĐỘNG:");
            System.out.println("✅ Email đăng nhập: admin@hrms.com");
            System.out.println("✅ Mật khẩu: admin123");
            System.out.println("=====================================================");
        }
    }
}