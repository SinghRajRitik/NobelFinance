import React from 'react'
import building from '../assets/Building.jpg'

const BackFin = () => {
  return (<div className='h-[90vh] w-screen overflow-hidden'>
        <img src={building} alt="building" className="h-full w-full object-cover object-center"/>
        </div>
  )
}

export default BackFin