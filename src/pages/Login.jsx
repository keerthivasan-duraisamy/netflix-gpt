import Header from "../components/Header";
import { useState, useRef } from "react";
import { checkValidData } from "../utils/validate";
import { auth } from "../utils/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { IMAGES } from "../utils/constants";
import { useTheme } from "../context/ThemeProvider";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const name = useRef(null);
  const emailRef = useRef();
  const passwordRef = useRef();

  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const message = checkValidData(
      emailRef.current.value,
      passwordRef.current.value,
    );
    setErrorMessage(message);
    if (message) return;

    if (!isSignInForm) {
      createUserWithEmailAndPassword(
        auth,
        emailRef.current.value,
        passwordRef.current.value,
      )
        .then((userCredential) => {
          const user = userCredential.user;
          updateProfile(user, {
            displayName: name.current.value,
            photoURL: IMAGES.USER_AVATAR,
          })
            .then(() => {
              const { uid, displayName, email, photoURL } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                }),
              );
            })
            .catch((error) => {
              setErrorMessage(error.message);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + " -- " + errorMessage);
        });
    } else {
      signInWithEmailAndPassword(
        auth,
        emailRef.current.value,
        passwordRef.current.value,
      )
        .then((userCredential) => {
          const { uid, email, displayName, photoURL } = userCredential.user;
          dispatch(
            addUser({
              uid: uid,
              email: email,
              displayName: displayName,
              photoURL: photoURL,
            }),
          );
          navigate("/");
        })
        .catch((error) => {
          if (error.code) {
            setErrorMessage(error.message);
          }
        });
    }
  };

  return (
    <div>
      <Header />
      <div className="absolute inset-0 opacity-50">
        <img
          src={IMAGES.HERO_BANNERS}
          className="w-full h-full object-cover"
          alt="bg"
        />
      </div>
      <form
        onSubmit={(e) => handleFormSubmit(e)}
        className="login-form absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/75 p-8 rounded-md flex flex-col w-[400px]"
      >
        <h2 className="text-white text-2xl mb-8 font-bold">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h2>
        {!isSignInForm && (
          <input
            type="text"
            ref={name}
            placeholder="Username"
            className="mb-4 p-4 rounded"
          />
        )}

        <input
          type="email"
          placeholder="Email"
          className="mb-4 p-4 rounded"
          ref={emailRef}
        />
        <input
          type="password"
          placeholder="Password"
          className="mb-4 p-4 rounded"
          ref={passwordRef}
        />
        {errorMessage && (
          <p className="text-orange-500 text-sm py-2 animate-pulse font-medium">
            ⚠️ {errorMessage}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 mt-6 bg-red-600 hover:bg-red-700 text-white font-bold rounded transition-all active:scale-95 disabled:bg-gray-600"
        >
          {loading ? "Processing..." : isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <div className="mt-10 text-zinc-400">
          <span>{isSignInForm ? "New to Rucci?" : "Already a user?"} </span>
          <button
            type="button"
            onClick={() => setIsSignInForm(!isSignInForm)}
            className="text-white hover:underline font-medium"
          >
            {isSignInForm ? "Sign up now" : "Sign in"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
