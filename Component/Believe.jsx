import React from 'react'

const Believe = () => {
  return (
    <>
    <div className='h-auto flex flex-col justify-center items-center gap-5 border-t-1 border-context'>
        <div className= 'mt-20 h-[35vh] w-[80vw]  rounded-2xl flex flex-col justify-center items-center gap-5'>
            <p className='text-context text-sm'>Philosophy</p>
            <p className='text-6xl text-context text-center'>We believe:</p>
        </div>
        <div className= 'h-[35vh] w-[80vw] bg-tertiary rounded-2xl flex flex-col justify-center items-center gap-10'>
            <p className='text-context'>01</p>
            <p className='text-3xl text-context text-center tracking-tight'>In empowering individuals and small businesses with the knowledge <br /> and tools they need to achieve lasting financial confidence.</p>
        </div>

        <div className= 'h-[35vh] w-[80vw] bg-tertiary rounded-2xl flex flex-col justify-center items-center gap-10'>
            <p className='text-context'>02</p>
            <p className='text-3xl text-context text-center tracking-tight'>That personalized, trusted guidance, built on decades of experience,<br /> is the foundation of a successful financial partnership.</p>
        </div>

        <div className= 'mb-25 h-[35vh] w-[80vw] bg-tertiary rounded-2xl flex flex-col justify-center items-center gap-10'>
            <p className='text-context'>03</p>
            <p className='text-3xl text-context text-center tracking-tighter'>In simplifying complex financial matters, providing clear, actionable <br /> strategies that pave the way for your financial well-being.</p>
        </div>

    </div>
    
    
    
    </>
  )
}

export default Believe