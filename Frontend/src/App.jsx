import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path ='/register' element={<Register />} />
        <Route path ='/forgot' element={<ForgotPassword />}/>
      </Routes>
    </>
  );
}

export default App;