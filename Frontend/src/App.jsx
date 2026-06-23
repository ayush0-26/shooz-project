import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header/Header';
import CartDrawer from './Components/CartDrawer';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Home from './pages/Home';
import Categories from './pages/Categories'; // 👈 Aapka custom tabbed layout file
import Wishlist from './pages/Wishlist';
import Orders from './pages/Orders';
import Footer from './Components/Footer/Footer';

const ProtectedRoute = ({ children }) => {
  return localStorage.getItem('token') ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <>
      {/* Header hamesha top par rahega har page par */}
      <Header />

      
      <CartDrawer />

      
      <Routes>
        
        <Route path="/" element={<Home />} />

        
        <Route path="/shop" element={<Categories />} />

       
        <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />

        
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot" element={<ForgotPassword />} />

       
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;