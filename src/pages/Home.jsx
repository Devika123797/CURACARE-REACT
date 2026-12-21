import { Link } from 'react-router-dom';
import css from '../styles/Home.css?raw';
import usePage from '../usePage';

export default function Home() {
  usePage("CuraCare | Home", "home-page");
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
<Link className={"active"} to={"/"}>
{"Home"}
</Link>
{" "}
<Link to={"/about"}>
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
<Link className={"login-link"} to={"/login"}>
{"Login"}
</Link>
{" "}
</nav>
{" "}
</header>
{" "}
{" "}
<section className={"hero"}>
{" "}
<div className={"hero-content"}>
{" "}
<span className={"hero-tag"}>
{"CARE BEYOND EXPECTATIONS"}
</span>
{" "}
<h1>
{"Your Health,"}
<br />
{" "}
<span>
{"Our Priority."}
</span>
{" "}
</h1>
{" "}
<p>
{" Experience quality healthcare with expert medical professionals, modern facilities and compassionate care. At CuraCare, your well-being always comes first. "}
</p>
{" "}
<div className={"hero-buttons"}>
{" "}
<Link className={"primary-btn"} to={"/appointments"}>
{" Book Appointment "}
<i className={"fa-solid fa-arrow-right"}>
</i>
{" "}
</Link>
{" "}
<Link className={"secondary-btn"} to={"/about"}>
{" Discover More "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"hero-image"}>
{" "}
<img src={"https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&auto=format&fit=crop"} alt={"Modern hospital interior and patient care"} />
{" "}
<div className={"image-caption"}>
{" "}
<h3>
{"Modern Healthcare Facilities"}
</h3>
{" "}
<p>
{"Comfortable care, advanced facilities and a healthier tomorrow."}
</p>
{" "}
</div>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<div className={"features"}>
{" "}
<div className={"feature"}>
{" "}
<i className={"fa-solid fa-user-doctor"}>
</i>
{" "}
<div>
{" "}
<h3>
{"Expert Specialists"}
</h3>
{" "}
<p>
{"Experienced healthcare professionals"}
</p>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"feature"}>
{" "}
<i className={"fa-solid fa-hospital"}>
</i>
{" "}
<div>
{" "}
<h3>
{"Modern Facilities"}
</h3>
{" "}
<p>
{"Quality care with advanced facilities"}
</p>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"feature"}>
{" "}
<i className={"fa-solid fa-heart-pulse"}>
</i>
{" "}
<div>
{" "}
<h3>
{"Patient First"}
</h3>
{" "}
<p>
{"Your health and comfort matter most"}
</p>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<section className={"departments"}>
{" "}
<div className={"section-heading"}>
{" "}
<span>
{"OUR SPECIALITIES"}
</span>
{" "}
<h2>
{"Our Medical Departments"}
</h2>
{" "}
<p>
{"Comprehensive healthcare services for every stage of life."}
</p>
{" "}
</div>
{" "}
<div className={"department-grid"}>
{" "}
<div className={"department-card"}>
{" "}
<i className={"fa-solid fa-heart-pulse"}>
</i>
{" "}
<h3>
{"Cardiology"}
</h3>
{" "}
<p>
{"Specialised care for heart health, diagnosis and treatment."}
</p>
{" "}
<Link to={"/departments"}>
{"Learn More →"}
</Link>
{" "}
</div>
{" "}
<div className={"department-card"}>
{" "}
<i className={"fa-solid fa-brain"}>
</i>
{" "}
<h3>
{"Neurology"}
</h3>
{" "}
<p>
{"Expert diagnosis and treatment for brain and nervous system conditions."}
</p>
{" "}
<Link to={"/departments"}>
{"Learn More →"}
</Link>
{" "}
</div>
{" "}
<div className={"department-card"}>
{" "}
<i className={"fa-solid fa-bone"}>
</i>
{" "}
<h3>
{"Orthopaedics"}
</h3>
{" "}
<p>
{"Complete care for bones, joints, muscles and mobility."}
</p>
{" "}
<Link to={"/departments"}>
{"Learn More →"}
</Link>
{" "}
</div>
{" "}
<div className={"department-card"}>
{" "}
<i className={"fa-solid fa-hand-sparkles"}>
</i>
{" "}
<h3>
{"Dermatology"}
</h3>
{" "}
<p>
{"Professional care for skin, hair and related conditions."}
</p>
{" "}
<Link to={"/departments"}>
{"Learn More →"}
</Link>
{" "}
</div>
{" "}
<div className={"department-card"}>
{" "}
<i className={"fa-solid fa-child"}>
</i>
{" "}
<h3>
{"Paediatrics"}
</h3>
{" "}
<p>
{"Compassionate medical care for infants, children and teenagers."}
</p>
{" "}
<Link to={"/departments"}>
{"Learn More →"}
</Link>
{" "}
</div>
{" "}
<div className={"department-card"}>
{" "}
<i className={"fa-solid fa-person-pregnant"}>
</i>
{" "}
<h3>
{"Gynaecology"}
</h3>
{" "}
<p>
{"Dedicated healthcare and support for women's well-being."}
</p>
{" "}
<Link to={"/departments"}>
{"Learn More →"}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<section className={"health-banner"}>
{" "}
<h2>
{"Your Health Deserves the Best Care"}
</h2>
{" "}
<p>
{" From routine check-ups to specialised treatments, our team is committed to providing reliable and compassionate healthcare for you and your family. "}
</p>
{" "}
<Link className={"primary-btn"} to={"/appointments"}>
{" Book Your Visit "}
</Link>
{" "}
</section>
{" "}
{" "}
<section className={"doctors"}>
{" "}
<div className={"section-heading"}>
{" "}
<span>
{"MEET OUR TEAM"}
</span>
{" "}
<h2>
{"Our Experienced Doctors"}
</h2>
{" "}
<p>
{"Dedicated professionals committed to your health and well-being."}
</p>
{" "}
</div>
{" "}
<div className={"doctor-grid"}>
{" "}
<div className={"doctor-card"}>
{" "}
<h3>
{"Dr. Ananya Rao"}
</h3>
{" "}
<p>
{"Cardiologist"}
<br />
{"MBBS, MD · 12 Years Experience"}
</p>
{" "}
<Link to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
<div className={"doctor-card"}>
{" "}
<h3>
{"Dr. Rahul Menon"}
</h3>
{" "}
<p>
{"Neurologist"}
<br />
{"MBBS, DM · 10 Years Experience"}
</p>
{" "}
<Link to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
<div className={"doctor-card"}>
{" "}
<h3>
{"Dr. Meera Nair"}
</h3>
{" "}
<p>
{"Paediatrician"}
<br />
{"MBBS, MD · 9 Years Experience"}
</p>
{" "}
<Link to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<section className={"appointment-cta"}>
{" "}
<h2>
{"Take the First Step Towards Better Health"}
</h2>
{" "}
<p>
{" Schedule your appointment with CuraCare and let our team help you stay healthy. "}
</p>
{" "}
<Link className={"primary-btn"} to={"/appointments"}>
{" Schedule an Appointment "}
</Link>
{" "}
</section>
{" "}
{" "}
<footer>
{" "}
<h2>
{"✚ CuraCare Hospital"}
</h2>
{" "}
<p>
{"Care Beyond Expectations"}
</p>
{" "}
<p>
{"© 2026 CuraCare Hospital. All Rights Reserved."}
</p>
{" "}
</footer>
{" "}
    </>
  );
}
