import { Suspense, useState } from 'react'
import './App.css'
import Banner from './Components/Banner/Banner'
import Navbar from './Components/Navbar/Navbar'
import Players from './Components/Players/Players'
import Loading from './Components/Loading/Loading'
import { ToastContainer } from 'react-toastify'


const fetchPlayers = async() => {
  const res = await fetch('/playerData.json')
  return res.json()
}

function App() {
 const playerPromise = fetchPlayers()
 const [coins, setCoins] = useState(50000)

  return (
   <>
         <Navbar coins={coins}></Navbar>
         <Banner></Banner>
         <Suspense fallback={<Loading></Loading>}>
            <Players playerPromise={playerPromise} coins={coins} setCoins={setCoins}></Players>
         </Suspense>

          {/* for React-toastify  */}
         <ToastContainer />
   </>
  )
}

export default App
