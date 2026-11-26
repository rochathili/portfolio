import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'


function App() {
  const [count, setCount] = useState(0)

  return (
   <main className='min-h-screen bg-slate-50 flex items-center justify-center p-6'>
    <h1 className='text-3xl font-bold text-indigo-600'>
      Olá, React!
    </h1>
   </main>
  )
}

export default App
