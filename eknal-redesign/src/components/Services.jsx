import solutions from "../assets/solutions.png"

function Services(){

return(

<section className="section">

<h2 className="title">
Innovative IT Solutions
</h2>

<div className="services">

<div className="card">
<img src={solutions}/>
<h3>Cloud Solutions</h3>
</div>

<div className="card">
<img src={solutions}/>
<h3>Software Development</h3>
</div>

<div className="card">
<img src={solutions}/>
<h3>Data Analytics</h3>
</div>

<div className="card">
<img src={solutions}/>
<h3>Cyber Security</h3>
</div>

</div>

</section>

)

}

export default Services