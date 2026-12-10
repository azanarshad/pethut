import Choose from '@/components/Choose'
import Footer from '@/components/Footer'
import HutpassContent from '@/components/HutpassContent'
import Multibanner from '@/components/Multibanner'
import Navbar from '@/components/Navbar'
import Notification from '@/components/Notification'
import Questions from '@/components/Questions'
import React from 'react'

export default function Hutpass() {
  return (
    <div>
        <Notification/>
        <Navbar/>
        <Choose/>
        <Multibanner title={'Hutpass'} subtitle={'Home / Hutpass'}/>
        <HutpassContent/>
        <Questions/>
        <div className='mt-8'>
           <Footer/>
        </div>
    </div> 
  )
}
