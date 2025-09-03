 import { Search } from 'lucide-react';

const Header = () => {

  return (
    <div className='flex justify-between w-full bg-[#1f2937] !p-10 text-white'>
    <div className="flex gap-5">
        <h1 className="font-semibold text-5xl ">CodeFlow</h1>
        <div className='w-[.1rem] h-[80%] bg-white'/>
        <h1 className="font-medium text-5xl ">Dashboard</h1>
    </div>
    
    <div>
        <div className=" relative">
            <Search className='absolute top-[27%] left-[5%]'/>
            <input type="text" placeholder="Search Projects......" className="!py-4 !pl-20 border-2 border-blue-950 " />
        </div>
        <div>
          {/* {user && JSON.parse(user)}; */}
        </div>
    </div>
    </div>
  )
}

export default Header