import React from 'react'
import { useUser } from '../context/user'

const Header = () => {

    const {user}=useUser()
  return (
    <div className='flex w-full'>
    <div>
        <h1>CodeFlow</h1>
        <div className=''/>
        <h1>Dashboard</h1>
    </div>
    
    <div>
        <div>
            <input type="text" />
        </div>
        <div>
          {/* {user && JSON.parse(user)}; */}
        </div>
    </div>
    </div>
  )
}

export default Header