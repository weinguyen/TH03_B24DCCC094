import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Weather from './components/Weather';
import UserList from './components/UserList';
import NewsFeed from './components/NewsFeed';

function App() {
  return (
    <Router>
      <div>
        <nav style={{ padding: '20px', backgroundColor: '#f0f0f0', marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '20px', textDecoration: 'none', color: '#333' }}>
            Thời tiết
          </Link>
          <Link to="/users" style={{ marginRight: '20px', textDecoration: 'none', color: '#333' }}>
            Danh sách sinh viên
          </Link>
          <Link to="/news" style={{ textDecoration: 'none', color: '#333' }}>
            Tin tức
          </Link>
        </nav>
        <Routes>
          <Route path="/" element={<Weather />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/news" element={<NewsFeed />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App; 
