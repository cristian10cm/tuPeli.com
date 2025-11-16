'use client'
import  { useState } from 'react'
import Link from 'next/link'
import { BiHome, BiLogIn, BiPhone } from 'react-icons/bi'
import Login from './login'
const Header = () => {
  const [open,setOpen] = useState<boolean>(false)
  return (
      <>
            <div className='header-peliculas'>
            <Link href={'/'}><img src="/logo.png" alt="Logo de la pagina" /></Link>
            <div className='header-peliculas-links'>
              <Link  className='link' href={'/'} >
                <button className=''><BiHome className='button-icon'></BiHome> <span className='span-header'>Inicio</span></button>
              </Link>
              <Link className='link' href={'/contactanos'}>
                 <button><BiPhone className='button-icon'></BiPhone> <span className='span-header'>Contactanos</span></button>
              </Link>
              <Link className='link' href={'#'} onClick={()=>setOpen(true)}>
                 <button><BiLogIn className='button-icon'></BiLogIn> <span className='span-header'>Iniciar sesión</span></button>
              </Link>
            </div>
              
            </div>
            <Login onClose={()=>setOpen(false)} open={open}></Login> 
      </>
    
  )
}

export default Header
