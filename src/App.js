import './App.css';
import { BrowserRouter as Router, Route, Link, Routes, useNavigate, useLocation  } from 'react-router-dom';
import { DashboardManual } from './components/Dashboard';
import { SignInManual } from './components/SignIn';
import { SignUpManual } from './components/SignUp';
import SignIn from './sign-in/SignIn';
import SignUp from './sign-up/SignUp';
import Dashboard from './dashboard/Dashboard'
import { useState, useEffect } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';

import { Provider, useSelector } from 'react-redux';
import store from './redux/store';
import { SignOut } from './components/SignOut';
function App() {
  const [isLogin, setIsLogin] = useState(false)

  const LoginUser = () => setIsLogin(true)

  const RouteChange = () => {
    const loginState =  useSelector((state)=> state)
    
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
      if (
        loginState &&
        ["/", "/SignIn", "/SignUp"].includes(location.pathname)
      ) {
        navigate("/");  // or "/" if that's your logged-in landing
      }
      else if( !loginState &&
        ["/Settings"].includes(location.pathname)){
        navigate('/')
      }
    }, [loginState, location.pathname, navigate]);

    // console.log(loginState,"rtyuio")
    return    <Routes>
    {
      loginState ? <>
        <Route path='/' element={<Dashboard />}/>
        <Route path='/Settings' element={<SignOut />}/>
        </>
      :
      <>
        <Route path='/' element={<WelcomeScreen />}/>
        <Route path='/SignUp' element={<SignUp LoginUser={LoginUser}/>}/>
        <Route path='/SignIn' element={<SignIn LoginUser={LoginUser}/>}/>
      </>
    }
</Routes>
  }
  
  return (
    <Provider store={store}>
      <Router>
<RouteChange/>
</Router>
  </Provider>
  );
}

export default App;
