import ReduxPage from './pages/ReduxPage';
import ClassPage from './pages/ClassPage';
import FunctionalPage from './pages/FunctionalPage';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';


function App() {
  return (
    <Router>
      <div style={{ padding: '20px' }}>
        <nav style={{ marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
          {/* Це наше меню навігації */}
          <Link to="/functional" style={{ marginRight: '15px' }}>Функціональний підхід</Link>
          <Link to="/class">Класовий підхід</Link>
          <Link to="/redux" style={{ marginLeft: '15px', color: 'blue' }}>Redux (Lab 2)</Link>
        </nav>

        {/* Тут React вирішує, що показувати в залежності від адреси */}
        <Routes>
          <Route path="/functional" element={<FunctionalPage />} />
          <Route path="/class" element={<ClassPage />} />
          <Route path="/" element={<h3>Обери варіант виконання в меню зверху</h3>} />
          <Route path="/redux" element={<ReduxPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;