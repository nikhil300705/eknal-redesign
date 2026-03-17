import logo from "../assets/logo.png"

function Footer() {

return (

<>
<section className="cta-section">

<div className="cta-container">

<h2>
Need a custom-built application for your business?
</h2>

<button className="cta-btn">
Contact Us
</button>

</div>

</section>


<footer className="footer">

<div className="footer-grid">

<div className="footer-col">

<img src={logo} alt="Eknal Logo" className="footer-logo"/>

<p>© 2026</p>
<p>All rights reserved.</p>

</div>


<div className="footer-col">

<h4>Get in Touch</h4>

<p>info@eknaltechnologies.in</p>
<p>(+91) 94868 01845</p>

</div>


<div className="footer-col">

<h4>Learn More</h4>

<p>About Us</p>
<p>Projects</p>
<p>Contact Us</p>
<p>Services</p>

</div>

</div>

</footer>

</>

)

}

export default Footer