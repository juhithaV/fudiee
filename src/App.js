import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AuthProvider from './context/AuthProvider';
import PrivateRoute from './context/PrivateRoute';
import Home from './components/Dashboard/Home';
import Login from './components/Auth/Login';
import Search from './components/Search';
import SignUp from './components/Auth/SignUp';
import Restaurant from './components/Restaurant/Restaurant';
import { Cart } from './components/Cart/Cart';

function App() {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/search" element={<Search />}></Route>
            <Route path="/signup" element={<SignUp />}></Route>
            <Route path="/rest/:id" element={<Restaurant />}></Route>

            {/* <Route path="/home" element={<Home />} /> */}
            <Route element={<PrivateRoute />}>
              {/* <Route path="/orders" element={<Orders />} /> */}
              {/* <Route path="/profile" element={<Profile />} /> */}
              {/* <Route path="/checkout" element={<Checkout />} /> */}
              <Route path="/cart" element={<Cart />} />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
