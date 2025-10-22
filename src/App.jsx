import React from 'react'
import Header from './components/Header'
import Banner from './components/Banner'
import Nav from './components/Nav'
import About from './components/About'
import Services from './components/Services'
import Work from './components/Work'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className='bg-gradient-to-t from-fuchsia-900 to-purple-950 h-full'>
      <Header/>
      <Banner/>
      <Nav/>
      <About/>
      <Services/>
      <Work/>
      <Contact/>
    </div>
  )
}
