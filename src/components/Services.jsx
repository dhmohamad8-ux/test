import React from 'react'
import {BsArrowUpRight} from 'react-icons/bs'
import { motion } from 'framer-motion' 
import man from './../assets/man.jpg'
export default function Services() {
  return (
    <div id='services' className='container mx-auto text-white pt-20 '>
      <div className='grid md:grid-cols-2 grid-cols-1 md:gap-8'>
        {/*....img....*/}
        <div>
          <h1 className='uppercase text-3xl text-accent font-secondary pb-5'>WHAT I DO</h1>
          <p className='text-2xl font-bold pb-5'>I'm a Freelance Front-end Developer with over 5 years of experience.</p>
          <button class="btn hover:bg-gradient-to-r from-cyan-600 to-accent text-stone-400 font-semibold text-xl px-5 py-2 rounded-3xl">See my work</button>
          <img className='w-[350px] h-[350px] rounded-2xl mt-6 md:ml12 mb-10' src={man}></img>
        </div>
        {/*....text2....*/}
        <div>
          <div className='flex md:gap-12 border-b border-white/20 mb-[25px] h-[120px]'>
            <div>
            <h1 className='text-xl font-secondary pb-3'>UI/UX Design</h1>
            <p className='opacity-55 text-sm'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel non, in dolorum eum autem magnam debitis </p>
            </div>
            <div className='flex flex-col gap-8 items-end'>
            <a href='#'><BsArrowUpRight className='w-[30px] h-[30px] btn rounded-full p-2 hover:bg-gradient-to-r from-cyan-600 to-accent'/></a>
            <a className='text-fuchsia-500 hover:text-cyan-300 w-[85px] ' href='#'> Learn more</a>
            </div>
          </div>
          <div className='flex md:gap-12 border-b border-white/20 mb-[25px] h-[120px]'>
            <div>
            <h1 className='text-xl font-secondary pb-3'>Development</h1>
            <p className='opacity-55 text-sm'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel non, in dolorum eum autem magnam debitis </p>
            </div>
            <div className='flex flex-col gap-8 items-end'>
            <a href='#'><BsArrowUpRight className='w-[30px] h-[30px] btn rounded-full p-2 hover:bg-gradient-to-r from-cyan-600 to-accent'/></a>
            <a className='text-fuchsia-500 hover:text-cyan-300 w-[85px] ' href='#'> Learn more</a>
            </div>
          </div>
          <div className='flex md:gap-12 border-b border-white/20 mb-[25px] h-[120px]'>
            <div>
            <h1 className='text-xl font-secondary pb-3'>Digital Markiting</h1>
            <p className='opacity-55 text-sm'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel non, in dolorum eum autem magnam debitis </p>
            </div>
            <div className='flex flex-col gap-8 items-end'>
            <a href='#'><BsArrowUpRight className='w-[30px] h-[30px] btn rounded-full p-2 hover:bg-gradient-to-r from-cyan-600 to-accent'/></a>
            <a className='text-fuchsia-500 hover:text-cyan-300 w-[85px] ' href='#'> Learn more</a>
            </div>
          </div>
          <div className='flex md:gap-12 border-b border-white/20 mb-[25px] h-[120px]'>
            <div>
            <h1 className='text-xl font-secondary pb-5'>Product Branding</h1>
            <p className='opacity-55 text-sm'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel non, in dolorum eum autem magnam debitis </p>
            </div>
            <div className='flex flex-col gap-8 items-end'>
            <a href='#'><BsArrowUpRight className='w-[30px] h-[30px] btn rounded-full p-2 hover:bg-gradient-to-r from-cyan-600 to-accent'/></a>
            <a className='text-fuchsia-500 hover:text-cyan-300 w-[85px] ' href='#'> Learn more</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
