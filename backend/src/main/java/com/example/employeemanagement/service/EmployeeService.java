package com.example.employeemanagement.service;

import com.example.employeemanagement.exception.DuplicateEmailException;
import com.example.employeemanagement.exception.ResourceNotFoundException;
import com.example.employeemanagement.model.Employee;
import com.example.employeemanagement.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<Employee> getAll(String query) {
        if (query == null || query.isBlank()) {
            return repository.findAll();
        }
        return repository.search(query.trim());
    }

    @Transactional(readOnly = true)
    public Employee getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id " + id));
    }

    public Employee create(Employee employee) {
        if (repository.existsByEmail(employee.getEmail())) {
            throw new DuplicateEmailException(employee.getEmail());
        }
        employee.setId(null);
        return repository.save(employee);
    }

    public Employee update(Long id, Employee details) {
        Employee existing = getById(id);
        if (repository.existsByEmailAndIdNot(details.getEmail(), id)) {
            throw new DuplicateEmailException(details.getEmail());
        }
        existing.setFirstName(details.getFirstName());
        existing.setLastName(details.getLastName());
        existing.setEmail(details.getEmail());
        existing.setPhone(details.getPhone());
        existing.setDepartment(details.getDepartment());
        existing.setJobTitle(details.getJobTitle());
        existing.setSalary(details.getSalary());
        existing.setJoiningDate(details.getJoiningDate());
        return repository.save(existing);
    }

    public void delete(Long id) {
        Employee existing = getById(id);
        repository.delete(existing);
    }
}
