
import { UserPlus, X, Eye, SquarePen, Crown, Mail } from 'lucide-react';
const ModalCustom = ({ open,setOpen }) => {
    //   if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center  bg-black/50  backdrop-blur-sm"
        >
            <div className='bg-[#1f2937] border border-gray-600  w-[50vw] !p-10 rounded-3xl'>

                <div className='flex justify-between border-b border-gray-600 !pb-10'>
                    <div className='flex gap-10'>
                        <div className='bg-blue-200 !p-4 rounded-3xl'>
                            <UserPlus className='text-blue-800' />
                        </div>
                        <div>
                            <h1 className='text-3xl font-extrabold'>Invite Collaborators</h1>
                            <p className='text-xl'>Add team members to your project</p>
                        </div>
                    </div>

                    <div onClick={(e)=>{
                        e.stopPropagation()
                        console.log("here");
                        
                        setOpen(false)}}>
                        <X />
                    </div>
                </div>

                <div className='!mt-12'>
                    <div>
                        <h1 className='text-xl text-gray-400'>Email Address or Search Users</h1>
                        <input type="text" placeholder='Enter Email or Search by name' name='usertoadd' className='text-xl !py-5 !px-10 border border-gray-600 rounded-2xl !mt-2' />
                    </div>

                    <div className='!mt-10'>
                        <h1 className='text-xl text-gray-400 !my-5'>Permission Level</h1>
                        <div className='grid grid-cols-3 gap-10 sm:grid-cols-3'>
                            <div className='border-2 border-gray-600 !p-10 rounded-3xl flex gap-3 flex-col'>
                                <div className='bg-gray-500 !p-5 flex justify-center w-[20%] rounded-4xl'>
                                    <Eye />
                                </div>
                                <h1 className='text-2xl'>Read Only</h1>
                                <h1 className='text-xl text-gray-400'>Can View Code and file</h1>
                            </div>
                            <div className='border-2 border-gray-600 !p-10 rounded-3xl flex gap-3 flex-col'>
                                <div className='bg-blue-500 !p-5 flex justify-center w-[20%] rounded-4xl'>
                                    <SquarePen />
                                </div>
                                <h1 className='text-2xl'>Write Access</h1>
                                <h1 className='text-xl text-gray-400'>Can Edit and commit Code</h1>
                            </div>
                            <div className='border-2 border-gray-600 !p-10 rounded-3xl flex gap-3 flex-col'>
                                <div className='bg-yellow-500 !p-5 flex justify-center w-[20%] rounded-4xl'>
                                    <Crown />
                                </div>
                                <h1 className='text-2xl'>Admin </h1>
                                <h1 className='text-xl text-gray-400'>Full Project Access</h1>
                            </div>

                        </div>
                        <div className='w-full bg-blue-700 !my-10 !p-10 text-3xl text-center'>
                            <button>Send Invitation</button>
                        </div>

                    </div>

                    <div>
                        <div>
                            <h1>Current Collaboratin</h1>
                        </div>
                        <div className='!mt-10'>
                            <h1 className='!my-10'>Pending Invitations</h1>
                            <div>
                                <div className=' bg-yellow-500/20 !p-10 rounded-4xl border border-s-amber-300'>

                                    <div className='flex items-center'>
                                        <div className='bg-amber-400/15 rounded-4xl !p-5 !m-3'>
                                        <Mail />
                                        </div>
                                        <div>
                                            <h1>man@gamilx.xopm</h1>
                                            <h1>Manraj</h1>
                                        </div>
                                    </div>

                                    </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalCustom;