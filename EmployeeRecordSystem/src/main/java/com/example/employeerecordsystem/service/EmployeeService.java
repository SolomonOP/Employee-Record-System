package com.example.employeerecordsystem.service;

import com.example.employeerecordsystem.dto.EmployeeDto;
import com.example.employeerecordsystem.entity.Employee;
import java.util.List;

public interface EmployeeService {
    Employee addEmployee(EmployeeDto employeeDto);
    List<Employee> getAllEmployees();
    Employee getEmployeeById(Long id);
    Employee updateEmployee(Long id, EmployeeDto employeeDto);
    void deleteEmployee(Long id);
}