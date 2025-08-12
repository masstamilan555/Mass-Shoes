import React from 'react'
import { offer } from '../assets/images'
import { arrowRight } from '../assets/icons'
import Button from '../components/Button'

const Specialoffer = () => {
  return (
    <section className='flex justify-wrap items-center max-xl:flex-col-reverse gap-10 max-container'>
      <div className="flex-1">
        <img src={offer} alt="" width={773} height={687} className='object-contain w-full' />
      </div>
      <div className="flex flex-1 flex-col">
        <h2 className='font-palanquin capitalize text-4xl font-bold'>
  
              <br />
          <span className='text-coral-red inline-block '>Special </span> Offer
        </h2>
        <p className='mt-4 lg:max-w-lg info-text'>
        Don't miss out on our exclusive summer specials! Shop now and enjoy great discounts on select styles. This summer, we bring you an array of stylish and comfortable shoes at unbeatable prices. Whether you're looking for casual sneakers, elegant loafers, or sporty trainers, our special offers cover all your footwear needs. 
        </p>
        <p className='mt-6 lg:max-w-lg info-text' >Each pair in our summer collection is designed to provide superior comfort and durability, ensuring you stay stylish and comfortable all season long. Hurry, these deals won't last forever!</p>
        <div className='mt-11 flex flex-wrap gap-4'>
        <Button label="View Details" iconurl={arrowRight} />
        <Button label="Learn More" backgroundColor="bg-white" borderColor="border-slate-gray" textColor="text-slate-gray"/>
        </div>
      </div>
    </section>
  )
}

export default Specialoffer