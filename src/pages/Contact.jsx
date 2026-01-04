import React from 'react'
import { useParams } from 'react-router-dom'

const Contact = () => {
    let param = useParams()
  return (
    <div>
             <div className='Contact flex flex-col justify-center items-center h-170 text-center'>
        <h1 className='text-7xl font-bold text-emerald-800'>Do you Want info about this topic {param.id}</h1>
        <h2 className='text-2xl font-bold text-emerald-800'>then contact on this Number - 909090909090</h2>
    </div>
    </div>
  )
}

export default Contact
