import { movie } from '@/types/type'
import { useEffect, useState } from 'react'

const usePeliculas = () => {
  const generos = [2, 11, 7]
  const [peliculasList, setPeliculasList] = useState<movie[][]>([]) 
  const [load, setLoad] = useState(false)
  const getMovies = async () => {
    setLoad(true)
    try {
      const results: movie[][] = []
      for (const gn of generos) {
        const res = await fetch(`https://api.jikan.moe/v4/anime?genres=${gn}&limit=10`)
        const data = await res.json()
        if (Array.isArray(data.data)) results.push(data.data)
      }
    setTimeout(()=>{
        setPeliculasList(results)
    },100)
      
    } catch (error) {
      console.error(error)
    } finally {
      setLoad(false)
    }
  }

  useEffect(() => {
    getMovies()
  }, [])

  return { peliculasList, load }
}

export default usePeliculas
