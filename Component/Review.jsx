import { useState } from 'react';
import pic1 from '../assets/User/pic1.jpg'
import pic2 from '../assets/User/pic2.jpg'
import pic3 from '../assets/User/pic3.jpg'

const Review = () => {
  const [ActiveState, setActiveState] = useState('user1')
  console.log("refresh the content");


  const contentData = {
    user1: {
      name: "Taylor M",
      description: "Managing my taxes as a freelancer used to be overwhelming, but Noble Finance made it effortless.",
      age: 25,
      picture: pic1,
      pofession:"Graphic-Designer"
    },
    user2: {
      name: "Markus N",
      description: "From invoicing to tax prep, Noble Finance has been a game-changer for my freelance business.",
      age: 31,
      picture: pic2,
      profession:"Commercial-Photographer"
    },
    user3: {
      name: "Margaret L",
      description: 'I used to worry about missing deductions, but with Noble Finance, I know Im maximizing my savings',
      age: 36,
      picture: pic3,
      profession: "Stylish"
    }
  };
  return (<>
    <div className='h-screen flex justify-center items-center'>
      <div className='h-[75%] w-[75%]  flex gap-20 flex-col'>

        <div className='text-center text-5xl font-normal font-sans tracking-tighter'>
          <h1 className='text-context'>
            Hear From Our Happy Clients
          </h1>
        </div>

        <div className='h-full bg-white flex gap-20'>
          <div className='h-full w-[30%] text-context border-white'>

            <button onClick={() => { setActiveState('user1') }}
              className={`h-[33%] w-full rounded-xl flex justify-center items-center ${ActiveState === 'user1' ? 'bg-context text-white border-white' : 'bg-white text-context border-context'} `}>
              <div className='w-[70%] border-t-1'>
                <p className='pt-3 text-sm'>Graphic Designer</p>
                <p className='pt-1 text-xs'>Ontario, Canada</p>
              </div>
            </button>


            <button onClick={() => { setActiveState('user2') }}
              className={`h-[33%] w-full rounded-xl flex justify-center items-center ${ActiveState === 'user2' ? 'bg-context text-white border-white' : 'bg-white text-context border-context'} `}>
              <div className='w-[70%] border-t-1'>
                <p className=' pt-3 text-sm '>Commercial Photographer</p>
                <p className='pt-1 text-xs'>Ontario, Canada</p>
              </div>
            </button>

            <button onClick={() => { setActiveState('user3') }}
              className={`h-[33%] w-full rounded-xl flex justify-center items-center ${ActiveState === 'user3' ? 'bg-context text-white border-white' : 'bg-white text-context border-context'} `}>
              <div className='w-[70%] border-t-1'>
                <p className=' pt-3 text-sm '>Stylist</p>
                <p className='pt-1 text-xs'> Austin, texas</p>
              </div>
            </button>


          </div>
          <div className='h-full w-[65%] border-l-1 border-context'>
            <div className='pl-10'>
              <p className='text-2xl text-context '> "{contentData[ActiveState].description}"</p>
              <div className='flex pt-6 gap-6 text-context'>
                <img src={contentData[ActiveState].picture} alt={contentData[ActiveState].title} 
                className='h-12 w-12 rounded-xl'/>
                <p className='pt-2 text-xs'>{contentData[ActiveState].name}, {contentData[ActiveState].age} years old</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div >
    </>
  )
}

export default Review