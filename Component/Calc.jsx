import React from 'react'
import calculator from '../assets/calculator.png'

const Calc = () => {
  return (
    <>
    <div className='h-screen bg-gray-100 flex justify-center items-center'>
        <div className='h-[95%] w-[95%] flex'>
            {/* card-1 */}
            <div className='h-full w-[50%] flex flex-col justify-center items-center gap-8'>
                <div>
                  <h1 className='pl-10 text-6xl text-center text-context tracking-tight'>Say goodbye to taxes of the past</h1>
                  </div>
                <div className='h-12 w-50 rounded-3xl text-center bg-context text-white hover:bg-green-200 hover:text-context'>
                  <button className='pt-3 text-sm tracking-tight'>connect with our experts</button>
                </div>
            </div>
            
            {/* card-2 */}
            <div className='ml-15 h-full w-[50%] rounded-2xl bg-green-200 flex justify-center items-center'>
                <img src={calculator} alt="calator-image" className="max-w-full max-h-full object-contain scale-150"/>
            </div>

        </div>
    </div>
    </>
  )
}

export default Calc