import React from 'react'
import { FolderIcon } from '@heroicons/react/16/solid'
import {UserIcon} from '@heroicons/react/16/solid'
import {CalculatorIcon} from '@heroicons/react/16/solid'

const Tips = () => {
    return (
        <>
            <div className='h-screen  flex justify-center items-center'>
                <div className='h-[80%] w-[94%] flex flex-col justify-between gap-15'>
                    <div className='pt-5 flex h-[30%] text-context'>
                        <div className='w-[50%]'>
                            <h2 className='text-5xl tracking-tight'>Smart Finance for everyone</h2>
                        </div>
                        <div className='w-[50%] text-sm'>
                            <p>At Noble Finance, we believe that financial confidence should be accessible to everyone—whether you’re a solo entrepreneur, managing a growing family, or running a small business.</p>
                        </div>
                    </div>
                    <div className='h-[60%] flex'>
                        <div className='p-8 text-context border-l-1 border-context h-full w-[33%] flex flex-col justify-between '>
                            <FolderIcon className='h-7 w-7'/>
                            <h1 className='text-2xl'>For Freelancers</h1>
                            <p className='text-1rem'>Simplicity & Control</p>
                            <p className='text-xs'>Stay in charge of your income with seamless expense tracking, automated deductions, and smart tax strategies—so you can focus on doing what you love.</p>
                        </div>
                        <div className='p-8 text-context border-l-1 border-context h-full w-[33%] flex flex-col justify-between'>
                            <UserIcon className='h-7 w-7' />
                            <h1 className='text-2xl'>For Families</h1>
                            <p className='text-1rem'>Stability & Security</p>
                            <p className='text-xs'>Stay in charge of your income with seamless expense tracking, automated deductions, and smart tax strategies—so you can focus on doing what you love.</p>

                        </div>
                        <div className=' p-8 text-context border-l-1 border-context h-full w-[33%] flex flex-col justify-between'>
                            <CalculatorIcon  className='h-7 w-7'/>
                            <h1 className='text-2xl'>For Small Businesses</h1>
                            <p className='text-1rem'>Stability & Security</p>
                            <p className='text-xs'>Stay in charge of your income with seamless expense tracking, automated deductions, and smart tax strategies—so you can focus on doing what you love.</p>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Tips