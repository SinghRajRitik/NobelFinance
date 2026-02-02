import React from 'react'
import money from '../assets/paisa.png'
import report from '../assets/report.png'
import wallet from '../assets/wallet.png'

const Cards = () => {
    return (<>
        <div className=' flex-col  mx-5'>
            <div className='h-[70vh] flex justify-start'>
                <div className='h-[85%] w-[70%] bg-tertiary rounded-2xl flex justify-center items-center'>
                    <div className='h-[90%] w-[85%] flex gap-4'>
                        <div className='h-full w-[50%]'>
                            <img src={money} alt="transaction-image" />
                        </div>
                        <div className='w-[50%] flex flex-col justify-evenly text-context'>
                            <h1 className='font-normal text-4xl'>Tax Preparation & Filing</h1>
                            <p className='text-xs'>Accurately prepare and file personal and business tax returns to maximize deductions and ensure compliance.</p>
                            <div className='flex gap-4 '> 
                                <button className='w-20 h-8 rounded-xl bg-white text-xs hover:text-white hover:bg-green-300'>1099 taxes</button>
                                <button className='w-20 h-8 rounded-xl bg-white text-xs  hover:text-white hover:bg-green-300'>Dependent</button>
                                <button className='w-20 h-8 rounded-xl bg-white text-xs  hover:text-white hover:bg-green-300'>Trust Taxes</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/*   Box-2 from Here------------ */}
            <div className='h-[70vh] flex justify-end'>
                <div className='h-[85%] w-[70%] bg-tertiary rounded-2xl flex justify-center items-center'>
                    <div className='h-[90%] w-[85%] flex gap-4'>
                        <div className='w-[50%] flex flex-col justify-evenly text-context'>
                            <h1 className='font-normal text-4xl'>IRS Audit Assistance</h1>
                            <p className='text-xs'>Offer expert guidance and representation to resolve tax audits and disputes with confidence.</p>
                            <div className='flex gap-4 '> 
                                <button className='w-20 h-8 rounded-xl bg-white text-xs hover:text-white hover:bg-green-300'>1099 taxes</button>
                                <button className='w-20 h-8 rounded-xl bg-white text-xs  hover:text-white hover:bg-green-300'>Dependent</button>
                                <button className='w-20 h-8 rounded-xl bg-white text-xs  hover:text-white hover:bg-green-300'>Trust Taxes</button>
                            </div>
                        </div>
                        <div className='h-full w-[50%]'>
                            <img src={report} alt="transaction-image" />
                        </div>
                        
                    </div>
                </div>
            </div>

            {/* //   Box-3 Starts From Here-----------    */}
            <div className='h-[70vh]'>
                <div className='h-[85%] w-[70%] bg-tertiary rounded-2xl flex justify-center items-center'>
                    <div className='h-[90%] w-[85%] flex gap-6'>
                        <div className='h-full w-[50%]'>
                            <img src={wallet} alt="transaction-image" />
                        </div>
                        <div className='w-[50%] flex flex-col justify-evenly text-context'>
                            <h1 className='font-normal text-4xl'>Bookkeeping & Accounting</h1>
                            <p className='text-xs'>Maintain organized financial records and provide clear reports to support business growth and financial health.</p>
                            <div className='flex gap-4 '> 
                                <button className='w-20 h-8 rounded-xl bg-white text-xs hover:text-white hover:bg-green-300'>1099 taxes</button>
                                <button className='w-20 h-8 rounded-xl bg-white text-xs  hover:text-white hover:bg-green-300'>Dependent</button>
                                <button className='w-20 h-8 rounded-xl bg-white text-xs  hover:text-white hover:bg-green-300'>Trust Taxes</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



        </div>

    </>)
}

export default Cards