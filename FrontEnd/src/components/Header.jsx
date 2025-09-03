 import { Search } from 'lucide-react';
 import axios from '../../config/axios.js';
import { useEffect, useState } from 'react';


const Header = () => {

  const [user,setUser]=useState(null)


  useEffect(()=>{
    
    const fetch=async()=>{
      try {
        const res=await axios.get("/user/profile")

        const data=res?.data?.data
        setUser(data)
        
      } catch (error) {
        console.log(error);        
      }
    }
    fetch()
  },[])
  return (
    <div className='flex justify-between w-full bg-[#1f2937] !p-10 text-white'>
    <div className="flex gap-5">
        <h1 className="font-semibold text-5xl ">CodeFlow</h1>
        <div className='w-[.1rem] h-[80%] bg-white'/>
        <h1 className="font-medium text-5xl ">Dashboard</h1>
    </div>
    
    <div className='flex items-center gap-10'>
        <div className=" relative">
            <Search className='absolute top-[27%] left-[5%]'/>
            <input type="text" placeholder="Search Projects......" className="!py-4 !pl-20 border-2 border-blue-950 " />
        </div>
        <div>
          {user && <h1 className='text-4xl'>{user.fullName.firstName[0].toUpperCase()+user.fullName.firstName.substring(1)}</h1>}
        </div>
    </div>
    </div>
  )
}

export default Header