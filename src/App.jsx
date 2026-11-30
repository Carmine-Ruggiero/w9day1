import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Button from './components/Button'
import Image from './components/img1'

function App() {


  return (
    <>

      <Button >
        Il primo bottone
      </Button>
<Image Imagine1={Image}></Image>

      <Button >
        Il secondo bottone
      </Button>
    </>
  )
}

export default App
