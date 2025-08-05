import { Link } from "react-router-dom"
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { auth, createUserWithEmailAndPassword } from "../firebase";
import { useState } from "react";

export const SignUpManual = ({LoginUser}) =>{
    const [email, setEmail] = useState('')
    const [password, setPasword] = useState('')
    const handleSignUpWeb = async () => {
        // console.log(email,password)
        try {
          await createUserWithEmailAndPassword(auth, email, password);
        //   console.log('User signed up');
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
        }
      };

    return <div>
        <p>register</p>
        email <input type="input" onChange={(text)=> setEmail(text.target.value)}/>
        password <input type="input"  onChange={(text)=> setPasword(text.target.value)}/>
        <input type="button" onClick={handleSignUpWeb} title='register'/>

        <GoogleOAuthProvider clientId="644099982193-ig1gkh3g4j1q7m252aetpb5jom24v08a.apps.googleusercontent.com">
          <GoogleLogin
            onSuccess={signInWithGoogleWeb}
            onError={(error) => console.log('Web login error', error)}
          />
        </GoogleOAuthProvider>
        <p>Already have an account?</p>
        <Link to='/SignIn'>Login</Link>
    </div>
}