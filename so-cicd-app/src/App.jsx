import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h1>SO-CICD Application</h1>
      <p>Welcome to the CI/CD Demo App</p>
      <p>Environment: {process.env.NODE_ENV || 'development'}</p>
      <p>Version: 1.0.0</p>
    </div>
  );
}

function SystemInfo() {
  return (
    <div>
      <h1>System Information</h1>
      <div style={{ backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '5px' }}>
        <h3>Current Environment:</h3>
        <ul>
          <li>Node Environment: {process.env.NODE_ENV || 'Not set'}</li>
          <li>CI: {process.env.CI ? 'Yes' : 'No'}</li>
          <li>User Agent: {navigator.userAgent}</li>
          <li>Platform: {navigator.platform}</li>
        </ul>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <nav style={{ padding: '10px', backgroundColor: '#eee', marginBottom: '20px' }}>
        <Link to="/" style={{ marginRight: '15px', textDecoration: 'none', color: '#333' }}>Home</Link>
        <Link to="/system" style={{ textDecoration: 'none', color: '#333' }}>System Info</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/system" element={<SystemInfo />} />
      </Routes>
    </Router>
  );
}

export default App;