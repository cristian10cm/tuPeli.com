"use client"

import Header from "@/componets/header"
import Load from "@/componets/load"
import PeliculasList from "@/componets/peliculas-list";
import usePelicula from "@/hooks/usePelicula"
import usePeliculasRecomendas from "@/hooks/usePeliculasRecomendadas";
import { FaHeart,FaPlay,FaStar  } from "react-icons/fa";
import { RiTimer2Fill } from "react-icons/ri";


const page = () => {
  const {pelicula,load} = usePelicula()
   const {peliculasList,loading} = usePeliculasRecomendas()
  return (
       <main className="container-main">
        <div className="header-fanstasma"></div>
        <Header></Header>
        {
            load ?  
            <Load></Load> :
            <div className="pelicula-selected">
                <img className="pelicula-selected-img" src={pelicula?.images.jpg.image_url} alt={`Imagen del anime ${pelicula?.title}`} />
                
                <div className="pelicula-selected-info">
                    <p className="pelicula-selected-info-title">
                        {pelicula?.title}
                    </p>
                    <div className="pelicula-selected-info-items">
                        <p><FaStar></FaStar> {pelicula?.score}/10</p>
                        <p><FaHeart></FaHeart>{pelicula?.favorites}</p>
                        <p><RiTimer2Fill></RiTimer2Fill>{pelicula?.duration}</p>
                    </div>
                    <div className="pelicula-selected-info-types">
                            {
                                pelicula?.genres.map((index,k)=>{
                                    return <p key={k}>{index.name}</p>
                                })
                            }
                    </div>
                    <p className="pelicula-selected-info-description">
                        {pelicula?.synopsis}

                    </p>
                    <button className="pelicula-selected-info-btn">
                        <FaPlay></FaPlay>
                        Ver ahora
                    </button>


                </div>
            </div>
        }
        {load ? (
           <Load></Load>
            ) :
            <PeliculasList peliculas={peliculasList } id={4}/> 
        }
      </main>
  )
}

export default page
