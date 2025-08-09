package com.example.employeerecordsystem.service.impl;

import com.example.employeerecordsystem.dto.EmployeeDto;
import com.example.employeerecordsystem.entity.Employee;
import com.example.employeerecordsystem.repository.EmployeeRepository;
import com.example.employeerecordsystem.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Override
    public Employee addEmployee(EmployeeDto employeeDto) {
        Employee employee = new Employee(
                employeeDto.getName(),
                employeeDto.getEmployeeId(),
                employeeDto.getRole(),
                employeeDto.getDepartment()
        );
        return employeeRepository.save(employee);
    }

    @Override
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    @Override
    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    @Override
    public Employee updateEmployee(Long id, EmployeeDto employeeDto) {
        Employee employee = getEmployeeById(id);

        if (employeeDto.getName() != null) {
            employee.setName(employeeDto.getName());
        }
        if (employeeDto.getEmployeeId() != null) {
            employee.setEmployeeId(employeeDto.getEmployeeId());
        }
        if (employeeDto.getRole() != null) {
            employee.setRole(employeeDto.getRole());
        }
        if (employeeDto.getDepartment() != null) {
            employee.setDepartment(employeeDto.getDepartment());
        }

        return employeeRepository.save(employee);
    }

    @Override
    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
    }
}