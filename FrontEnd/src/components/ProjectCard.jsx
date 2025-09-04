import { FaCode } from "react-icons/fa";
import {useNavigate, useSearchParams} from "react-router-dom"
import { UserPlus } from 'lucide-react';
import { Modal } from "antd";
import { useState } from "react";
import ModalCustom from "./ModalCustom";
export const ProjectCard = ({proj}) => {


   const [open,setOpen]=useState(false)

    const nav=useNavigate()
    const users=proj.users 
    const openColab=()=>{
            setOpen(true)
    }

    const openEditor=()=>{
      nav("/editor")
    }
    
  return (
    <div className="bg-[#2b3544] border border-gray-600  !p-10 text-3xl rounded-3xl group" >

        <div className='flex justify-between items-center-safe'>

  
            <div className='flex gap-10 items-center'>
                  <div className='!p-5 rounded-3xl bg-gradient-to-br from-blue-700 via-blue-900 to-purple-900 ' onClick={openEditor}>
                    <FaCode className=' h-16 w-16' />
                </div>
                <div>
                    <h1 className="font-bold group-hover:text-blue-400">{proj.name}</h1>
                    <div className="flex gap-3 items-baseline">
                      <div className="w-4 h-4 bg-green-700 rounded-2xl" />
                      <h1 className='text-xl'>{proj.technologies}</h1>
                    </div>
                </div>
            </div>

            <div className="hidden group-hover:block transition-all" onClick={openColab}>
              <UserPlus />
             {open && <ModalCustom open={open} setOpen={setOpen}/>}
             </div>

        </div>

        <div className='!mt-10'>
            <h1 className='text-2xl'>{proj.description}</h1>
        </div>
        <div className='flex !pl-5 !mt-10'>
          {users && users.map((curr,i)=>{ 
            
            return(<>
            <div key={i} className='text-xl bg-blue-500 rounded-4xl !p-5'>{curr.fullName.firstName}</div>
            </>)
          })}
        </div>
    </div>
  )
}
