import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Characters from './Charakters/Characters'

function App() {
  const [accounts, setAccaunts] = useState(false)

  function accauntsUser() {
    setAccaunts(!accounts)
  }

  return (
    <>
      <div className='usersRickAndMorty'>
        <button className='ButtonInfo' onClick={accauntsUser}>
          {accounts ? "Скрыть персонажей" : "Показать персонажей"}</button>
        {accounts && <Characters/>}
      </div>
    </>
  )
}

export default App
