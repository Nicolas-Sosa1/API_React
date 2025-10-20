import axios from 'axios'
import { useState, useEffect } from 'react'

const ExtractDataRickMorty = ({setList})=>{

    const getData= async ()=>{
        const URL = 'https://rickandmortyapi.com/api/character'

        //Primera forma
        /*
        const{error, setError}= useState({})
    
        try{
            const response = await axios.get(URL)
            setList(response.data.results)

        }catch(e){
            console.log(e)
            setError({e})

        }finally{
            console.log("Termine")
            
        }
        */

        //FORMA RECOMENDADA
        axios(URL).then(
            response=>{
                console.log(response)
                setList(response.data.results)
            }
        ).catch(
                (e)=>{
                    console.log(e)
                    alert("Hay un error")

                }
        ).finally(()=> console.log("Terminado"))
        
    }

    useEffect(()=>{
        console.log("Se monto el componente y se ejecuto el useEffect")
        getData()
    },[])

    return(
        <div>
            <button onClick={getData}>Mostrar</button>
            {/*error.response.data.error && <p syle= {{color:"red"}}>{error.response.data.error}</p> */}
        </div>

    )
    
}
export default ExtractDataRickMorty