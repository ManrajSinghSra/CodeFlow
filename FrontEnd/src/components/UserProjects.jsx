import { useState } from "react";
import { ProjectCard } from "./ProjectCard"
import { Modal } from "antd";
import axios  from "../../config/axios.js";
 
export const UserProjects = ({newProject,setNew,handleOk,isOpen,setOpen,projects,noProject }) => {

    
  return (
    <> <div className="bg-[#1f2937] border border-gray-600 !mt-10 !p-10 rounded-4xl">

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
              <button className="bg-blue-700 text-3xl font-bold !p-7 rounded-3xl" onClick={()=>  setOpen(!isOpen)  }>
                <h1>New Project</h1>
              </button>
              <Modal open={isOpen} 
               onCancel={() => setOpen(false)}
               onOk={handleOk}>
                    <form>
                      Name: <input type="text" name="name" value={newProject.name} className="!bg-white" onChange={(e)=>setNew({...newProject,name:e.target.value})}/> <br />
                      Technology: <input type="text" name="technologies" value={newProject.technologies}   className="!bg-white" onChange={(e)=>setNew({...newProject,technologies:e.target.value})}/><br />
                      Description : <input type="text" name="description" value={newProject.description} className="!bg-white" onChange={(e)=>setNew({...newProject,description:e.target.value})}/>
                    </form>
                </Modal>
            </div>
           </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 items-center gap-10">
         
          {Array.isArray(projects) && projects.map((curr)=>{
       
            return(<>
            <ProjectCard key={curr._id} proj={curr} />
            </>)
          })}
          {noProject && <h1 className="text-4xl">There is Currectly no Project</h1>}
        </div>
        
        
      </div></>
  )
} 