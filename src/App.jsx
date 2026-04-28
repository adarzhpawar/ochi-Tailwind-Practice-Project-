import Navbar from "./components/Navbar"
import LandingPage from "./components/LandingPage"

const App = () => {
  return (
    <div className="w-full h-screen bg-bg text-text">
        <Navbar></Navbar>
        <LandingPage></LandingPage>
    </div>
  )
}

export default App