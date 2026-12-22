import React, { useState } from "react";
import NavBar from "../components/NavBar";
import {motion} from "motion/react"
import TopicForm from "../components/TopicForm";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import SideBar from "../components/SideBar";
import FinalResult from "../components/FinalResult";
// import { div } from "motion/react-client";

const Notes = () => {
  const navigate = useNavigate()
  const {userData} = useSelector((state)=>state.user)
  const credits = userData.credits
  const [loading, setloading] = useState(false)
  const [result, setresult] = useState(null)
  const [error, seterror] = useState("")
  console.log("result:", result)
  return (
    <div className="min-h-screen overflow-hidden px-30 text-slate-900">
      <NavBar />
      <motion.div

        className="mb-6"
      >
        <TopicForm loading={loading} setResult={setresult} setLoading={setloading} setError={seterror}/>
      </motion.div>
      {
        loading && <motion.div
          animate={{opacity:[0.4,1,0.4]}}
          transition={{repeat:Infinity, duration:1.2}}
          className="text-center text-black font-medium mb-6"
        >
          Generating exam-focused notes
        </motion.div>
      }
      {
        error && (
          <div className="mb-6 text-center text-red-600 font-medium">
            {error}
          </div>
        )
      }
     { result && <motion.div 
     initial={{opacity:0, y:30}}
     animate = {{opacity:1, y:0}}
     transition={{duration:0.4}}
     className="grid grid-cols-1 items-start gap-6 lg:grid-cols-4">
        <div className="min-w-0 rounded-2xl bg-white p-6 shadow-[0_15px_40px_rgba(0,0,0,0.15)] lg:col-span-1">
          <SideBar result={result.data} />
        </div>
        <div className="min-w-0 rounded-2xl bg-white p-6 shadow-[0_15px_40px_rgba(0,0,0,0.15)] lg:col-span-3">
          <FinalResult result={result.data} topic={result.topic} />
        </div>
      </motion.div>}
    </div>
  );
};

export default Notes;
