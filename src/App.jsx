import './style.scss';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import HomePage from './pages/HomePage/HomePage';
import CartPage from './pages/CartPage/CartPage';
import CategoryPage from './pages/CategoryPage/CategoryPage';
import DetailPage from './pages/DetailPage/DetailPage';
import { useEffect, useState } from 'react';
import { categoryStore } from './store/store';

function App() {
  const getCategories = categoryStore(s => s.getCategories);

  const [name, setName] = useState('');
  const [names, setNames] = useState(() => {
    const saved = localStorage.getItem('names');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  useEffect(() => {
    localStorage.setItem('names', JSON.stringify(names));
  }, [names]);

  const addName = () => {
    if (!name.trim()) return;
    setNames([...names, name]);
    setName('');
  };

  return (
    <BrowserRouter>
      <Header />

      <div>
        <input
          type="text"value={name}
          onChange={e => setName(e.target.value)}
        />

        <button onClick={addName}>Добавить</button>
        <ul>
          {names.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      </div>

      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/cart' element={<CartPage />} />
        <Route path='/category/:category' element={<CategoryPage />} />
        <Route path='/product/:id' element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
