import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header/Header';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Home from './pages/Home';
import Categories from './pages/Categories'; // 👈 Aapka custom tabbed layout file

function App() {
  return (
    <>
      {/* Header hamesha top par rahega har page par */}
      <Header />

      {/* 🛣️ Routing Grid Area */}
      <Routes>
        {/* 🏠 Main Home Route (Sirf localhost:3000/ par chalega) */}
        <Route path="/" element={<Home />} />

        {/* 🛒 Shop Page Route (Sirf localhost:3000/shop par aapka bina sidebar wala design khulega) */}
        <Route path="/shop" element={<Categories />} />

        {/* 🔐 Auth Routes System */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot" element={<ForgotPassword />} />

        {/* 🔄 Fallback Redirect: Agar koi galt URL likhe toh wapas use home page par bhej do */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;