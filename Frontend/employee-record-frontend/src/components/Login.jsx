import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import img from './Img/office.jpg'; 

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        username,
        password
      });
      
      if (response.data === "HR") {
        sessionStorage.setItem('role', 'HR');
        sessionStorage.setItem('username', username);
        navigate('/employees');
      } else if (response.data === "EMPLOYEE") {
        sessionStorage.setItem('role', 'EMPLOYEE');
        sessionStorage.setItem('username', username);
        navigate('/home');
      } else {
        alert('Login failed');
      }
    } catch (error) {
      alert('Error logging in');
    }
  };

  return (
    <div className="row">
      <div className="col-md-6">
        <img 
          src={img} 
          alt="Login" 
          width="600px" 
          height="600px" 
          style={{marginTop: "60px", marginLeft: "30px"}}
        />
      </div>
      <div className="col-md-6">
        <div className="form-group shadow p-3 border border-primary rounded" style={{width: "350px", marginTop: "140px"}}>
          <h2 className="text-center mb-4">Login</h2>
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
          <button 
            className="btn btn-primary w-100 mt-3"
            onClick={handleLogin}
          >
            Login
          </button>
          <p className="mt-3 text-center">
            Don't have account? 
            <Link to="/register" className="btn btn-link">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;