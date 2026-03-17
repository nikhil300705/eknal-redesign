import logo from "../assets/logo.png"

function Navbar(){

return(

<nav className="navbar">

<img src={logo}/>

<ul>
<li>Home</li>
<li>About</li>
<li>Projects</li>
<li>Services</li>
<li>Contact</li>
</ul>

</nav>

)

}

export default Navbar