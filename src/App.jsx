import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import BackgroundPattern from './components/BackgroundPattern';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import ComparePage from './pages/ComparePage';
import FavoritesPage from './pages/FavoritesPage';
import CartPage from './pages/CartPage';
import ManagePage from './pages/ManagePage';
import './App.css';

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <div className="app-shell">
          <BackgroundPattern />
          <div className="app-layer">
            <Navbar />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/product/:id" element={<ProductPage />} />
                <Route path="/compare" element={<ComparePage />} />
                <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/manage" element={<ManagePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <ToastContainer />
          </div>
        </div>
      </HashRouter>
    </StoreProvider>
  );
}
