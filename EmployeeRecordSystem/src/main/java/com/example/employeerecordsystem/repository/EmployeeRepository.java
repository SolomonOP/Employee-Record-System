    package com.example.employeerecordsystem.repository;

    import com.example.employeerecordsystem.entity.Employee;
    import org.springframework.data.jpa.repository.JpaRepository;
    import org.springframework.stereotype.Repository;

    @Repository
    public interface EmployeeRepository extends JpaRepository<Employee, Long> {
        Employee findByEmployeeId(String employeeId);
    }