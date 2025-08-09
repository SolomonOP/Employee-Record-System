import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const username = sessionStorage.getItem('username');

  const handleLogout = () => {
    sessionStorage.removeItem('role');
    sessionStorage.removeItem('username');
    navigate('/');
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h1 className="card-title text-center mb-4">Welcome, {username}</h1>
              <p className="text-center">You are logged in as an employee</p>
              
              <button 
                onClick={() => navigate('/employees')} 
                className="btn btn-primary w-100 mb-3"
              >
                View Employees
              </button>
              
              <button 
                onClick={handleLogout} 
                className="btn btn-danger w-100"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;