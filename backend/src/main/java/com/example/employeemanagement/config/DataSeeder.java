package com.example.employeemanagement.config;

import com.example.employeemanagement.model.Employee;
import com.example.employeemanagement.repository.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDate;

/** Inserts a few sample employees the first time the app runs on an empty database. */
@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seed(EmployeeRepository repo) {
        return args -> {
            if (repo.count() > 0) {
                return;
            }
            repo.save(new Employee("Aarav", "Sharma", "aarav.sharma@example.com", "9876543210",
                    "Engineering", "Software Engineer", 850000.0, LocalDate.of(2023, 4, 10)));
            repo.save(new Employee("Priya", "Verma", "priya.verma@example.com", "9876501234",
                    "Human Resources", "HR Manager", 720000.0, LocalDate.of(2022, 8, 1)));
            repo.save(new Employee("Rohan", "Gupta", "rohan.gupta@example.com", "9812345678",
                    "Finance", "Accountant", 600000.0, LocalDate.of(2024, 1, 15)));
            repo.save(new Employee("Sneha", "Iyer", "sneha.iyer@example.com", "9900112233",
                    "Marketing", "Marketing Lead", 780000.0, LocalDate.of(2021, 11, 22)));
        };
    }
}
