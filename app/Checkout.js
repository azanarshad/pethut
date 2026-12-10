import CheckoutInternalContent from '@/components/CheckoutInternalContent'
import Choose from '@/components/Choose'
import Footer from '@/components/Footer'
import Multibanner from '@/components/Multibanner'
import Navbar from '@/components/Navbar'
import Notification from '@/components/Notification'
import React from 'react'

export default function Checkout() {
  return (
    <div>
       <Notification/>
       <Navbar/>
       <Choose/>
       <Multibanner title={'Checkout'} subtitle={'Dog Food / Dry Dog Food / Checkout'}/>
       <CheckoutInternalContent/>
       <div className='mt-8'>
           <Footer/>
       </div>
    </div>
  )
}
