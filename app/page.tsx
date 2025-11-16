'use client'
import Baner from "@/componets/baner";
import Header from "@/componets/header";
import Load from "@/componets/load";
import PeliculasList from "@/componets/peliculas-list";
import usePeliculas from "@/hooks/usePeliculas";
export default function Home() {
  const {peliculasList,load} = usePeliculas()

  return (
      <main className="container-main">
        <div className="header-fanstasma"></div>
        <Header></Header>
        {load ? "":<Baner></Baner>}
         {load ? (
           <Load></Load>
            ) : (
              peliculasList.map((p, id) => (
                <PeliculasList peliculas={p} id={id} key={id} />
        ))
      )}
      </main>
  );
}
