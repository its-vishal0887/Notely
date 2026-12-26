import React, { useState } from "react";
import { motion } from "motion/react";
import logo from "../assets/logo.png";
import { FcGoogle } from "react-icons/fc";
import { auth , provider} from "../utils/firebase";
import { signInWithPopup } from "firebase/auth";
import axios from "axios";
import { serverUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

const Auth = () => {
  const dispatch = useDispatch()
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [authError, setAuthError] = useState("");

  const handleGoogleAuth = async ()=>{
    if (isSigningIn) return;

    setIsSigningIn(true);
    setAuthError("");
    try{
      const response = await signInWithPopup(auth, provider)
      const User = response.user
      const name = User.displayName
      const email = User.email;
      if (!name || !email) {
        throw new Error("Google did not provide a name and email address.");
      }

      const result = await axios.post(serverUrl + '/api/auth/google', {name, email},{
        withCredentials:true
      })
      dispatch(setUserData(result.data))
    }
    catch(e){
      console.log(e);
      const messages = {
        "auth/popup-blocked": "Allow pop-ups for this site, then try signing in again.",
        "auth/popup-closed-by-user": "The Google sign-in window was closed before sign-in completed.",
        "auth/unauthorized-domain": "This site is not authorized for Google sign-in. Add its hostname in Firebase Authentication settings.",
        "auth/operation-not-allowed": "Google sign-in is disabled. Enable the Google provider in Firebase Authentication settings.",
        "auth/invalid-api-key": "Firebase rejected the API key. Check the client Firebase configuration.",
        "auth/network-request-failed": "Could not reach Firebase. Check your internet connection and try again.",
        "ERR_NETWORK": `Could not reach the server (${serverUrl}). Make sure the backend is running and CORS allows this origin.`,
      };
      setAuthError(messages[e.code] || e.response?.data?.message || e.message || "Google sign-in failed. Please try again.");
    } finally {
      setIsSigningIn(false);
    }
  }
  return (
    <div className="min-h-screen overflow-hidden text-slate-900 px-30">
      <motion.header
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        className="bg-linear-to-br from-slate-100 via-gray-100 to-indigo-100/80 backdrop-blur-xl border border-white/70 rounded-2xl mt-10 py-4 shadow-[0_12px_36px_rgba(15,23,42,0.12)]"
      >
        <h1 className="relative flex h-10 items-center  ">
          <img src={logo} alt="Notely" className="absolute h-24 w-auto" />
        </h1>
      </motion.header>
      <main className="max-w-7xl mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* left content */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-7xl lg:text-6xl font-extrabold leading-tight bg-linear-to-br from-black/90 via-gray-600 to-black/90 bg-clip-text text-transparent ">
            Smarter Notes. <br />
            Brighter Futures.
          </h1>
          <motion.button onClick={handleGoogleAuth}
            disabled={isSigningIn}
            whileHover={{
              y: -10,
              rotateX: 8,
              rotateY: -8,
              scale: 1.07,
            }}
            whileTap={{
              scale: 0.97,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="px-10 flex items-center gap-3 bg-linear-to-br from-slate-100 via-gray-100 to-indigo-100/80 backdrop-blur-xl border border-white/70 rounded-2xl mt-10 py-4 shadow-[0_12px_36px_rgba(15,23,42,0.12)] text-xl text-slate-900 disabled:cursor-wait disabled:opacity-70"
          >
            <FcGoogle />
            {isSigningIn ? "Signing in..." : "Continue with Google"}
          </motion.button>
          {authError && (
            <p role="alert" className="mt-4 max-w-xl rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {authError}
            </p>
          )}
          <p className="mt-6 max-w-xl text-lg bg-linear-to-br from-gray-900 via-gray-800 to-gray-700 bg-clip-text text-transparent">
            You get <span className="font-semibold"> 100 Free credits</span> to
            create exam notes, project notes, charts, graphs and download clean
            PDFs - instantly using AI.
          </p>
          <p className="mt-4 text-sm text-gray-700">
            Start with 50 free credits + Upgrade anytime for more credits +
            Instant access
          </p>
        </motion.div>
        {/* right content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <Feature
            icon="🎁"
            title="50 Free Credits"
            des="Start with 50 credits to generate notes without paying." 
            className="sm:col-span-2"
          />
          <Feature
            icon="📝"
            title="Exam Notes"
            des="High-yield, revision-ready exam-oriented notes."
          />
          <Feature
            icon="📂"
            title="Project Notes"
            des="Well-structured documentation for assignments & projects."
          />
          <Feature
            icon="📊"
            title="Charts & Graphs"
            des="Auto-generated diagrams, charts and flow graphs."
          />
          <Feature
            icon="⬇️"
            title="Free PDF Download"
            des="Download clean,printable PDF's instantly "
          />
        </div>
      </main>
    </div>
  );
};

function Feature({ icon, title, des, className = "" }) {
  return (
    <motion.div
      whileHover={{
        y: -12,
        rotateX: 8,
        rotateY: -8,
        scale: 1.07,
      }}
      // whileTap={{
      //   scale: 0.97,
      // }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className={`relative rounded-2xl p-6 bg-linear-to-br from-slate-100 via-gray-100 to-indigo-100/80 backdrop-blur-xl border border-white/70 shadow-[0_12px_36px_rgba(15,23,42,0.12)] text-slate-900 ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="relateive z-10" style={{ transform: "translateZ(30px)" }}>
        <div className="text-4xl mb-3">{icon}</div>

        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-700 text-l leading-relaxed">{des}</p>
      </div>
    </motion.div>
  );
}

export default Auth;
