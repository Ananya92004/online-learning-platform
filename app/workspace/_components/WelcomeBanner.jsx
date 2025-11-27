import Image from 'next/image'
import React from 'react'

function WelcomeBanner() {
  return (
    <div className='flex items-center gap-5 p-5 bg-[#4a70e3] text-white rounded-2xl'>
        <Image src={'/laptop.png'} alt='laptop' width={80} height={80} />
    <div >
        <h2 className='font-bold text-3xl'>Welcome to Learners</h2>
        <p className='text-lg'>Create, Learn and Explore your Interests</p>
    </div>
    </div>
  )
}

export default WelcomeBanner