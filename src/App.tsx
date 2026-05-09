import { useEffect, useState } from "react"
import Contact from "./components/contact/Contact"
import Footer from "./components/footer/Footer"
import Header from "./components/header/Header"
import Hero from "./components/hero/Hero"
import MainContent from "./components/main/MainContent"

function App() {
  const [showScroll,setShowScroll] = useState(false)
useEffect(()=>{
  window.addEventListener("scroll",()=>{
    console.log(window.scrollY)
    if(window.scrollY > 300){
      setShowScroll(true)
    }else{
      setShowScroll(false)
    }
  })

  },[])


  return (
    <div id="up" className="container">
      <Header  />
      
      <Hero />
      <div className="divider"/>
      <MainContent />
      <div className="divider"/>
      <Contact />
      <div className="divider"/>
      <Footer />
      <a href="#up" style={{transition:"1s",opacity:showScroll?1:0}}>
<button className="scroll2Top icon-arrow-circle-up"></button> 
      </a>
      
    </div>
  )
}

export default App
