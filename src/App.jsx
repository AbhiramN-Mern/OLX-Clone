import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Details from './Pages/Details';
import MyAds from './Pages/MyAds'; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details" element={<Details />} />
        <Route path="/my-ads" element={<MyAds />} />
      </Routes>
    </Router>
  );
}

export default App;