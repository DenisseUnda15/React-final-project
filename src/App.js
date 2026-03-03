
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Movies from './pages/Movies/Movies';

function App() {
  return (
    <Router>
    <div className="App">
    <Routes>
      <Route path='/'element ={<Home /> } />
      <Route path='/:movie' element={<Movies />} />
     </Routes> 
    </div>
    </Router>
  );
}

export default App;
