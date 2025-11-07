import { useState } from 'react'
import './App.css'

import poster_arc_reze from './assets/poster_arc_reze.jpg'
import reze_stp from './assets/reze_stp.jpg'
import AlteraDados from './components/AlteraDados'
import ListRender from './components/ListRender'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <div>
            {/*Imagem adicionada por public */}

            <img src="/chainsaw_man.jpg" alt="Arte oficial do trio principal Aki, Power e Denji."/>
            <img src="/denji_reze.jpg" alt="Denji e Reze no trabalho dela."/>
           {/* <img src="/denji_and_power.jpg" alt="Denji e Power"/> */}

            {/*Imagem adicionada por assets */}
            
            <img src={poster_arc_reze} alt="Arte de divulgação do filme."/>
            <img src={reze_stp} alt="Arte de divulgação do filme."/>
            <AlteraDados/>
            <ListRender/>
      </div>
     
    </>
  )
}

export default App
