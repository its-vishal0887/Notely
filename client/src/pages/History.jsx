import axios from "axios";
import React, { useEffect, useState } from "react";
import { serverUrl } from "../App";
import { AnimatePresence, motion } from "motion/react";
import NavBar from "../components/NavBar";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import FinalResult from "../components/FinalResult";

const History = () => {
  const [topics, settopics] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);
  const credits = userData.credits;
  const [selectedNote, setSelectedNote] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const myNotes = async () => {
      try {
        const res = await axios.get(serverUrl + "/api/notes/getnotes", {
          withCredentials: true,
        });
        console.log(res.data);
        settopics(Array.isArray(res.data) ? res.data : []);
      } catch (e) {
        console.log(e);
      }
    };
    myNotes();
  }, []);

  const openNotes = async (noteId) => {
    setLoading(true);
    try {
      const res = await axios.get(serverUrl + `/api/notes/${noteId}`, {
        withCredentials: true,
      });
      setSelectedNote(res.data);
      setLoading(false);
    } catch (e) {
      console.log(e);
      setLoading(false);
    }
  };

  useEffect(() => {
    const largeScreen = window.matchMedia("(min-width: 1024px)");
    const syncSidebar = () => setIsSidebarOpen(largeScreen.matches);

    syncSidebar();
    largeScreen.addEventListener("change", syncSidebar);

    return () => largeScreen.removeEventListener("change", syncSidebar);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden text-slate-900 px-30 relative">
      <NavBar
        showMenuButton
        isMenuOpen={isSidebarOpen}
        onMenuClick={() => setIsSidebarOpen((open) => !open)}
      />
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-4">
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="fixed lg:static top-0 left-0 z-50 lg:z-auto w-72 lg:w-auto h-full lg:h-[75vh] lg:col-span-1 bg-linear-to-br from-slate-100 via-gray-100 to-indigo-100/80 backdrop-blur-xl shadow-[0_12px_36px_rgba(15,23,42,0.12)] rounded-2xl border-white p-5 overflow-y-auto  scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden text-black mb-4"
              >
                ⬅️ back
              </button>
              <div className="mb-4 space-y-1 no-scrollbar">
                <button
                  onClick={() => navigate("/notes")}
                  className="w-full text-start px-3 py-2 rounded-lg text-sm text-black bg-white/10 hover:bg-white/20 transition-all duration-300 ease-in-out hover:scale-90 "
                >
                  ➕ New Notes
                </button>
                <hr className="border-white/10 mb-4" />
                {/* <h2 className="mb-4 text-sm font-bold text-black bg-clip-text ">
                  📚 Your Notes
                </h2> */}
                {topics.length === 0 && (
                  <p className="text-sm text-gray-600">No notes created yet</p>
                )}
                <ul className="space-y-3">
                  {topics.map((t, i) => (
                    <li
                      key={i}
                      onClick={() => openNotes(t._id)}
                      className="cursor-pointer rounded-xl p-3 bg-gray-600/5 border border-gray-600/10 hover:bg-white/10 "
                    >
                      <p>{t.topic.toUpperCase()}</p>
                      <div className="flex flex-wrap gap-2 mt-2 text-xs">
                        {t.classLevel && (
                          <span className="px-2 py-0.5 rounded-full bg-purple-600 text-white text-center">
                            Class Level : {t.classLevel}
                          </span>
                        )}
                        {t.examType && (
                          <span className="px-2 py-0.5 rounded-full text-center bg-purple-600 text-white">
                            {t.examType.toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div className="flex gap-3 mt-2 text-xs text-gray-600">
                        {t.revisionMode && <span>⚡ Revision</span>}
                        {t.includeDiagram && <span>📊 Diagram</span>}
                        {t.includeChart && <span>📈 Chart</span>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <motion.div
          className={`${isSidebarOpen ? "lg:col-span-3" : "lg:col-span-4"} rounded-2xl border-white/70 bg-linear-to-br from-slate-100 via-gray-100 to-indigo-100/80 shadow-[0_15px_40px_rgba(0,0,0,0.15)] p-6 min-h-[80vh]`}
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {loading && (
            <p className="text-center text-gray-500">Loading notes...</p>
          )}
          {!loading && !selectedNote && (
            <div className="h-full flex items-center justify-center text-gray-400">
              Select a topic from the Sidebar
            </div>
          )}
          {!loading && selectedNote && (
            <FinalResult
              result={selectedNote.content}
              topic={selectedNote.topic}
            />
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default History;
