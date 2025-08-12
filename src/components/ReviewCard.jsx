import React from 'react'
import { star } from '../assets/icons'

const ReviewCard = (imgURL , customerName,rating,feedback) => {
  return (
    <div className='flex justify-center items-center flex-col'>
      <img src={imgURL.imgURL} alt="customer" className='rounded-full object-cover w-[120px] h-[120px]'/>
      <h3 className='mt-1 text-center font-palanquin text-3xl font-bold'>{imgURL.customerName}</h3>
      <div className='mt-3 flex justify-center items-center gap-2.5'>
        <img src={star} alt="" width={24} height={24} />
        <p className='text-xl font-montserrat text-slate-gray'>({imgURL.rating})</p>
      </div>
      <p  className='mt-6 max-w-sm text-center info-text '>{imgURL.feedback}</p>
    </div>
  )
}

export default ReviewCard