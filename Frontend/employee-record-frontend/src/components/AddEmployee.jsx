import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddEmployee() {
    const navigate = useNavigate();
    const [employee, setEmployee] = useState({
        name: '',
        employeeId: '',
        role: '',
        department: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/employees', employee);
            if (response.status === 200 || response.status === 201) {
                alert('Employee added successfully!');
                navigate('/employees');
            }
        } catch (error) {
            alert(`Error adding employee: ${error.response?.data?.message || error.message}`);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-body">
                            <h2 className="card-title text-center mb-4">Add New Employee</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input 
                                        type="text" 
                                        className="form-control" 
                                        name="name" 
                                        value={employee.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Employee ID</label>
                                    <input 
                                        type="text" 
                                        className="form-control" 
                                        name="employeeId" 
                                        value={employee.employeeId}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Role</label>
                                    <input 
                                        type="text" 
                                        className="form-control" 
                                        name="role" 
                                        value={employee.role}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Department</label>
                                    <input 
                                        type="text" 
                                        className="form-control" 
                                        name="department" 
                                        value={employee.department}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary w-100">
                                    Add Employee
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddEmployee;