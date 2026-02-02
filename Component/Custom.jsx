import React from 'react'
import plank from '../assets/plank.png'

const Custom = () => {
  return (
    <div className='h-[65vh]  flex justify-center items-center'>
        <div className='h-[80%] w-[95%] flex gap-5'>
            <div className='p-10 h-full w-[50%] bg-context rounded-xl flex flex-col text-white '>
                <h1 className='text-3xl pt-5'>A custom built plan for you</h1>
                <p className='pt-5 text-sm tracking-tight text-gray-300'>At Noble Finances, we believe that tax filing should be seamless, accurate, and stress-free. Our approach is centered on three key pillars: simplicity, accuracy, and security.</p>
                <div className='pt-5'><button className='h-8 w-25 text-xs text-context rounded-2xl bg-white hover:bg-green-100'>Learn More</button></div>
            </div>
            <div className='h-full w-[50%] bg-green-100 rounded-xl'>
                 <img src={plank} alt="plank-img" />
            </div>
        </div>
    </div>
  )
}

export default Custom