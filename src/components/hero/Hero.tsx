import './hero.css'
import Lottie from "lottie-react";

import dev from "./../../../src/animation/developer.json";

function Hero() {
  return (
    <section className='hero flex'>
      <div className='left-section'>
        <div className='parent-avatar flex'>
          <img src='./1576427227617-modified.png' className='avataer' alt=''/>
          <div className='icon-verified'></div>
        </div>
        <h1 className='title'>Software designer ,founder ,and amatuer astronaut</h1>
        <p className='sub-title'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Esse accusamus eaque assumenda velit rem consequuntur assumenda velit rem consequuntur .</p>
        <div className="icons flex">
          <div className="icon icon-twitter"></div>
          <div className="icon icon-instagram"></div>
          <div className="icon icon-github"></div>
          <div className="icon icon-linkedin"></div>
        </div>
      </div>
      <div className='left-section animation'>
      <Lottie style={{height:350}}  animationData={dev} />
        
      </div>
    </section>
  )
}

export default Hero