import React from 'react'
import Services from '../Pages/Services'
import { useNavigate } from 'react-router-dom'

const NavBar = () => {
  const navigate = useNavigate()
  function moveToService(){
           navigate("/services")
  }
  return (
    <>
    <div className='h-[90px] bg-primary'>
        <div className='h-8 pl-8 flex justify-between relative top-7'>
        <div className='text-xl text-context font-semibold'>
             <button onClick={()=>{navigate('/')}}>NobalFinances</button>
            </div>
        <div className='h-8'>
            <button className='text-sm hover:cursor-auto' onClick={moveToService}>
                Services
            </button>
            <button className='h-8 w-40 mx-6 text-sm bg-context rounded-2xl text-white hover:bg-white delay-150 hover:scale-105 hover:text-context'
            onClick={()=>{navigate('/appointment')}}>
                 Book an appointment 
            </button>

        </div>
        </div>
   
    </div>
    </>
   
  )
}

export default NavBar