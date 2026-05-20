import React from 'react'
import Categories from '../components/Categories'
import BestSeller from '../components/BestSeller'
import BottomBanner from '../components/BottomBanner'
import NewsLetter from '../components/NewsLetter'
import ProjectFeatures from '../components/ProjectFeatures'

const Home = () => {
  return (
    <div className=''>
      {/* <MainBanner /> */}
      <Categories />
      <ProjectFeatures />
      <BestSeller />
      <BottomBanner/>
      <NewsLetter />
    </div>
  )
}

export default Home
