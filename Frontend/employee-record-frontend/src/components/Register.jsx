import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import img from './Img/office.jpg'; 

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('EMPLOYEE');
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!username || !password) {
      alert("Username and password are required");
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/auth/register', {
        username,
        password,
        role
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 200) {
        alert(response.data);
        navigate('/');
      } else {
        alert(response.data);
      }
    } catch (error) {
      const errorMessage = error.response?.data || 
                         error.message || 
                         "Could not connect to server";
      alert(`Registration error: ${errorMessage}`);
    }
  };

  return (
    <div className="row">
      <div className="col-md-6">
        <img 
          src={img} 
          alt="Register" 
          width="600px" 
          height="600px" 
          style={{marginTop: "60px", marginLeft: "30px"}}
        />
      </div>
      <div className="col-md-6">
        <div className="form-group shadow p-3 border border-primary rounded" style={{width: "350px", marginTop: "140px"}}>
          <h2 className="text-center mb-4">Register</h2>
          <div className="form-group">
            <label>Username</label>
            <input 
              type="text" 
              className="form-control" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="form-group mt-3">
            <label>Password</label>
            <input 
              type="password" 
              className="form-control" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="form-group mt-3">
            <label>Role</label>
            <select 
              className="form-control"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="EMPLOYEE">Employee</option>
              <option value="HR">HR</option>
            </select>
          </div>
          <button 
            className="btn btn-primary w-100 mt-3"
            onClick={handleRegister}
          >
            Register
          </button>
          <p className="mt-3 text-center">
            Already have account? 
            <Link to="/" className="btn btn-link">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;