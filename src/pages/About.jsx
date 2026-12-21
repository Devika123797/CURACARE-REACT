import { Link } from 'react-router-dom';
import css from '../styles/About.css?raw';
import usePage from '../usePage';

export default function About() {
  usePage("About Us | CuraCare", "about-page");
  return (
    <>
<style>{css}</style>
{" "}
<header>
{" "}
<h2>
{"✚ CuraCare"}
</h2>
{" "}
<nav>
{" "}
<Link to={"/"}>
{"Home"}
</Link>
{" "}
<Link className={"active"} to={"/about"}>
{"About"}
</Link>
{" "}
<Link to={"/departments"}>
{"Departments"}
</Link>
{" "}
<Link to={"/doctors"}>
{"Doctors"}
</Link>
{" "}
<Link to={"/appointments"}>
{"Appointments"}
</Link>
{" "}
<Link to={"/contact"}>
{"Contact"}
</Link>
{" "}
<Link to={"/login"}>
{"Login"}
</Link>
{" "}
</nav>
{" "}
</header>
{" "}
{" "}
<section className={"about-hero"}>
{" "}
<div className={"about-hero-content"}>
{" "}
<div className={"about-tag"}>
{"GET TO KNOW US"}
</div>
{" "}
<h1>
{"About CuraCare"}
</h1>
{" "}
<h2>
{"Care Beyond Expectations."}
</h2>
{" "}
<p>
{" Providing quality healthcare with compassion, trust and excellence. At CuraCare, we are committed to making every patient's healthcare journey comfortable, caring and reliable. "}
</p>
{" "}
<Link className={"about-button"} to={"/appointments"}>
{" Book an Appointment → "}
</Link>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<section className={"section who-section"}>
{" "}
<div className={"who-image"}>
{" "}
<img src={"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop"} alt={"Healthcare professionals at CuraCare"} />
{" "}
</div>
{" "}
<div className={"who-content"}>
{" "}
<div className={"about-tag"}>
{"WHO WE ARE"}
</div>
{" "}
<h2>
{"Dedicated to Your Health and Well-being"}
</h2>
{" "}
<p>
{" CuraCare is a healthcare platform focused on providing quality medical services with compassion and professionalism. We believe that every individual deserves access to reliable healthcare. "}
</p>
{" "}
<p>
{" Our experienced medical professionals and patient-focused approach help create a comfortable environment where patients feel valued, supported and cared for. "}
</p>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<section className={"section mission-section"}>
{" "}
<div className={"section-heading"}>
{" "}
<span>
{"OUR PURPOSE"}
</span>
{" "}
<h2>
{"Our Mission & Vision"}
</h2>
{" "}
<p>
{"Guided by care, driven by excellence."}
</p>
{" "}
</div>
{" "}
<div className={"mission-grid"}>
{" "}
<div className={"mission-card"}>
{" "}
<h3>
{"Our Mission"}
</h3>
{" "}
<p>
{" To provide accessible, compassionate and high-quality healthcare services while ensuring patient safety, comfort and satisfaction. "}
</p>
{" "}
</div>
{" "}
<div className={"mission-card"}>
{" "}
<h3>
{"Our Vision"}
</h3>
{" "}
<p>
{" To become a trusted healthcare destination known for medical excellence, innovation and a caring approach towards every patient. "}
</p>
{" "}
</div>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<section className={"section"}>
{" "}
<div className={"section-heading"}>
{" "}
<span>
{"WHY CURACARE"}
</span>
{" "}
<h2>
{"Why Choose Us?"}
</h2>
{" "}
<p>
{"Making healthcare better through trust and dedication."}
</p>
{" "}
</div>
{" "}
<div className={"why-grid"}>
{" "}
<div className={"why-card"}>
{" "}
<div className={"icon"}>
{"🩺"}
</div>
{" "}
<h3>
{"Expert Doctors"}
</h3>
{" "}
<p>
{" Skilled and experienced medical professionals dedicated to providing quality treatment. "}
</p>
{" "}
</div>
{" "}
<div className={"why-card"}>
{" "}
<div className={"icon"}>
{"❤️"}
</div>
{" "}
<h3>
{"Patient-Centred Care"}
</h3>
{" "}
<p>
{" We prioritize patient comfort, trust and individual healthcare needs. "}
</p>
{" "}
</div>
{" "}
<div className={"why-card"}>
{" "}
<div className={"icon"}>
{"🏥"}
</div>
{" "}
<h3>
{"Modern Facilities"}
</h3>
{" "}
<p>
{" A comfortable healthcare environment supported by modern medical facilities. "}
</p>
{" "}
</div>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<section className={"section commitment"}>
{" "}
<h2>
{"Our Commitment to You"}
</h2>
{" "}
<p>
{" At CuraCare, your health is our priority. We are committed to delivering dependable healthcare with kindness, respect and professional excellence. Every patient matters, and every step of your healthcare journey deserves our attention. "}
</p>
{" "}
</section>
{" "}
{" "}
<section className={"about-cta"}>
{" "}
<h2>
{"Your Health Deserves the Best Care"}
</h2>
{" "}
<p>
{" Take the first step towards better health. Schedule your appointment with CuraCare today. "}
</p>
{" "}
<Link className={"about-button"} to={"/appointments"}>
{" Book an Appointment → "}
</Link>
{" "}
</section>
{" "}
{" "}
<footer>
{" "}
<h3>
{"✚ CuraCare"}
</h3>
{" "}
<p>
{"Care Beyond Expectations."}
</p>
{" "}
<p>
{"© 2026 CuraCare. All Rights Reserved."}
</p>
{" "}
</footer>
{" "}
    </>
  );
}
