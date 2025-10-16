import React from 'react'
import { FiSun } from "react-icons/fi";
import { FaUser } from "react-icons/fa";
import { CiSettings } from "react-icons/ci";
function Nabar() {
    return (
        <div className=' px-[100px] flex justify-between border-b-[1px]  items-center  h-[100px] border-gray-800 px-4 '>
            <div className='logo '>
                <h3 className=' font-bold gradient-text text-2xl'>ANSH UI</h3>
            </div>

            <div className='icons flex items-center gap-4'>
                <div className='icon'>    <FiSun />  </div>
                <div className='icon'> <FaUser />  </div>
                <div className='icon'> <CiSettings /> </div>
            </div>

        </div>
    )
}

export default Nabar