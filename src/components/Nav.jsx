import React from 'react'
import {BiClipboard, BiHomeAlt, BiUser} from 'react-icons/bi'
import {Link} from 'react-scroll'
import { BsClipboardData , BsBriefcase, BsChatSquare} from 'react-icons/bs'
export default function Nav() {
  return (
    <nav className='fixed bottom-2 lg:bottom-8 w-full overflow-hidden z-50'>
    <div className='container mx-auto'>
      <div className='w-full bg-black/20 h-[96px] backdrop-blur-2xl rounded-full max-w-[460px] mx-auto px-5 flex justify-between items-center text-2xl text-white/50'>
      <Link to='home'
      activeClass='active'
      smooth={true}
      spy={true}
      offset={-200}
       className='cursor-pointer w-[60px] h-[60px] flex items-center justify-center hover:bg-gradient-to-tl from-cyan-500  to-pink-500 to-75%  hover:rounded-full'>
      <BiHomeAlt/>
      </Link>
      <Link to='about'
          activeClass='active'
          smooth={true}
          spy={true}
      className='cursor-pointer w-[60px] h-[60px] flex items-center justify-center hover:bg-gradient-to-tl from-cyan-500  to-pink-500 to-75%  hover:rounded-full'>
      <BiUser/>
      </Link>
      <Link to='services' 
          activeClass='active'
          smooth={true}
          spy={true}
      className='cursor-pointer w-[60px] h-[60px] flex items-center justify-center hover:bg-gradient-to-tl from-cyan-500  to-pink-500 to-75%  hover:rounded-full'>
      <BsClipboardData/>
      </Link>
      <Link to='work' 
          activeClass='active'
          smooth={true}
          spy={true}
      className='cursor-pointer w-[60px] h-[60px] flex items-center justify-center hover:bg-gradient-to-tl from-cyan-500  to-pink-500 to-75%  hover:rounded-full'>
      <BsBriefcase/>
      </Link>
      <Link to='contact'
          activeClass='active'
          smooth={true}
          spy={true}
      className='cursor-pointer w-[60px] h-[60px] flex items-center justify-center hover:bg-gradient-to-tl from-cyan-500  to-pink-500 to-75%  hover:rounded-full'>
      <BsChatSquare/>
      </Link>
      </div>
    </div>
    </nav>
  )
}
