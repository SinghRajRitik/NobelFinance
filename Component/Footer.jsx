import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate()
  return (<>
    <div className='h-[45vh] bg-footer flex items-center justify-center text-gray-300 text-xs'>
        <div className='h-[80%] w-[90%] flex flex-cols'>
            <div className='w-[50%] flex flex-col justify-between'>
                 <h1 className='text-bank text-2xl font-sans font-medium'>NobleFinances</h1>
                 <div>
                    <p className='text-white'>Financial clarity you can Trust</p>
                    <p className='w-[80%]'>Trusted Financial guidance for every stage of life and business since 1987.</p>
                 </div>
            </div>
            <div className='w-[50%] flex flex-col justify-between'>
                <div className=' flex justify-between'>
                    <p> <button onClick={()=>{navigate('/services') }}>Services</button></p>
                    <div className='bg-bank h-8 rounded-2xl w-50 text-center hover:bg-green-300'>
                        <button className=' text-context pt-2' onClick={()=>{navigate('/appointment')}}>Book an Appointment </button>
                        </div>
                    
                </div>

                <div>
                    <p>@2025 All Right Reserved</p>
                </div>

        </div>

        

        </div>

        
    </div>
    </>
  )
}

export default Footer