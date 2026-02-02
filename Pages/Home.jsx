import React from 'react'
import NavBar from '../Component/NavBar'
import Hero from '../Component/Hero'
import Footer from '../Component/Footer'
import Section1 from '../Component/Section1'
import Graphic from '../Component/Graphic'
import Cards from '../Component/Cards'
import LastSection from '../Component/LastSection'
import Review from '../Component/Review'
import Tips from '../Component/Tips'
import Custom from '../Component/Custom'

const Home = () => {
  return (
    <>
    <NavBar/>
    <Hero/>
    <Section1/>
    <Cards/>
    <Review/>
    <Graphic/>
    <Tips/>
    <Custom/>
    <LastSection/>
    <Footer/>
    </>
  )
}

export default Home