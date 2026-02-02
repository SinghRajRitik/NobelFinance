import React from 'react'
import desktop from '../assets/desktop.png'
import { useNavigate } from 'react-router-dom'

const Finance = () => {
    const navigate = useNavigate()
    return (
        <>
            <div className='h-screen flex justify-center items-center'>
                <div className='h-[75%] w-[95%]  flex'>
                    <div className='h-full w-[50%] flex flex-col justify-center'>
                        <div className=' flex flex-col gap-5'>
                            <h1 className='text-6xl text-context font-sans tracking-tight'>Your Financial Journey, Clearly Defined</h1>
                            <p className='text-sm text-context'>Trusted financial guidance for every stage of life and business since 1987</p>
                            <div className='h-10 w-35 pt-1 rounded-2xl bg-context text-white hover:bg-green-200 hover:text-context'>
                                <button className='text-xs' onClick={()=>{navigate('/appointment')}}>connect with our experts</button>
                            </div>
                        </div>
                    </div>
                    <div className='h-full w-[50%]'>
                        <img src={desktop} alt="desktop-icon" className='object-cover' />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Finance