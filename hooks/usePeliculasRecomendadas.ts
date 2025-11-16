import { movie } from '@/types/type'
import { useEffect, useState } from 'react'

const usePeliculasRecomendas = () => {
  const [peliculasList, setPeliculasList] = useState<movie[]>([]) 
  const [loading, setLoad] = useState(false)
  const getMovies = async () => {
    setLoad(true)
    try {
        const res = await fetch(`https://api.jikan.moe/v4/anime?genres=${9}&limit=10`)
        const data = await res.json()
        setPeliculasList(data.data)
    }catch(error) {
      console.error(error)
    } finally {
      setLoad(false)
    }
  
    }
      useEffect(() => {
    getMovies()
  }, [])

  return { peliculasList, loading }
}

export default usePeliculasRecomendas
