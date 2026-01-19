import { useState } from 'react';
import './Login.css';
import StorefrontIcon from '@mui/icons-material/Storefront';
import { useNavigate } from 'react-router-dom';
import { auth } from './Firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const signIn = (e) => {
    e.preventDefault();

    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log('Signed in:', userCredential.user);
        navigate('/');
      })
      .catch((error) => alert(error.message));
  };

  const register = (e) => {
    e.preventDefault();

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log('Registered:', userCredential.user);
        navigate('/');
      })
      .catch((error) => alert(error.message));
  };

  return (
    <div className='login'>
      <div className='login__wrapper'>
        <div className='login__logo'>
          <StorefrontIcon className='login__logoImage' fontSize='large' />
          <h2 className='login__logoTitle'>eSHOP</h2>
        </div>

        <div className='login__container'>
          <h1>Sign-in</h1>
          <form>
            <h5>E-mail</h5>
            <input
              type='text'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <h5>Password</h5>
            <input
              type='password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type='submit'
              className='login__signInButton'
              onClick={signIn}
            >
              Sign In
            </button>
          </form>

          <p>
            By signing-in you agree to the eShop Website Conditions of Use &
            Sale.
          </p>

          <button className='login__registerButton' onClick={register}>
            Create your eShop Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
