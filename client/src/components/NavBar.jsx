import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import axios from "axios";
import logo from "../assets/logo.png";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";
import { GiHamburgerMenu } from "react-icons/gi";

const NavBar = ({ showMenuButton = false, onMenuClick, isMenuOpen = false }) => {
  const [showCredits, setShowCredits] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const creditsMenuRef = useRef(null);
  const profileMenuRef = useRef(null);
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const credits = userData?.credits ?? 0;

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        !creditsMenuRef.current?.contains(event.target) &&
        !profileMenuRef.current?.contains(event.target)
      ) {
        setShowCredits(false);
        setShowProfile(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      dispatch(setUserData(null));
      navigate("/auth");
    } catch (error) {
      console.error("Unable to log out:", error);
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5 }}
      className="relative z-50 mt-10 rounded-2xl border border-white/70 bg-linear-to-br from-slate-100 via-gray-100 to-indigo-100/80 py-4 text-slate-900 shadow-[0_12px_36px_rgba(15,23,42,0.12)] backdrop-blur-xl"
    >
      <div className="relative flex h-10 items-center justify-between px-1 sm:px-8">
        <img
          onClick={()=>navigate("/")}
          src={logo}
          alt="Notely"
          className="absolute left-5 h-24 w-auto sm:left-0 cursor-pointer"
        />
        <div className="ml-auto flex items-center gap-3 sm:gap-4">
          {showMenuButton && (
            <button
              type="button"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={onMenuClick}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/70 text-xl text-slate-700 shadow-md transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 lg:hidden"
            >
              <GiHamburgerMenu />
            </button>
          )}
          <div className="relative" ref={creditsMenuRef}>
            <motion.button
              type="button"
              aria-expanded={showCredits}
              aria-label="Show credit balance"
              onClick={() => {
                setShowCredits(!showCredits);
                setShowProfile(false);
              }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.97 }}
              className="flex cursor-pointer items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-slate-900 shadow-md"
            >
              <span aria-hidden="true">💎</span>
              <span>{credits}</span>
              <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-xs font-bold text-white">
                ➕
              </span>
            </motion.button>
            <AnimatePresence>
              {showCredits && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full z-50 mt-6 w-64 origin-top-right rounded-2xl border border-white/70 bg-linear-to-br from-slate-100 via-gray-100 to-indigo-100/95 p-5 text-slate-900 shadow-[0_12px_36px_rgba(15,23,42,0.14)] backdrop-blur-xl"
                >
                  <h4 className="mb-1.5 text-base font-semibold text-gray-900">
                    Buy More Credits
                  </h4>
                  <p className="mb-4 text-sm leading-relaxed text-gray-700">
                    Use credits to generate AI notes, diagrams &amp; PDFs.
                  </p>
                  <p className="mb-4 rounded-xl bg-white/70 px-3 py-2 text-sm font-medium text-gray-900">
                    Available balance: {credits} credits
                  </p>
                  <button
                    type="button"
                    // disabled
                    aria-label="Credit purchases are coming soon"
                    className="mt-0 w-full cursor-pointer rounded-xl border border-white/60 bg-linear-to-br from-white to-gray-100 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:from-gray-50 hover:to-gray-200 active:scale-[0.98]"
                    onClick={() => navigate("/pricing")}
                  >
                    Buy
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCredits(false)}
                    className="mt-2 w-full cursor-pointer rounded-xl border border-white/60 bg-linear-to-br from-white to-gray-100 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:from-gray-50 hover:to-gray-200 active:scale-[0.98]"
                  >
                    Close
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative" ref={profileMenuRef}>
            <motion.button
              type="button"
              aria-expanded={showProfile}
              aria-label="Show profile menu"
              onClick={() => {
                setShowProfile(!showProfile);
                setShowCredits(false);
              }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.97 }}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/70 bg-white/70 text-base font-semibold text-slate-900 shadow-md"
            >
              <span>{userData?.name?.slice(0, 1).toUpperCase() || "A"}</span>
            </motion.button>
            <AnimatePresence>
              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full z-50 mt-3 w-64 origin-top-right overflow-hidden rounded-2xl border border-white/70 bg-linear-to-br from-slate-100 via-gray-100 to-indigo-100/95 py-2 text-slate-900 shadow-[0_12px_36px_rgba(15,23,42,0.14)] backdrop-blur-xl"
                >
                  <div className="px-5 py-3">
                    <p className="truncate font-semibold">
                      {userData?.name || "Your account"}
                    </p>
                    <p className="mt-1 break-all text-sm text-gray-700">
                      {userData?.email || ""}
                    </p>
                  </div>
                  <div className="my-1 h-px bg-gray-400/50" />
                  <MenuItem
                    text="History"
                    black
                    onClick={() => {
                      setShowProfile(false);
                      navigate("/history");
                    }}
                  />
                  <div className="h-px bg-white/10 mx-3"></div>
                  <MenuItem text="Sign out" red onClick={handleLogout} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

function MenuItem({ onClick, text, red = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full px-5 py-3 text-left text-sm font-medium transition-colors rounded-2xl ${
        red
          ? "text-red-700 hover:bg-red-100/70"
          : "text-gray-900 hover:bg-white/50"
      }`}
    >
      {text}
    </button>
  );
}

export default NavBar;
