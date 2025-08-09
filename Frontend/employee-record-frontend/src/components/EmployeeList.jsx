import React, { useState, useEffect } from 'react';
import { Table, Button } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import EditEmployeeModal from './EditEmployeeModal';

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    
    const navigate = useNavigate();
    const role = sessionStorage.getItem('role');
    const username = sessionStorage.getItem('username');

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            setIsLoading(true);
            const response = await axios.get('http://localhost:8080/api/employees');
            setEmployees(response.data);
            setError(null);
        } catch (error) {
            console.error('Error fetching employees:', error);
            setError('Failed to load employees. Please try again later.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddEmployee = () => {
        navigate('/add-employee');
    };

    const handleEdit = (id) => {
        setSelectedEmployeeId(id);
        setShowEditModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            try {
                await axios.delete(`http://localhost:8080/api/employees/${id}`);
                fetchEmployees();
                alert('Employee deleted successfully');
            } catch (error) {
                console.error('Error deleting employee:', error);
                alert('Failed to delete employee');
            }
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem('role');
        sessionStorage.removeItem('username');
        navigate('/');
    };

    if (isLoading) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Loading employees...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mt-5">
                <div className="alert alert-danger">
                    {error}
                    <Button 
                        variant="primary" 
                        onClick={fetchEmployees}
                        className="ms-3"
                    >
                        Retry
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="mb-0">Employee List</h1>
                <div className="d-flex align-items-center">
                    {role === 'HR' && (
                        <Button 
                            variant="success" 
                            onClick={handleAddEmployee}
                            className="me-3"
                        >
                            <i className="bi bi-plus-circle"></i> Add Employee
                        </Button>
                    )}
                    <span className="me-3">Welcome, {username} ({role})</span>
                    <Button 
                        variant="outline-danger" 
                        onClick={handleLogout}
                    >
                        <i className="bi bi-box-arrow-right"></i> Logout
                    </Button>
                </div>
            </div>
            
            <Table striped bordered hover responsive>
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Employee ID</th>
                        <th>Role</th>
                        <th>Department</th>
                        {role === 'HR' && <th>Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {employees.map(employee => (
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.employeeId}</td>
                            <td>{employee.role}</td>
                            <td>{employee.department}</td>
                            {role === 'HR' && (
                                <td>
                                    <Button 
                                        variant="outline-primary" 
                                        onClick={() => handleEdit(employee.id)}
                                        className="me-2"
                                        size="sm"
                                    >
                                        <i className="bi bi-pencil"></i> Edit
                                    </Button>
                                    <Button 
                                        variant="outline-danger" 
                                        onClick={() => handleDelete(employee.id)}
                                        size="sm"
                                    >
                                        <i className="bi bi-trash"></i> Delete
                                    </Button>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </Table>
            
            {employees.length === 0 && (
                <div className="alert alert-info text-center">
                    No employees found. {role === 'HR' && 'Click "Add Employee" to create one.'}
                </div>
            )}

            {role === 'HR' && (
                <EditEmployeeModal
                    employeeId={selectedEmployeeId}
                    show={showEditModal}
                    handleClose={() => setShowEditModal(false)}
                    refreshList={fetchEmployees}
                />
            )}
        </div>
    );
}

export default EmployeeList;