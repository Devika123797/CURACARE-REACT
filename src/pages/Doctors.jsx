import { Link } from 'react-router-dom';
import css from '../styles/Doctors.css?raw';
import usePage from '../usePage';

export default function Doctors() {
  usePage("Our Doctors | CuraCare", "");
  return (
    <>
<style>{css}</style>
{" "}
<header>
{" "}
<div className={"logo"}>
{"✚ CuraCare"}
</div>
{" "}
<nav>
{" "}
<Link to={"/"}>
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
<Link className={"active"} to={"/doctors"}>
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
<section className={"doctor-hero"}>
{" "}
<p className={"hero-label"}>
{"MEET OUR MEDICAL TEAM"}
</p>
{" "}
<h1>
{"Our Expert Doctors"}
</h1>
{" "}
<p>
{" Experienced. Compassionate. Always Here for You."}
<br />
{" Meet our medical team dedicated to your health and well-being. "}
</p>
{" "}
</section>
{" "}
{" "}
<section className={"doctor-highlights"}>
{" "}
<div className={"highlight-item"}>
{" "}
<i className={"fa-solid fa-user-doctor"}>
</i>
{" "}
<h3>
{"Experienced Doctors"}
</h3>
{" "}
<p>
{"Skilled medical professionals"}
</p>
{" "}
</div>
{" "}
<div className={"highlight-item"}>
{" "}
<i className={"fa-solid fa-heart-pulse"}>
</i>
{" "}
<h3>
{"Compassionate Care"}
</h3>
{" "}
<p>
{"Your health always comes first"}
</p>
{" "}
</div>
{" "}
<div className={"highlight-item"}>
{" "}
<i className={"fa-solid fa-hospital"}>
</i>
{" "}
<h3>
{"Quality Healthcare"}
</h3>
{" "}
<p>
{"Care across medical specialities"}
</p>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<section className={"section-heading"}>
{" "}
<h2>
{"Meet Our Medical Specialists"}
</h2>
{" "}
<p>
{"Choose the right specialist for your healthcare needs."}
</p>
{" "}
</section>
{" "}
{" "}
<main className={"doctor-container"}>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
{" "}
<img src={"https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700&auto=format&fit=crop"} alt={"Doctor portrait"} />
{" "}
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Ananya Rao"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-heart-pulse"}>
</i>
{" Cardiologist"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 12 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
{" "}
<img src={"https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=700&auto=format&fit=crop"} alt={"Doctor portrait"} />
{" "}
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Arjun Nair"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-heart-pulse"}>
</i>
{" Cardiologist"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 14 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
{" "}
<img src={"https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=700&auto=format&fit=crop"} alt={"Doctor portrait"} />
{" "}
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Rahul Menon"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-brain"}>
</i>
{" Neurologist"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 16 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
{" "}
<img src={"https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=700&auto=format&fit=crop"} alt={"Doctor portrait"} />
{" "}
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Kavya Iyer"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-brain"}>
</i>
{" Neurologist"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 13 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Rahul Sharma"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-bone"}>
</i>
{" Orthopedic Surgeon"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 15 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Priya Sharma"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-bone"}>
</i>
{" Orthopedic Specialist"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 12 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Sneha Reddy"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-spa"}>
</i>
{" Dermatologist"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 11 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Neha Kapoor"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-spa"}>
</i>
{" Dermatologist"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 10 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Isha Verma"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-spa"}>
</i>
{" Dermatologist"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 8 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Karan Malhotra"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-spa"}>
</i>
{" Dermatologist"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 17 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Meera Nair"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-baby"}>
</i>
{" Pediatrician"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 13 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Aditi Menon"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-baby"}>
</i>
{" Pediatrician"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 9 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Meera Thomas"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-person-pregnant"}>
</i>
{" Gynecologist"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 20 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
<article className={"doctor-card"}>
{" "}
<div className={"doctor-image"}>
</div>
{" "}
<div className={"doctor-info"}>
{" "}
<h3>
{"Dr. Divya Rao"}
</h3>
{" "}
<div className={"speciality"}>
<i className={"fa-solid fa-person-pregnant"}>
</i>
{" Gynecologist"}
</div>
{" "}
<div className={"experience"}>
<i className={"fa-regular fa-clock"}>
</i>
{" 11 Years Experience"}
</div>
{" "}
<Link className={"book-btn"} to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</article>
{" "}
</main>
{" "}
{" "}
<section className={"doctor-cta"}>
{" "}
<h2>
{"Your Health Is Our Priority"}
</h2>
{" "}
<p>
{"Book an appointment with our specialists and take the next step towards better health."}
</p>
{" "}
<Link to={"/appointments"}>
{" "}
<i className={"fa-regular fa-calendar-check"}>
</i>
{" Book Your Appointment "}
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
