import { useEffect, useState } from "react";
import "./header.css";
function Header() {
  const [showModal, setShowModal] = useState(false);
  const [theme,setTheme]=useState<string|null>(localStorage.getItem("currntMode") ??"dark" )
  useEffect(()=>{
    if(theme==="light"){
      document.body.classList.remove("dark")
      document.body.classList.add("light")
    }else{
      document.body.classList.remove("light")
      document.body.classList.add("dark")
    }
     
  },[theme])
  return (
    <header className="flex">
      <button className="menu icon-menu1 flex" onClick={() => setShowModal(true)}/>
      <div />
      <nav>
        <ul className="flex">
          <li>
            <a href="">About</a>
          </li>
          <li>
            <a href="">Artiles</a>
          </li>
          <li>
            <a href="">Projects</a>
          </li>
          <li>
            <a href="">Speaking</a>
          </li>
          <li>
            <a href="">Contact</a>
          </li>
        </ul>
      </nav>
      <button onClick={()=>{
        localStorage.setItem("currntMode",theme==="dark"?"light":"dark")
        setTheme(localStorage.getItem("currntMode"))
      }} className="mode flex">
        {localStorage.getItem("currntMode") ==="dark"  ? <span className="icon-moon-o"></span> :<span className="icon-sun"></span>}
      </button>
      {showModal && (
        <div className="fixed">
          <ul className="modal">
            <li>
              <button className="icon-close" onClick={()=>setShowModal(false)}/>
            </li>

            <li>
              <a href="">About</a>
            </li>
            <li>
              <a href="">Artiles</a>
            </li>
            <li>
              <a href="">Projects</a>
            </li>
            <li>
              <a href="">Speaking</a>
            </li>
            <li>
              <a href="">Contact</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;
