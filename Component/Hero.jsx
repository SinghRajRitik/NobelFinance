import React from 'react'
import world from '../assets/world.png'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate  = useNavigate()
  return (
    <div className='h-[80vh] bg-primary '>
      <div className='h-[50vh] relative top-30 flex justify-between'>
        <div className='self-stretch text-context pl-8 font-sans flex gap-3 flex-col'>
          <div className='pt-5'>
            <p className='text-6xl'>Financial Clarity You <br />Can Trust</p>
          </div>

          <div className=''>
            <p>Trusted Financial guidence for every stage of life <br/> and business since 1987</p>
          </div>

          <div className='bg-context rounded-xl text-center w-50 pb-1 hover:bg-bank'>
            <button className='text-sm text-bank w-45 hover:text-context ' onClick={()=>{navigate('/appointment')}}>
              connect with our experts</button>
          </div>
        </div>

        <div className='pr-25 '>
          <img src={world} alt="Globe-Image" className='h-full w-full' />
        </div>

      </div>
    </div>
  )
}

export default Hero