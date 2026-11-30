import { useState } from 'react'
import './App.css'
import Button from './components/Button'
import Image from './components/img1'
import reactLogo from './assets/reactLogo.png'
import webDev from './assets/webDev.png'

function App() {
  const [mostraReact, setMostraReact] = useState(true)
  const [mostraDev, setMostraDev] = useState(true)

  return (
    <>
      <Button>Sono un button</Button>

      {mostraReact && (
        <Image Imagine1={reactLogo} logoiniziale="Logo React" />
      )}
      <button onClick={() => setMostraReact(!mostraReact)}>
        Sono un button collegato alle immagini
      </button>

      {mostraDev && (
        <Image Imagine1={webDev} logoiniziale="Sviluppatore web" />
      )}
      <button onClick={() => setMostraDev(!mostraDev)}>
        Sono un button collegato alle immagini
      </button>

      <Button>Sono un nuovo button, sto altrove</Button>
    </>
  )
}

export default App