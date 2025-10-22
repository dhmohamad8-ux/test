import React from 'react'
import portrait from './../assets/portrait.jpg'
import CountUp from 'react-countup'
import { motion } from 'framer-motion'
import {useInView } from 'react-intersection-observer' 
export default function About() {
  const [ref , inView] = useInView({threshold: 0.5,});
  return (
    <div id='about' ref={ref} className='container mx-auto text-white mt-24 py-9'>
      <div className='md:grid md:grid-cols-2 sm:grid sm:grid-cols-1 '>
        <img className=' md:w-[350px] md:h-[500px] w-[200px]  rounded-xl' src={portrait}></img>
        <div className='pt-7'>
          <h1 className='uppercase text-3xl text-accent font-secondary pb-5'>about me</h1>
          <h1 className='text-2xl font-bold pb-5'>I'm a Freelance Front-end Developer with over 5 years of experience. </h1>
          <p className='opacity-55'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum totam incidunt sint obcaecati veritatis molestias, temporibus reprehenderit soluta architecto </p>
          <div className='flex sm:gap-x-6 lg:gap-x-14 pt-5'>
            <div className=''>
              <div className='text-[40px] font-semibold text-accent mb-[7px]'>
                {inView ? <CountUp start={0} end={13} duration={6}/> : null}
              </div>
              <div className='font-primary text-md tracking-[2px] '>
                Years of <br/>
                Experience
              </div>
            </div>
            <div className=''>
              <div className='text-[40px] font-semibold text-accent mb-[7px]'>
                {inView ? <CountUp start={0} end={15} duration={6}/> : null}
                K+
              </div>
              <div className='font-primary text-md tracking-[2px] '>
                Projects <br/>
                Completed
              </div>
            </div>
            <div className=''>
              <div className='text-[40px] font-semibold text-accent mb-[7px]'>
                {inView ? <CountUp start={0} end={12} duration={6}/> : null}
                K+
              </div>
              <div className='font-secondary text-md tracking-[2px] '>
                Satisfies <br/>
                Clients
              </div>
            </div>
          </div>
          <div class=" sm:flex gap-10 pt-10">
              <button class="btn hover:bg-gradient-to-r from-cyan-600 to-accent text-stone-400 font-semibold text-xl px-5 py-2 rounded-3xl">Contect me</button>
              <button class="text-2xl font-semibold text-accent hover:text-cyan-300">My Portfolio</button>
            </div>
        </div>
      </div>
    </div>
  )
}
