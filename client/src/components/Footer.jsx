import React from "react";
import { motion } from "motion/react";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";
const Footer = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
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
  const footerLinkClass =
    "flex min-h-11 w-full max-w-48 items-center justify-start px-0 py-2 text-left text-sm font-medium text-slate-700 transition-colors hover:text-indigo-700 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500";

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative mx-auto mb-6 mt-20 w-full max-w-7xl overflow-hidden rounded-3xl border border-white/70 bg-linear-to-br from-slate-100 via-gray-100 to-indigo-100/80 px-6 py-8 text-slate-900 shadow-[0_16px_48px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:px-10 sm:py-10"
    >
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full" />
      <div className="relative z-10 grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
        <div className="flex min-w-0 flex-col items-start gap-4 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center">
            <img
              src={logo}
              alt="Notely"
              className="h-20 w-auto max-w-full object-contain sm:h-24"
            />
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-600">
            Notely AI helps students generate exam-focused notes, revision
            material, diagrams, and printable PDFs using AI.
          </p>
        </div>
        <div className="min-w-0">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-500 ml-10">
            Quick Links
          </h2>
          <ul className="flex flex-col gap-2">
            <li className="min-w-0">
              <button
                type="button"
                className={footerLinkClass}
                onClick={() => navigate("/notes")}
              >
                Notes
              </button>
            </li>
            <li className="min-w-0">
              <button
                type="button"
                className={footerLinkClass}
                onClick={() => navigate("/history")}
              >
                History
              </button>
            </li>
            <li className="min-w-0">
              <button
                type="button"
                className={footerLinkClass}
                onClick={() => navigate("/pricing")}
              >
                Pricing
              </button>
            </li>
          </ul>
        </div>
        <div className="min-w-0">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-500 ml-2">
            Support &amp; Account
          </h2>
          <ul className="flex flex-col gap-2">
            <li className="min-w-0">
              <button
                type="button"
                className={footerLinkClass}
                onClick={() => navigate("/auth")}
              >
                Sign in
              </button>
            </li>
            <li className="min-w-0">
              <button
                type="button"
                className={`${footerLinkClass} text-red-700 hover:text-red-800 focus-visible:outline-red-500`}
                onClick={handleLogout}
              >
                Sign out
              </button>
            </li>
            <li className="min-w-0">
              <a
                className={footerLinkClass}
                href="mailto:support@notely.com"
              >
                Email support
              </a>
            </li>
          </ul>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
