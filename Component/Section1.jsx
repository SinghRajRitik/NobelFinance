import React from 'react'
import { useNavigate } from 'react-router-dom'

const Section1 = () => {
  const navigate = useNavigate()
  return (<>
    <div className='h-[70vh] flex justify-center items-center'>
        <div className='h-[70%] w-[65%] flex flex-col justify-between items-center text-sm text-context'>
            <div><p className='text-center'>services</p></div>
            <div><h1 className='text-5xl px-10 text-center text-context'>Let us handle the numbers,<br /> So you can handle your <br /> success.</h1></div>
            <div><p>Serving individuals and small businesses since 1987.</p></div>
            <div>
                <div className='bg-context h-8 rounded-2xl w-30 text-center  text-bank hover:text-context hover:bg-green-200'>
                    <button className='pt-2 text-xs'onClick={()=>{navigate('/appointment')}}> Schedule a call</button>
                </div>
            </div>
        </div>

    </div>
  </>)
}

export default Section1