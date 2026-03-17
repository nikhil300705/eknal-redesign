import {useState} from "react"

import hero1 from "../assets/hero1.png"
import hero2 from "../assets/hero2.png"
import hero3 from "../assets/hero3.png"

function Hero(){

const images=[hero1,hero2,hero3]

const[index,setIndex]=useState(0)

const next=()=>{
setIndex((index+1)%images.length)
}

const prev=()=>{
setIndex((index-1+images.length)%images.length)
}

return(

<section className="hero">

<div className="hero-text">

<h1>
Transforming Ideas into Digital Solutions
</h1>

<p>
At Eknal Technologies, we specialize in delivering cutting-edge tech
solutions tailored to your business needs.
Whether you need a custom website, web application,
or API development, we ensure innovation,
efficiency, and scalability.
</p>

<div className="buttons">

<button className="btn primary">
Explore Now
</button>

<button className="btn outline">
Contact Us
</button>

</div>

</div>

<div className="hero-image">

<button className="arrow left" onClick={prev}>
❮
</button>

<div className="hero-frame">
<img src={images[index]} />
</div>

<button className="arrow right" onClick={next}>
❯
</button>

</div>

</section>

)

}

export default Hero