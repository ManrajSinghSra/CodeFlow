import axios from "../../config/axios.js";
import { FaCode } from "react-icons/fa6";
import { FaUserFriends,FaRocketchat } from "react-icons/fa"; 

import { BsFillLightningFill } from "react-icons/bs";

import { Mail,Lock } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from "react"; 
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/user.js";

export const Login = () => {
  

    const nav=useNavigate()

    const dispath=useDispatch()
    const [user,setUser]=useState({emailId:"",password:""})

    const handleSubmit=(e)=>{
    

        e.preventDefault()
        axios.post("/user/login",user).then((res)=>{
 
        
            if(res.data.error){
                toast.error(res.data.error)
                nav("/login")
            }
            else{
                 console.log(res.data);

                 dispath(addUser(res.data.data))
                  
                 nav("/")
            }

           

         }).catch((e)=>{
            const errors=e.response.data.errors

            errors.forEach((ele)=>toast.error(ele.msg))
            
         })
        
    }
  return (
    <div className='w-full  flex h-screen '>
        
        <div className='hidden lg:w-[50%] lg:block bg-gradient-to-br from-blue-700 via-blue-900 to-purple-900 !p-[10rem]'>
             <h1 className='text-4xl !py-[3rem] text-blue-300'><span><FaCode /></span> <span className='text-[#fffbeb] text-5xl font-extrabold'>CodeFlow</span>
             </h1>
             <div>
                <h1 className='text-[5.5rem] font-extrabold text-amber-50 leading-[7rem]'>Code Together,<br />
                    <span className='text-blue-300'>Build Faster</span>
                </h1>

             </div>

             <div>
                <p className='text-[#fffbeb] text-[1.9rem] !py-[3rem]'>The ultimate collaborative development platform that brings your team together. Real-time coding, instant communication, and seamless project management.</p>
            </div>

             <div className='flex flex-col gap-[4rem]'>

                <div className='flex gap-5'>
                    <div className='bg-blue-900 rounded-2xl !p-3'>
                        <FaUserFriends className='text-blue-400 text-5xl font-extrabold' />
                    </div>

                   <div className='text-[#fffbeb] text-3xl'>
                     <h1 className='font-extrabold'>Real Time Collaboration</h1>
                     <p className='text-[#9c9aa3]'>Code together with your team in real-time</p>
                   </div>

                </div>

                <div className='flex gap-5'>
                    <div className='bg-green-900 rounded-2xl !p-3'>
                        <FaRocketchat className='text-green-400 text-5xl font-extrabold' />
                    </div>

                   <div className='text-[#fffbeb] text-3xl'>
                     <h1 className='font-extrabold'>Integrated Communication</h1>
                     <p className='text-[#9c9aa3]'>Chat, voice, and video calls built-in</p>
                   </div>

                </div>

                <div className='flex gap-5'>
                    <div className='bg-purple-900 rounded-2xl !p-3'>
                        <BsFillLightningFill className='text-purple-400 text-5xl font-extrabold' />
                    </div>

                   <div className='text-[#fffbeb] text-3xl'>
                     <h1 className='font-extrabold'>Lightning Fast</h1>
                     <p className='text-[#9c9aa3]'>Optimized for speed and performance</p>
                   </div>

                </div>

                  

             </div>
            
        </div>



        <div className='sm:w-[100%] lg:w-[50%] bg-gradient-to-br from-blue-900 via-blue-600 to-blue-900 lg:!px-[6rem] lg:!pt-[10rem]  '>

            <div className='bg-[#1e315f] backdrop-blur-md shadow-xl h-screen  md:h-[auto] lg:w-[70%] text-[#fffbeb] border-2 border-blue-500 !p-[5rem] !m-auto rounded-3xl'>
                <form  onSubmit={handleSubmit}>
                    
                    <div className='text-5xl text-center !mb-[4rem]'>
                        <h1 className='font-extrabold'>Welcome Back</h1>
                        <h2 className='text-2xl text-[#b9c3d9]'>Sign in to continue your coding journey</h2>
                    </div>

                   <div className='flex flex-col gap-[2rem]'>


                        {/*form email */}
                        <div className='relative'>
                            <h1 className='text-[1.3rem] !mb-[1rem]'>Email Address</h1>
                                 <Mail className="absolute left-[1.3rem] top-[4.6rem]   h-8 w-8 text-gray-400" />
                            <input type="email"  name='emailId' placeholder='Enter Your Email' className='w-full !p-5 !pl-20 border-2 border-gray-600 rounded-2xl'
                            value={user.emailId}
                            onChange={(e)=>setUser({...user,emailId:e.target.value})}
                            />
                        </div>
                       {/* form password */}
                        <div className='relative'>
                            <h1 className='text-[1.3rem] !mb-[1rem]'>Password</h1>
                             <Lock className="absolute left-3 top-[5.6rem] transform -translate-y-1/2 h-8 w-8 text-gray-400" />
                            <input type="password" placeholder='Enter Your Password' className='w-full !p-5 border-2 border-gray-600 rounded-2xl !pl-20'
                            value={user.password} 
                              onChange={(e)=>setUser({...user,password:e.target.value})}
                            />
                        </div>

                        <div>
                            <button className='text-4xl font-extrabold rounded-2xl bg-blue-600 !px-40 !py-5 w-full'>Sign In </button>
                        </div>

                   </div>


                </form>

                <div  className='relative'>
                    <div className='w-full h-1 bg-gray-700 !mt-10'/>
                     <div className='absolute left-[36%] top-[1%]  text-2xl bg-[#1f2937]'>Or Continue With</div>
                </div>

                <div className='flex flex-col 2xl:flex-row gap-4 !mt-10 justify-between'>
                    <div>
                        <button className='!px-10 !py-5 w-full 2xl:w-[20rem] text-4xl bg-[#2b3958] rounded-2xl'>Google</button>
                     </div>
                    <div>
                        <button className='!px-10 !py-5  w-full 2xl:w-[20rem] text-4xl bg-[#2b3958] rounded-2xl'>Google</button>
                    </div>
                </div>

                <div className='text-2xl text-center !mt-10'>
                    Don't have an account? <NavLink to="/register" className="text-blue-200"> Sign up for free</NavLink>
                </div>
            </div>

        </div>
    </div>
  )
}
 