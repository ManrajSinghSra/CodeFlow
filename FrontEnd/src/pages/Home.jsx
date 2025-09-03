import { useNavigate } from "react-router-dom"; 
import { useEffect, useState } from "react";
import { Folder } from 'lucide-react';

import Header from "../components/Header.jsx";
import { ProjectCard } from "../components/ProjectCard.jsx";
const Home = () => {
  

  const [proj,setProj]=useState({
    name:"E-Commerce DashBord",
    technologies:"TypeSCript",
    description:"Modern React DashBoard With Real Time Analyics and user management",
    users:["JOHN","Ibrahim"]
  })

  const nav=useNavigate() 

  useEffect(()=>{
 
  },[]) 
  
  return (
    <>

    <div>
      <Header/>
    </div>
    <div className="bg-[#111827] text-white !p-17 ">

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 items-center gap-10">

        <div className="bg-[#1f2937] !px-5 !py-10 rounded-2xl flex justify-between outline-[.1em] border-[#293544]">

         <div>
           <h1 className="text-3xl font-bold">Total Projects </h1><br />
          <h1 className="text-3xl">4</h1>
         </div>
         <div className="!p-6 bg-blue-900  rounded-2xl">
          <Folder className="text-blue-600" />
         </div>
        </div>
        <div className="bg-[#1f2937] !px-5 !py-10 rounded-2xl flex justify-between outline-[.1em] border-[#293544]">

         <div>
           <h1 className="text-3xl font-bold">Total Projects </h1><br />
          <h1 className="text-3xl">4</h1>
         </div>
         <div className="!p-6 bg-blue-900  rounded-2xl">
          <Folder className="text-blue-600" />
         </div>
        </div>
        <div className="bg-[#1f2937] !px-5 !py-10 rounded-2xl flex justify-between outline-[.1em] border-[#293544]">

         <div>
           <h1 className="text-3xl font-bold">Total Projects </h1><br />
          <h1 className="text-3xl">4</h1>
         </div>
         <div className="!p-6 bg-blue-900  rounded-2xl">
          <Folder className="text-blue-600" />
         </div>
        </div>
        <div className="bg-[#1f2937] !px-5 !py-10 rounded-2xl flex justify-between outline-[.1em] border-[#293544]">

         <div>
           <h1 className="text-3xl font-bold">Total Projects </h1><br />
          <h1 className="text-3xl">4</h1>
         </div>
         <div className="!p-6 bg-blue-900  rounded-2xl">
          <Folder className="text-blue-600" />
         </div>
        </div>

         
      </div>

      <div className="bg-[#1f2937] !mt-10 !p-10 rounded-4xl">

        <div className="flex justify-between">
          
          <h1 className="text-4xl font-bold">Your Projects</h1>
           <div className="flex items-baseline gap-10">
            <div>
              <select name="projects" className="bg-[#272d36] !p-4 text-3xl">
                <option value="all" className="text-3xl">All Projects</option>
                <option value="all">Recent</option>
 v               <option value="all">Starred</option>

              </select>
            </div> 
            <div></div>
            <div>
              <button className="bg-blue-700 text-3xl font-bold !p-7 rounded-3xl">
                <h1>New Project</h1>
              </button>
            </div>
           </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 items-center gap-10">
          <ProjectCard proj={proj}/>    
        </div>
        
        
      </div>
    </div>


    </>
)

}

export default Home