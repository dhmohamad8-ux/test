import React from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <div id='contact' className='py-16 pb-32'>
      <div className='container mx-auto flex flex-col lg:flex-row'>
        <div className='flex-1 pt-14'>
          <h4 className='text-2xl uppercase text-accent font-medium mb-2 tracking-wide'>Get in touch</h4>
          <h2 className='text-[45px] lg:text-[90px] leading-none mt-9 text-white'>Let's work <br/> together!
          </h2>
        </div>

        <from className='flex-1 border rounded-2xl flex flex-col gap-y-6 pb-24 p-6 items-start'>
          <input className='bg-transparent border-b py-3 outline-none text-white placeholder:text-white w-full focus:border-accent translate-all' type='text' placeholder='Your Name'/>
          <input className='bg-transparent border-b py-3 outline-none text-white placeholder:text-white w-full focus:border-accent translate-all' type='text' placeholder='Your Email'/>
          <textarea
          className='bg-transparent border-b py-12 outline-none text-white placeholder:text-white w-full focus:border-accent translate-all resize-none mb-12'
          placeholder='Your Message'>
          </textarea>
          <button className='btn hover:bg-gradient-to-r from-cyan-600 to-accent text-stone-400 font-semibold text-xl px-5 py-2 rounded-3xl'>send message</button>
        </from>
      </div>
    </div>
  )
}
