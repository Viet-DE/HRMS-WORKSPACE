package com.university.hrms.config;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import java.util.HashMap;
import java.util.Map;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, String>> handleDuplicateKeyException(DataIntegrityViolationException ex) {
        Map<String, String> response = new HashMap<>();
        
        // Kiểm tra null an toàn trước khi lấy tin nhắn lỗi
        String errorMessage = ex.getMostSpecificCause() != null ? ex.getMostSpecificCause().getMessage() : ex.getMessage();
        
        if (errorMessage != null && errorMessage.contains("cannot be null")) {
            response.put("message", "Bạn không được để trống các trường dữ liệu bắt buộc!");
        } else if (errorMessage != null && errorMessage.contains("Duplicate entry")) {
            response.put("message", "Email hoặc Mã nhân viên này đã có người sử dụng trong hệ thống!");
        } else {
            response.put("message", "Dữ liệu không hợp lệ. Vui lòng kiểm tra lại!");
        }
        
        return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, String>> handleGeneralException(Exception ex) {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Lỗi Server: " + ex.getMessage());
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
    }
}