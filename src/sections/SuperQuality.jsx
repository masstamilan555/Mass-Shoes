import React from 'react'
import Button from '../components/Button'
import { arrowRight } from '../assets/icons'
import { shoe8 } from '../assets/images'

const SuperQuality = () => {
  return (
    <section id='about-us'className='flex justify-between items-center max-lg:flex-col gap-10 w-full max-container' >
      <div className="flex flex-1 flex-col">
        <h2 className='font-palanquin capitalize text-4xl font-bold'>
  We Provide You
              <br />
          <span className='text-coral-red inline-block mt-3'>Super Quality </span> Shoes
        </h2>
        <p className='mt-4 lg:max-w-lg info-text'>
         Experience the perfect blend of quality, style, and comfort with our range of shoes. Each pair is crafted to meet the highest standards, ensuring durability and satisfaction. At Mass Shoes, we believe that quality footwear is essential for both comfort and fashion. That’s why we use only the finest materials and innovative designs to create shoes that look great and feel even better.
        </p>
        <p className='mt-6 lg:max-w-lg info-text' >Join our community of satisfied customers who trust us for their footwear needs. Discover the difference that quality makes with our exceptional range of shoes.</p>
        <div className='mt-11'>
        <Button label="Shop Now" iconurl={arrowRight} />

        </div>
      </div>
      <div className='flex-1 flex justify-center items-center'>
          <img src={shoe8} alt="" height={572} width={522} className='object-contain' />
      </div>

    </section>
  )
}

export default SuperQuality