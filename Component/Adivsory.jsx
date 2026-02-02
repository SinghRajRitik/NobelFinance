import React from 'react'
import pencil from '../assets/User/pencil.png'
import rubix from '../assets/User/rubix.png'
import hand from '../assets/User/Hand.png'

const Adivsory = () => {
  return (
    <>
      <div className='h-autoflex w-full flex flex-col justify-center items-center gap-20'>

        <div className='pt-10 h-[35vh] w-[90vw] text-context flex flex-col justify-center-safe gap-5'>
          <p>How it works</p>
          <h1 className='text-6xl'>A simple onboarding</h1>
          <p>Serving individuals and small businesses since 1987</p>
        </div>

          {/* card-1 */}
        <div className='h-[50vh] w-[80vw] flex gap-10'>
          <div className='h-full w-[33%] flex justify-center text-[10rem] text-context font-extralight'>1</div>
          <div className='pt-10 h-full w-[33%] flex  flex-col text-center text-context gap-5'>
            <h1 className='text-4xl tracking-tight'>Our tax advisors write you a plan</h1>
            <p className='text-sm '>Accurately prepare and file personal and business tax returns to maximize deductions and ensure compliance</p>
          </div>
          <div className='h-full w-[33%] object-cover bg-card rounded-2xl'>
            <img src={pencil} alt="pencil_image" className="w-full h-full object-cover" />
          </div>
        </div>
        {/* card-2 */}
        <div className=' h-[50vh] w-[80vw] flex gap-10'>
          <div className='h-full w-[33%] flex justify-center text-[10rem] text-context font-extralight'>2</div>
          <div className='pt-10 h-full w-[33%] flex  flex-col  text-context gap-5'>
            <h1 className='text-4xl tracking-tight text-center'>Onboard us to your finances</h1>
            <p className='text-sm text-center'>Offer expert guidance and representation to resolve tax audits and disputes with confidence.</p>
          </div>
          <div className='h-full w-[33%] object-cover bg-card rounded-2xl'>
            <img src={hand} alt="pencil_image" className="w-full h-full object-cover" />
          </div>
        </div>
         
        {/* card-3 */}
        <div className='h-[50vh] w-[80vw] flex gap-10'>
          <div className='h-full w-[33%] flex justify-center text-[10rem] text-context font-extralight'>3</div>
          <div className='pt-10 h-full w-[33%] flex  flex-col text-center text-context gap-5'>
            <h1 className='text-4xl tracking-tight'>We solve the rest</h1>
            <p className='text-sm text-cnter'>Maintain organized financial records and provide clear reports to support business growth and financial health.</p>
          </div>
          <div className='h-full w-[33%] object-cover bg-card rounded-2xl'>
            <img src={rubix} alt="pencil_image" className="w-full h-full object-cover" />
          </div>
        </div>

      </div>
    </>
  )
}

export default Adivsory