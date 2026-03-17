import why from "../assets/why.png"

function WhyChoose(){

return(

<section className="section">

<div className="grid">

<div>

<h2 className="title">
Why Choose Us
</h2>

<ul className="why-list">

<li>Expertise in Modern Technologies</li>
<li>Tailored Solutions</li>
<li>End-to-End Security</li>
<li>Dedicated Support</li>

</ul>

</div>

<div>

<img src={why} className="why-img"/>

</div>

</div>

</section>

)

}

export default WhyChoose