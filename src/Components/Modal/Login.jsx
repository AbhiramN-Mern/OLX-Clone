import React, { useState, useContext } from 'react';
import { AuthContext } from '../../Contexts/AuthContext';
import google_logo from '../../assets/google.png';
import logo from '../../assets/symbol.png'
const Login = ({ setShowLogin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, login, signInWithGoogle } = useContext(AuthContext);


  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = () => {
    const { username, email, password } = formData;

    if (!email || !password) {
      return "Email and password are required";
    }

    if (!validateEmail(email)) {
      return "Please enter a valid email address";
    }

    if (password.length < 6) {
      return "Password must be at least 6 characters";
    }

    if (isSignup) {
      if (!username.trim()) {
        return "Username is required";
      }

      if (username.length < 3) {
        return "Username must be at least 3 characters";
      }
    }

    return null;
  };


  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithGoogle();
      console.log("User logged in:", result.user || result);
      setShowLogin(false);
    } catch (error) {
      console.warn("Google sign-in failed", error);
      setError(error && error.message ? error.message : 'Failed to login with Google');
    }
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setError('');


    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      if (isSignup) {
        const userCredential = await signup(
          formData.email,
          formData.password,
          formData.username
        );

        console.log("User signed up:", userCredential.user);
      } else {
        const userCredential = await login(formData.email, formData.password);
        console.log("User logged in:", userCredential.user);
      }

      setShowLogin(false);
    } catch (err) {
      console.error("Auth error:", err);

      const code = err && err.code ? err.code : '';

      switch (code) {
        case 'auth/invalid-email':
          setError('Please enter a valid email address');
          break;
        case 'auth/user-disabled':
          setError('This account has been disabled');
          break;
        case 'auth/user-not-found':
          setError('No account found with this email');
          break;
        case 'auth/wrong-password':
          setError('Incorrect password');
          break;
        case 'auth/email-already-in-use':
          setError('Email already in use');
          break;
        case 'auth/weak-password':
          setError('Password is too weak (minimum 6 characters)');
          break;
        case 'auth/too-many-requests':
          setError('Too many attempts. Please try again later');
          break;
        default:
          setError(err && err.message ? err.message : 'Authentication failed. Please try again');
      }
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md mx-4">

        <div className="flex justify-between items-center mb-6">
          <img
            src={logo}
            alt="OLX"
            className="w-12 h-12 object-contain"
          />
          <button
            onClick={() => setShowLogin(false)}
            className="text-gray-900 hover:border-black rounded-full w-8 h-8 flex items-center justify-center"
          >
            ✕
          </button>
        </div>

        <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">
          {isSignup ? "Create an account" : "Login to your account"}
        </h2>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleEmailAuth} noValidate className="flex flex-col gap-4">
          {isSignup && (
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleInputChange}
              className="border p-3 rounded"
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleInputChange}
            className="border p-3 rounded"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleInputChange}
            className="border p-3 rounded"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-[#002f34] text-white font-bold py-3 rounded disabled:opacity-70"
          >
            {loading ? "Processing..." : isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <div className="flex items-center gap-2 my-4">
          <div className="h-px bg-gray-300 flex-1" />
          <span className="text-gray-500 text-sm">OR</span>
          <div className="h-px bg-gray-300 flex-1" />
        </div>

        <button
          onClick={handleGoogleLogin}
          className="w-full border py-2.5 rounded flex items-center justify-center gap-2"
        >
          <img src={google_logo} alt="Google" className="w-5 h-5" />
          Continue with Google
        </button>

        <p className="text-center text-sm mt-4">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            onClick={() => {
              setIsSignup(!isSignup);
              setFormData({ username: '', email: '', password: '' });
              setError('');
            }}
            className="font-bold underline"
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>

      </div>
    </div>
  );
};

export default Login;
