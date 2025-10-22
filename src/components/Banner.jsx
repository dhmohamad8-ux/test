import React from 'react'
import {FaGithub , FaYoutube , FaDribbble, FaEdit} from 'react-icons/fa'
import {TypeAnimation} from 'react-type-animation'
import { motion} from 'framer-motion'
import face from './../assets/face.jpg'

export default function Banner() {
  return (
    <div id='home' className='container mx-auto text-white'>
      <div>
        <div className='sm:grid sm:grid-cols-1 md:grid md:grid-cols-2 gap-56'>
          <div>
          <motion.h1
          variants={('up',0.3)}
          initial='hidden'
          whileInView={'show'}
          viewport={{once: false , amount:0.7}}
          className='text-[36px] lg:text-[60px] font-bold mt-10 capitalize'>
            mohammad <span className='text-accent'>dahrouj</span>
          </motion.h1>
          <div>
          <div className='mb-6 text-[36px] lg:text-[60px] font-semibold '>
            <span className='mr-4'>I am a</span>
            <TypeAnimation
            sequence={[
              'Developer',
              2000,
              'Designer',
              2000,
              'Youtuber',
              2000,
            ]}
            speed={50}
            className='text-accent'
            wrapper='span'
            repeat={Infinity}
            />
            </div>
            <p className='opacity-50'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Esse porro perferendis quae obcaecati. Quidem quaerat porro cum eaque. Similique veritatis</p>
            <div class="flex flex-row justify-around m-7">
              <button class="btn hover:bg-gradient-to-r from-cyan-600 to-accent text-stone-400 font-semibold text-xl px-5 py-2 rounded-3xl">Contect me</button>
              <button class="text-2xl font-semibold text-accent hover:text-cyan-300">My Portfolio</button>
            </div>
          </div>
          </div>
          <div>
            <img src={face} className='w-[350px] h-[350px] rounded-full mt-14'></img>
          </div>
        </div>
      </div>
    </div>
  )
}
