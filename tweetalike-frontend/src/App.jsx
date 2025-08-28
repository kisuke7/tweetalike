import Navbar from "./components/navbar"
import MiddleSec from "./components/middleSec"
import Footer from "./components/footer"

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow pb-30">
        <MiddleSec />
      </div>
      <Footer />
    </div>
  )
}

export default App
