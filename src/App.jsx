
import { useState } from 'react'
import './App.css'
import ExtractDataRickMorty from './components/ExtractDataRickMorty'
import ExtractDataPokemon from './components/ExtractDataPokemon'
import ExtractDataGitHub from './components/ExtractDataGitHub'

function App() {
  const [list, setList]=useState([])
  const [listPokemon, setListPokemon]=useState("")
  const [userGitHub, setUserGitHub]=useState("")

  return (
    <>
    <h1>APIs & Fetch</h1>
    <p>API Rick and Morty</p>
    <ExtractDataRickMorty setList={setList}/>
    {list.map((character, index)=> <img src={character.image} alt={character.name} key={index}/>)}
    <p>Api Pokemon</p>
    <ExtractDataPokemon setListPokemon={setListPokemon} />
    <img src={listPokemon} alt={listPokemon}/>
    <p>GitHub API</p>
    <ExtractDataGitHub setUserGitHub={setUserGitHub}/>
    <img src={userGitHub} alt={userGitHub} />
    </>
  )
}

export default App