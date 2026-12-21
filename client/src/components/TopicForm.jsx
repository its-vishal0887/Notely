import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react'
import { generateNotes } from '../services/api';
import { useDispatch } from 'react-redux';
import { updateCredits } from '../redux/userSlice';

const TopicForm = ({setResult, setLoading, loading, setError}) => {
  const [topic, setTopic] = useState("");
  const [classLevel, setclassLevel] = useState("");
  const [examType, setexamType] = useState("")
  const [revisionMode, setRevisionMode] = useState(false)
  const [includeDiagram, setincludeDiagram] = useState(false)
  const [includeChart, setincludeChart] = useState(false)
  const [progress, setprogress] = useState(0);
  const [progressText, setprogressText] = useState("")
  const dispatch = useDispatch()

  const handleSubmit = async() =>{
    if(!topic.trim()){
      setError("Please enter the topic")
      return;
    }
    setError("")
    setLoading(true)
    setResult(null)
    try{
      const res = await generateNotes({topic, classLevel, examType, revisionMode, includeDiagram, includeChart})
      setResult(res);
      setclassLevel("")
      setTopic("")
      setexamType("")
      setincludeChart(false)
      setRevisionMode(false)
      setincludeDiagram(false)
      if(typeof res.creditLeft == "number"){
        dispatch(updateCredits(res.creditLeft))
      }
    }catch(e){
      console.log(e)
      setError(e.response?.data?.message || "Failed to fetch notes from server");
    } finally {
      setLoading(false);
    }
  }

  useEffect(()=>{
    if(!loading){
      setprogress(0);
      setprogressText("");
      return;
    }
    let value = 0;
    const interval = setInterval(()=>{
      value += Math.random()*8
      if(value >= 95){
        value = 95;
        setprogressText("Almost done...");
        clearInterval(interval);
      }else if(value > 70){
        setprogressText("Finalizing notes...");
      }else if(value > 40){
        setprogressText("Processing content...");
      }else{
        setprogressText("Generating notes...");
      }
      setprogress(Math.floor(value))
    }, 700)
  },[loading])
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 rounded-2xl border border-white/70 bg-linear-to-br from-slate-100 via-gray-100 to-indigo-100/80 p-8 text-slate-900 shadow-[0_12px_36px_rgba(15,23,42,0.12)] backdrop-blur-xl mt-10"
    >
      <input
        type="text"
        className="w-full rounded-xl border border-white/70 bg-white/70 p-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-500 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-300/60" placeholder='Enter Topic (e.g. OS, DBMS, Web Development)'
        onChange={(e)=>setTopic(e.target.value)}
        // value={classLevel}
      />
      <input
        type="text"
        className="w-full rounded-xl border border-white/70 bg-white/70 p-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-500 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-300/60"  placeholder='Class / Level (e.g. Class FE/SE/TE/BE)'
        onChange={(e)=>setclassLevel(e.target.value)}
        value={classLevel}
      />
      <input
        type="text"
        className="w-full rounded-xl border border-white/70 bg-white/70 p-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-500 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-300/60"  placeholder='Exam Type (University, College, Unit)'
        onChange={(e)=>setexamType(e.target.value)}
        value={examType}
      />
      <div className='flex flex-col md:flex-row gap-6'>
        <Toggle lable="Revision Mode" checked={revisionMode} onChange={()=>setRevisionMode(!revisionMode)}/>
        <Toggle lable="Include Diagram" checked={includeDiagram} onChange={()=>setincludeDiagram(!includeDiagram)}/>
        <Toggle lable="Include Charts" checked={includeChart} onChange={()=>setincludeChart(!includeChart)}/>
      </div>
      <motion.button
      onClick={handleSubmit}
      whileHover={!loading ? {scale:1.02} : {}}
      whileTap={!loading ? {scale : 0.95} : {}}

      className={`w-full mt-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-3 transition ${
        loading
        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
      : "bg-linear-to-br from-white to-gray-200 text-emerald-700 shadow-[0_15px_35px_rgba(0,0,0,0.4)]"}`}>
        {
          loading ? "Generating Notes..." : "Generate Notes"
        }

      </motion.button>
      {loading &&  <div className='mt-4 space-y-2'>
          <div className='w-full h-2 rounded-full bg-white overflow-hidden'>
          <motion.div
            initial={{width:0}}
            animate={{width:`${progress}%`}}
            transition={{ease:'easeOut', duration:0.6}}
            className='h-full bg-linear-to-r from-green-400 via-emerald-400 to-green-500'
          >

          </motion.div>
          </div>
          <div className='flex justify-between text-xs text-gray-300'>
            <span>{progressText}</span>
            <span>{progress}%</span>
          </div>
          <p className='text-xs text-gray-400 text-center'>
            This may take up to 2-5 minutes. Please don't close or refresh the page.
          </p>
        </div>}

    </motion.div>
  )
}

function Toggle({lable, checked, onChange}){
  return (
    <div className='flex items-center gap-3 cursor-pointer select-none' onClick={onChange}>
      <motion.div
        animate={{
          backgroundColor:checked 
          ? "rgba(34,197,94,0.35)"
          : "rgba(255,255,255,0.75)"
        }}
        transition={{duration:0.25}}
        className='relative h-6 w-12 shrink-0 rounded-full border border-slate-300 shadow-inner backdrop-blur-lg'
      >
        <motion.div className='absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-[0_2px_8px_rgba(15,23,42,0.35)]'
        style={{
          left:checked ? "1.6rem" : "0.25rem",
        }}
        layout
        transition={{type:"spring", stiffness:500, damping:20}}
        >
        </motion.div>
      </motion.div>
      <span className={`text-sm font-medium transition-colors ${checked ? "text-emerald-700" : "text-slate-600"}`}>
        {lable}
      </span>
    </div>
  )
}

export default TopicForm