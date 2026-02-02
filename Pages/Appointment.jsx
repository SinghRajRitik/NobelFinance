import React from 'react'
import NavBar from '../Component/NavBar'
import Footer from '../Component/Footer'
import clock from '../assets/clock.png'

const Appointment = () => {
  return (<>
    <NavBar />
    <div className='h-[85vh] bg-green-100 flex justify-center items-center'>
      <div className='h-[75%] w-[90%] bg-green-100 flex gap-20'>
        <div className='h-full w-[35%] rounded-xl bg-primary'>
          <img src={clock} alt="wall-clock" className='h-full object-cover' />
        </div>
        <div className='h-full w-[60%] object-cove flex  items-center'>
          <div className='h-[65%] w-[80%] flex flex-col text-context gap-5'>
            <h1 className='text-5xl tracking-tight'>Book an <br /> appointment now</h1>
            <p className='text-sm'>Serving individuals and small businesses since 1987</p>
            <div className=' h-8 w-22 rounded-2xl text-xs text-white bg-context hover:bg-white hover:text-context'>
              <button className='pt-2 pl-2'>Contact Us!</button></div>

          </div>
        </div>
      </div>

    </div>
    <Footer />
  </>)
}

export default Appointment