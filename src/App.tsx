import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import DanhSachSanPham from './pages/DanhSachSanPham';
import ChiTietSanPham from './pages/ChiTietSanPham';
import BieuMauSanPham from './pages/BieuMauSanPham';
import './App.css';

function App() {
  return (
    <ProductProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<DanhSachSanPham />} />
            <Route path="/products/:id" element={<ChiTietSanPham />} />
            <Route path="/add" element={<BieuMauSanPham />} />
            <Route path="/edit/:id" element={<BieuMauSanPham />} />
          </Routes>
        </div>
      </Router>
    </ProductProvider>
  );
}

export default App; 
