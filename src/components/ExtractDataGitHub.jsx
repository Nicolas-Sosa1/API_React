import axios from "axios"
import { useState } from "react"

const ExtractDataGitHub =({setUserGitHub})=>{

    const [username, setUsername]= useState("")

    const getDataGitHub = async ()=>{
        const URL = `https://api.github.com/users/${username}`

        axios(URL).then(
            response =>{
                setUserGitHub(response.data.avatar_url)
                console.log()
            }
        ).catch(
            (e)=>{
                console.log(e)
            }

        ).finally(
            ()=>{
                console.log("Termine")
            }

        )


        
    }

    return(
        <div>
            <input type="text" name="username" id="username" value={username} onChange={(e)=> setUsername(e.target.value)}/>
            <button onClick={getDataGitHub}>Mostrar Persona</button>
        </div>

    )
}

export default ExtractDataGitHub