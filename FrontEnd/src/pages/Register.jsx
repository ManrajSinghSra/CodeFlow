import { FaCode, FaRocket ,FaGlobe} from "react-icons/fa";
 
import { RiSecurePaymentLine } from "react-icons/ri";
import { User ,Mail,Lock,} from 'lucide-react';

import { NavLink } from 'react-router-dom';
import { useState } from "react";
export const Register = () => {
   
    const [user,setUser]=useState({firstName:"",lastName:"",emailId:"",password:"",cpassword:""})

  return (
    <div className='w-full  flex h-screen '>

        <div className=' w-[50%] bg-gradient-to-br from-blue-700 via-blue-900 to-purple-900 !p-[10rem]'>

             <h1 className='text-4xl !py-[3rem] text-blue-300'><span><FaCode /></span> <span className='text-[#fffbeb] text-5xl font-extrabold'>CodeFlow</span>
             </h1>
             <div>
                <h1 className='text-[5.5rem] font-extrabold text-amber-50 leading-[7rem]'>Code Together,<br />
                    <span className='text-blue-300'>Build Faster</span>
                </h1>

             </div>

             <div>
                <p className='text-[#fffbeb] text-[1.9rem] !py-[3rem]'>Join thousands of developers who are already collaborating, learning, and building amazing projects together.Join thousands of developers who are already collaborating, learning, and building amazing projects together.</p>
            </div>

             <div className='flex flex-col gap-[4rem]'>

                <div className='flex gap-5'>
                    <div className='bg-blue-900 rounded-2xl !p-3'>
                        <FaRocket className='text-blue-400 text-5xl font-extrabold' />
                    </div>

                   <div className='text-[#fffbeb] text-3xl'>
                     <h1 className='font-extrabold'>Launch Projects Instantly</h1>
                     <p className='text-[#9c9aa3]'>Get started with templates and deploy in seconds</p>
                   </div>

                </div>

                <div className='flex gap-5'>
                    <div className='bg-green-900 rounded-2xl !p-3'>
                        <FaGlobe className='text-green-400 text-5xl font-extrabold' />
                    </div>

                   <div className='text-[#fffbeb] text-3xl'>
                     <h1 className='font-extrabold'>Global Community</h1>
                     <p className='text-[#9c9aa3]'>Connect with developers worldwide</p>
                   </div>

                </div>

                <div className='flex gap-5'>
                    <div className='bg-purple-900 rounded-2xl !p-3'>
                        <RiSecurePaymentLine className='text-purple-400 text-5xl font-extrabold' />
                    </div>

                   <div className='text-[#fffbeb] text-3xl'>
                     <h1 className='font-extrabold'>Secure & Private</h1>
                     <p className='text-[#9c9aa3]'>Your code is protected with enterprise-grade security</p>
                   </div>

                </div>

                  

             </div>
            
        </div>



        <div className='w-[50%] bg-gradient-to-br from-blue-900 via-blue-600 to-blue-900 !px-[6rem] !pt-[1rem]  '>

            <div className='bg-[#1e315f] backdrop-blur-md shadow-xl  w-[70%] text-[#fffbeb] border-2 border-blue-500 !p-[5rem] !m-auto rounded-3xl '>
                <form action="">
                    <div className='text-5xl text-center !mb-[4rem]'>
                        <h1 className='font-extrabold'>Create Account</h1>
                        <h2 className='text-2xl text-[#b9c3d9]'>Join the future of collaborative coding</h2>
                    </div>

                   <div className='flex flex-col gap-[2rem]'>

                      <div className='relative'>
                            <h1 className='text-[1.3rem] !mb-[1rem]'>First Name</h1>
                                 <User className="absolute left-3 top-[5.6rem] transform -translate-y-1/2 h-8 w-8 text-gray-400" />
                            <input type="text" name="firstName" value={user.firstName} placeholder='Enter Your First Name' className='w-full !p-5 !pl-20 border-2 border-gray-600 rounded-2xl'  onChange={(e)=>setUser({...user,firstName:e.target.value})}/>
                        </div>

                         <div className='relative'>
                            <h1 className='text-[1.3rem] !mb-[1rem]'>Last Name</h1>
                                 <User className="absolute left-3 top-[5.6rem] transform -translate-y-1/2 h-8 w-8 text-gray-400" />
                            <input type="text" name="lastName" value={user.lastName} placeholder='Enter Your Last Name' className='w-full !p-5 !pl-20 border-2 border-gray-600 rounded-2xl'  onChange={(e)=>setUser({...user,lastName:e.target.value})}/>
                        </div>


                        <div className='relative'>
                            <h1 className='text-[1.3rem] !mb-[1rem]'>Email Address</h1>
                                 <Mail className="absolute left-3 top-[5.6rem] transform -translate-y-1/2 h-8 w-8 text-gray-400" />
                            <input type="email" name="emailId"  value={user.emailId} placeholder='Enter Your Email' className='w-full !p-5 !pl-20 border-2 border-gray-600 rounded-2xl'  onChange={(e)=>setUser({...user,emailId:e.target.value})}/>
                        </div>

                        <div className='relative'>
                            <h1 className='text-[1.3rem] !mb-[1rem]'>Password</h1>
                             <Lock className="absolute left-3 top-[5.6rem] transform -translate-y-1/2 h-8 w-8 text-gray-400" />
                            <input type="password" name="password" value={user.password} placeholder='Enter Your Password' className='w-full !p-5 border-2 border-gray-600 rounded-2xl !pl-20'  onChange={(e)=>setUser({...user,passwprd:e.target.value})}/>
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
                   Already have an account?  <NavLink to="/login" className="text-blue-200">Sign in here</NavLink>
                </div>
            </div>

        </div>
    </div>
  )
}
 