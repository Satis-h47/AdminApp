
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Footer } from "./Footer"
import { Header } from "./Header"
import Logo from '../../src/assets/Images/LogoOfvitt.png'
// import { useSelector, useDispatch } from 'react-redux';
// import { isLogin } from "../redux/actions";
export const WelcomeScreen = () =>{
    
//   document.body.style.backgroundImage = "url('https://cdn.pixabay.com/photo/2024/03/08/13/04/autumn-8620917_1280.jpg')";
//   const isLoggedIn = useSelector((state) => state);
//   const dispatch = useDispatch();

    return <div id='background'>
              {/* <h1>{isLoggedIn ? 'Welcome Back!' : 'Please Log In'}</h1>
      <button onClick={() => dispatch(isLogin())}>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button> */}
        <Header/>

        <div style={{ height: 625, backgroundColor: '#fafffe', overflow: 'hidden', position: 'relative' }}>
    {/* Background Image Layer */}
    <div style={{ height: 600, overflow: 'hidden', position: 'absolute', top: 0, left: 0, width: '100%', zIndex: 1, backgroundColor:'black' }}>
        <img 
            src="https://media.istockphoto.com/id/652889966/photo/closeup-of-business-handshake.jpg?s=612x612&w=0&k=20&c=-5EOVlhTETfE2TKly3UQev2PkYdsX8iBs9LEsCnIVm0=" 
            alt="Business handshake"
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3 }}
        />
    </div>

    {/* Text Layer */}
    <div style={{ position: 'relative', height: 600, alignItems: 'center', zIndex: 2,  marginLeft:'12%',marginTop:'12%'  }}>
        <h1 style={{color:'white'}}>Welcome to VITT</h1>
        <p style={{color:'darkgray'}}>Manage your business in 2 minutes.</p>
    </div>
</div>

        <Footer/>   



         {/* <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color='black'>
        <Toolbar sx={{flexDirection:'row', justifyContent:'space-between', marginX:2}}>
            <img src={Logo} width={50}/>
          <Box>
          <Button color="inherit">Log in</Button>
        <Button variant="outlined" color="inherit" sx={{marginLeft:2}}>Sign Up</Button>
        </Box>
        </Toolbar>
      </AppBar>
    </Box> */}
    </div>
}