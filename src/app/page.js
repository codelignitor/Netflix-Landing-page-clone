import React from 'react'

import Nav from '@/components/Nav';
import Trend from '@/components/Trend';
import Reasons from '@/components/Reasons';
import Subscription from '@/components/Subscription';
import Footer from '@/components/footer';



function Home() {
  return (
      <div>
      <div className="bg-[url('/images/bgimg.jpg')] bg-cover] bg-black/55 opacity-65 bg-center bg-no-repeat h-screen">
        <div>       
          <Nav/>
        </div>
      </div>
      <main className="p-7 text-white items-center">
        <div className=''>
          <Trend/>
          <Reasons/>
          <Subscription/>
          <Footer/>
      </div>
    </main>
    </div>
  )
}

export default Home
