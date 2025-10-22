import React from 'react'
import web from './../assets/web.jpg'
import web1 from './../assets/web1.jpg'
import web2 from './../assets/web2.jpg'
export default function Work() {
  return (
    <div id='work' className='container mx-auto text-white pt-10'>
      <div className='flex flex-col lg:flex-row gap-x-10 '>
        {/*......111....*/}
        <div className='flex-1 flex flex-col gap-y-7 mb-10 lg:mb-0'>
          <div>
            <h1 className='uppercase text-3xl text-accent font-secondary pb-7'>my latest work </h1>
            <p className='mb-7 opacity-60 max-w-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iure praesentium expedita sunt quo enim repellat similique. Odio labore aspernatur doloremque in earum maiores</p>
            <button class="btn hover:bg-gradient-to-r from-cyan-600 to-accent text-stone-400 font-semibold text-xl px-5 py-2 rounded-3xl mb-10">View all projects</button>
          </div>
          <div className='group relative overflow-hidden border-2 border-white/50 rounded-xl  lg:w-[450px] lg:h-[270px]  '>
            <div className='group-hover:bg-black/70 w-full h-full absolute z-40 transition-all duration-300'></div>
            <img src={web} className='group-hover:scale-125 transition-all duration-500 w-full h-full'></img>
            <div className='absolute -bottom-full left-12 group-hover:bottom-24 transition-all duration-500 z-50'>
              <span className='text-2xl text-accent'>UI/UX Design</span>
              </div>
            <div className='absolute -bottom-full left-12 group-hover:bottom-14 transition-all duration-700 z-50'>
              <span className='text-xl'>Ppoject Title</span>
            </div>
          </div>
        </div>
        {/*......111....*/}
        {/*....222....*/}
        <div className='flex-1 flex flex-col gap-y-7 mb-10 lg:mb-0'>
        <div className='group relative overflow-hidden border-2 border-white/50 rounded-xl  lg:w-[450px] lg:h-[270px]'>
            <div className='group-hover:bg-black/70 w-full h-full absolute z-40 transition-all duration-300'></div>
            <img src={web1} className='group-hover:scale-125 transition-all duration-500 w-full h-full'></img> 
            <div className='absolute -bottom-full left-12 group-hover:bottom-24 transition-all duration-500 z-50'>
              <span className='text-2xl text-accent'>UI/UX Design</span>
              </div>
            <div className='absolute -bottom-full left-12 group-hover:bottom-14 transition-all duration-700 z-50'>
              <span className='text-xl'>Ppoject Title</span>
            </div>
            
            </div>
            <div className='group relative overflow-hidden border-2 border-white/50 rounded-xl lg:w-[450px] lg:h-[270px]'>
            <div className='group-hover:bg-black/70 w-full h-full absolute z-40 transition-all duration-300'></div>
            <img src={web2} className='group-hover:scale-125 transition-all duration-500 w-full h-full'></img>
            <div className='absolute -bottom-full left-12 group-hover:bottom-24 transition-all duration-500 z-50'>
              <span className='text-2xl text-accent'>UI/UX Design</span>
              </div>
            <div className='absolute -bottom-full left-12 group-hover:bottom-14 transition-all duration-700 z-50'>
              <span className='text-xl'>Ppoject Title</span>
            </div>
          </div>
        </div>
        {/*....222....*/}
      </div>
    </div>
  )
}
