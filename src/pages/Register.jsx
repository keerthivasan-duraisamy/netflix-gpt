import Header from "../components/Header";
// import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import { checkValidData } from "../utils/validate";
import { auth } from "../utils/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { IMAGES } from "../utils/constants";

const Register = () => {
  const dispatch = useDispatch();
  const userName = useRef(null);
  const emailRef = useRef();
  const passwordRef = useRef();
  const { USER_AVATAR } = IMAGES;

  const [errorMessage, setErrorMessage] = useState(null);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const message = checkValidData(
      emailRef.current.value,
      passwordRef.current.value,
    );

    setErrorMessage(message);

    if (message) return;

    createUserWithEmailAndPassword(
      auth,
      emailRef.current.value,
      passwordRef.current.value,
    )
      .then((userCredential) => {
        const user = userCredential.user;
        updateProfile(user, {
          displayName: userName.current.value,
          photoURL: USER_AVATAR,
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
  };

  return (
    <div>
      <Header />
      <div className="banner-image h-[100vh] w-full absolute top-0 left-0 -z-10">
        <img
          src="https://cdn.mos.cms.futurecdn.net/rDJegQJaCyGaYysj2g5XWY.jpg"
          alt="bg"
          className="w-full h-full object-cover"
        />
      </div>
      <form
        onSubmit={(e) => handleFormSubmit(e)}
        className="login-form absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/75 p-8 rounded-md flex flex-col w-[400px]"
      >
        <h2 className="text-white text-2xl mb-8 font-bold">Create Account</h2>
        <input
          type="text"
          ref={userName}
          placeholder="Username"
          className="mb-4 p-4 rounded"
        />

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
        {/* <p className="text-red-600">{errorMessage}</p> */}
        <button type="submit" className="bg-red-600 text-white p-4 rounded">
          Create Account
        </button>
        {/* <div className="text-white mt-4">
          <p>
            {isSignInForm ? "New to Netflix? " : "Already have an account? "}
            <span
              className="text-red-600 cursor-pointer"
              onClick={toggleSignInForm}
            >
              {isSignInForm ? "Sign up now" : "Sign in"}
            </span>
          </p>
        </div> */}
      </form>
    </div>
  );
};

export default Register;
