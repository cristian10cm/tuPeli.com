
const filterGeneros = (id:number) => {
        switch(id){
            case 0 :
                return 'Aventura'
            case 1 :
                return 'Acción'
            case 2:
                return "Fantasía"
            case 4:
                return "Recomendadas"
        }
}

export default filterGeneros
