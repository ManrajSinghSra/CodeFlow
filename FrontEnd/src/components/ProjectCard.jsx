 import { SquareCode } from 'lucide-react';


export const ProjectCard = ({proj}) => {
    const users=proj.users 
    
  return (
    <div className="bg-[#2b3544] !p-10 text-3xl rounded-3xl">

        <div className='flex justify-around items-center'>
            <div className='!p-5 rounded-3xl bg-gradient-to-br from-blue-700 via-blue-900 to-purple-900 '>
                <SquareCode className=' h-16 w-16' />
            </div>
            <div>
                <h1 className="font-bold">{proj.name}</h1>
                <h1 className='text-xl'>{proj.technologies}</h1>
            </div>

        </div>

        <div className='!mt-10 !pl-10'>
            <h1 className='text-2xl'>{proj.description}</h1>
        </div>
        <div className='flex !pl-5 !mt-10'>
          {users && users.map((curr,i)=>{
            console.log(curr);
            
            return(<>
            <div key={i} className='text-xl bg-blue-500 rounded-4xl !p-1'>{curr}</div>
            </>)
          })}
        </div>
    </div>
  )
}
