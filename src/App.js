import logo from './logo.svg';
import './App.css';
import TodoCard from './components/TodoCard';
import Countercard from './components/Countercard';
import Router from './components/Router';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Router />
        <Routes>
          <Route path="/path1" element={<TodoCard />} />
          <Route path="/path2" element={<Countercard />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
