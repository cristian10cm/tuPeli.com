import { movie } from "@/types/type"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

const usePelicula = () => {
        const [pelicula,setPelicula] = useState<movie>()
        const [load,setLoad] = useState<boolean>(false)
        const params = useParams()
        const id = params.id
        const getPelicula =async ()=>{
            
                setLoad(true)
                try{
                    const pet = await fetch(`https://api.jikan.moe/v4/anime/${id}`)
                    const res = await pet.json()
                    setPelicula(res.data)
                }catch(err){
                        console.log('No se pudo traer la pelicula')
                }finally{
                    setLoad(false)
                }
        }
        useEffect(()=>{
            if(!id) return
                getPelicula()
        },[id])
        return{
            pelicula,
            load
        }
}

export default usePelicula
