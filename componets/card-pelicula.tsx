import { movie } from '@/types/type'
import Link from 'next/link'
import React from 'react'

const CardPelicula= ({data}:{data:movie}) => {
  return (
    <Link href={`/pelicula/${data.mal_id}`} className='card'>
        <img src={data?.images?.jpg?.image_url || ''} alt={`Imagen de la pelicula ${data.title}`} />
    </Link>
  )
}

export default CardPelicula
