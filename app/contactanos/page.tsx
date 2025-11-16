import Header from '@/componets/header'
import React from 'react'

const page = () => {
  return (
     <main className="container-main">
        <div className="header-fanstasma"></div>
        <Header></Header>
        <div className='container-contactanos'>
                
                <form className='container-contactanos-form' action="">
                    <h1 className='container-contactanos-title'>¡ Contactanos !</h1>
                    <input type="text" placeholder='Nombre y apellidos'/>
                    <input type="email" placeholder='Email' />
                    <input type="number" placeholder='Número de celular' />
                    <input type="text"  placeholder='País'/>
                    <input type="text" placeholder='Comentario' />
                    <button>
                        Enviar
                    </button>
                </form>
        </div>
     </main>
  )
}

export default page
