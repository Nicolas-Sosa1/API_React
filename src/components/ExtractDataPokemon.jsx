import axios from "axios"
import { useState, useEffect } from 'react'

const ExtractDataPokemon= ({setListPokemon})=>{

    const [pokename, setpokename]= useState("")
    const getData=()=>{
        const URL = `https://pokeapi.co/api/v2/pokemon/${pokename}`
        axios(URL).then(
            response=>{
                setListPokemon(response.data.sprites.other.home.front_default)
                console.log(response)
            }

        ).catch(
            (e)=>{
                console.log(e)
            }

        ).finally(
            ()=> console.log("Terminado")
        )

    }

    useEffect(()=>{
        console.log("El imput cambio")

    },[pokename])


    return(
        <div>
            <input type="text" name="pokename" id="pokename" value={pokename} onChange={(e)=> setpokename(e.target.value)}/>
            <button onClick={getData}>Mostrar Pokemon</button>
        </div>

    )
}
export default ExtractDataPokemon