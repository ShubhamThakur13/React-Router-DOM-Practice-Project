import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    let naviagte = useNavigate();
  return (
    <div className='homepage w-screen flex flex-col justify-between'>
        <div className="top flex flex-col pt-10 items-center gap-6">
            <h1 className='text-8xl text-center w-[70%] text-emerald-700'>Brigde the gap between data and decisions</h1>
            <p className='text-center w-[30%] text-emerald-900'>Turn disconnected data into actionable insights with AI-powered actomation</p>
        </div>


        <div className="bottom p-10 pt-35 flex justify-between">
            <div className="left flex flex-col gap-3">
                <div className="logo">
                    <h2 className='text-white '>BridgeCore<sup>Tm</sup></h2>
                </div>
                <div className="middle">
                    <p className='w-[40%] text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At impedit aliquam incidunt harum pariatur!</p>
                </div>
                <div className="bottom flex gap-3 items-cente pt-10 items-center">
                    <button className='bg-white text-black px-4 py-2 rounded-3xl' onClick={() => {
                        naviagte('/Demo')
                    }}>Book a Demo</button>
                    <p className='text-white'>Learn More</p>
                </div>
            </div>

            <div className="right flex flex-col justify-end">
                <p className='text-white'>How it Works.?</p>
            </div>
        </div>
    </div>
  )
}

export default Home
