'use client'
import CardPelicula from './card-pelicula'
import usePeliculas from '@/hooks/usePeliculas'
import filterGeneros from '@/utils/filter-geners'
import { movie } from '@/types/type'
import { memo } from 'react'
type ID = { id: number,peliculas:movie[] }
const PeliculasList = ({id,peliculas}:ID) => {

  return (
    <div className='container-peliculas-list'>
      
            <div className='container-peliculas-list-geners'>
                <p>{filterGeneros(id)}</p>
                <div className='peliculas-list-items scroll-class'>
                    {
                         peliculas.map((pel)=>{
                         return <CardPelicula key={pel.mal_id} data={pel} />
                    })
                }
            </div> 
            </div>
            </div>
  )
}

export default memo(PeliculasList);
