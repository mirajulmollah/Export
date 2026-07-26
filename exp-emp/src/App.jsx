
// ##########################################App.jsx######################################################################


import { useState } from 'react'
import {Header,Card} from './Header'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Header/>
     <Card/>
    </>
  )
}

export default App
