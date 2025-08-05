import { Link } from "react-router-dom"
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { auth, signInWithEmailAndPassword } from "../firebase";
import { useState } from "react";

export const SignInManual = ({LoginUser}) =>{
    const [email, setEmail] = useState('')
    const [password, setPasword] = useState('')    
    const handleSignInWeb = async () => {
        try {
          await signInWithEmailAndPassword(auth, email, password);
          console.log('User signed in');
          LoginUser()
        //   oklogin()
        } catch (e) {
          console.log(e.message);
        }
      };
    const signInWithGoogleWeb = (response) => {
        console.log('Web sign-in response', response);
        const userCredential = response?.credential; // ID Token or Access Token
    
        // Decode the ID token (optional but helps extract user information)
        if (userCredential) {
          const user = JSON.parse(atob(userCredential.split('.')[1])); // Decode the JWT token
          console.log(user)
          LoginUser()
        //   oklogin()
        }
      };
    return <div>
        <p>Login</p>
        email <input type="input" onChange={(text)=> setEmail(text.target.value)}/>
        password <input type="input"  onChange={(text)=> setPasword(text.target.value)}/>
        <input type="button" onClick={handleSignInWeb} title='register'/>
        <GoogleOAuthProvider clientId="644099982193-ig1gkh3g4j1q7m252aetpb5jom24v08a.apps.googleusercontent.com">
          <GoogleLogin
            onSuccess={signInWithGoogleWeb}
            onError={(error) => console.log('Web login error', error)}
          />
        </GoogleOAuthProvider>

        <p>Don’t have an account?</p> <Link to='/'>Sign Up</Link>
    </div>
}