import React from 'react'

export default function header() {
  return (
    <div className='px-10'>
    <div className='py-8 flex justify-between items-center '>
      <h1 className='text-4xl font-secondary text-white capitalize'><span className='text-fuchsia-500 block'>mohammad</span>
      dahrouj
      </h1>
      <button className='btn hover:bg-gradient-to-r from-cyan-600 to-accent text-stone-400 font-semibold text-xl p-3 rounded-3xl'>work with me</button>
    </div>
    </div>
  )
}
