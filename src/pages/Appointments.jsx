import { Link } from 'react-router-dom';
import css from '../styles/Appointments.css?raw';
import usePage from '../usePage';
import { handleSubmit } from '../handlers';

export default function Appointments() {
  usePage("Appointments | CuraCare", "appointments-page");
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
<Link to={"/doctors"}>
{"Doctors"}
</Link>
{" "}
<Link className={"active"} to={"/appointments"}>
{"Appointments"}
</Link>
{" "}
<Link to={"/contact"}>
{"Contact Us"}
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
<section className={"hero"}>
{" "}
<span className={"tag"}>
{"YOUR HEALTH MATTERS"}
</span>
{" "}
<h1>
{"Book an Appointment"}
</h1>
{" "}
<p>
{" Schedule a consultation with our experienced medical specialists."}
<br />
{" We are here to help you take care of your health. "}
</p>
{" "}
</section>
{" "}
<main className={"form-section"}>
{" "}
<div className={"container"}>
{" "}
<div className={"form-box"}>
{" "}
<div className={"form-heading"}>
{" "}
<div className={"form-icon"}>
{" "}
<i className={"fa-regular fa-calendar-check"}>
</i>
{" "}
</div>
{" "}
<h2>
{"Appointment Form"}
</h2>
{" "}
</div>
{" "}
<p className={"intro"}>
{" Please fill in your details and preferred appointment information. Our team will help you with your healthcare needs. "}
</p>
{" "}
<form id={"appointmentForm"} onSubmit={handleSubmit}>
{" "}
<div className={"form-grid"}>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"fullname"}>
{"Patient Full Name *"}
</label>
{" "}
<input type={"text"} id={"fullname"} name={"fullname"} placeholder={"Enter your full name"} required />
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"age"}>
{"Age *"}
</label>
{" "}
<input type={"number"} id={"age"} name={"age"} min={"1"} max={"120"} placeholder={"Enter your age"} required />
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"email"}>
{"Email Address *"}
</label>
{" "}
<input type={"email"} id={"email"} name={"email"} placeholder={"Enter your email"} required />
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"phone"}>
{"Phone Number *"}
</label>
{" "}
<input type={"tel"} id={"phone"} name={"phone"} pattern={"[0-9]{10}"} maxLength={10} placeholder={"10-digit mobile number"} required />
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"department"}>
{"Select Department *"}
</label>
{" "}
<select id={"department"} name={"department"} required>
{" "}
<option value={""}>
{"Choose Department"}
</option>
{" "}
<option value={"Cardiology"}>
{"Cardiology"}
</option>
{" "}
<option value={"Neurology"}>
{"Neurology"}
</option>
{" "}
<option value={"Orthopedics"}>
{"Orthopedics"}
</option>
{" "}
<option value={"Dermatology"}>
{"Dermatology"}
</option>
{" "}
<option value={"Pediatrics"}>
{"Pediatrics"}
</option>
{" "}
<option value={"Gynecology"}>
{"Gynecology"}
</option>
{" "}
</select>
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"doctor"}>
{"Select Doctor *"}
</label>
{" "}
<select id={"doctor"} name={"doctor"} required>
{" "}
<option value={""}>
{"Choose Doctor"}
</option>
{" "}
<option>
{"Dr. Ananya Rao - Cardiology"}
</option>
{" "}
<option>
{"Dr. Arjun Nair - Cardiology"}
</option>
{" "}
<option>
{"Dr. Rahul Menon - Neurology"}
</option>
{" "}
<option>
{"Dr. Kavya Iyer - Neurology"}
</option>
{" "}
<option>
{"Dr. Rahul Sharma - Orthopedics"}
</option>
{" "}
<option>
{"Dr. Priya Sharma - Orthopedics"}
</option>
{" "}
<option>
{"Dr. Sneha Reddy - Dermatology"}
</option>
{" "}
<option>
{"Dr. Neha Kapoor - Dermatology"}
</option>
{" "}
<option>
{"Dr. Isha Verma - Dermatology"}
</option>
{" "}
<option>
{"Dr. Karan Malhotra - Dermatology"}
</option>
{" "}
<option>
{"Dr. Meera Nair - Pediatrics"}
</option>
{" "}
<option>
{"Dr. Aditi Menon - Pediatrics"}
</option>
{" "}
<option>
{"Dr. Meera Thomas - Gynecology"}
</option>
{" "}
<option>
{"Dr. Divya Rao - Gynecology"}
</option>
{" "}
</select>
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"date"}>
{"Preferred Appointment Date *"}
</label>
{" "}
<input type={"date"} id={"date"} name={"date"} required />
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"time"}>
{"Preferred Appointment Time *"}
</label>
{" "}
<select id={"time"} name={"time"} required>
{" "}
<option value={""}>
{"Choose Time"}
</option>
{" "}
<option>
{"09:00 AM"}
</option>
{" "}
<option>
{"09:30 AM"}
</option>
{" "}
<option>
{"10:00 AM"}
</option>
{" "}
<option>
{"10:30 AM"}
</option>
{" "}
<option>
{"11:00 AM"}
</option>
{" "}
<option>
{"11:30 AM"}
</option>
{" "}
<option>
{"02:00 PM"}
</option>
{" "}
<option>
{"02:30 PM"}
</option>
{" "}
<option>
{"03:00 PM"}
</option>
{" "}
<option>
{"03:30 PM"}
</option>
{" "}
<option>
{"04:00 PM"}
</option>
{" "}
</select>
{" "}
</div>
{" "}
<div className={"form-group full"}>
{" "}
<label htmlFor={"reason"}>
{"Reason for Appointment"}
</label>
{" "}
<textarea id={"reason"} name={"reason"} rows={4} placeholder={"Briefly describe your health concern"}>
</textarea>
{" "}
</div>
{" "}
<div className={"form-group full"}>
{" "}
<button type={"submit"} className={"submit-btn"}>
{" "}
<i className={"fa-regular fa-calendar-check"}>
</i>
{" Submit Appointment Request "}
</button>
{" "}
<p className={"note"}>
{" * Required fields. This is a demonstration form; no real hospital booking is created. "}
</p>
{" "}
</div>
{" "}
</div>
{" "}
</form>
{" "}
<p id={"statusMessage"} role={"status"} aria-live={"polite"} hidden>
</p>
{" "}
</div>
{" "}
</div>
{" "}
</main>
{" "}
<section className={"appointment-banner"}>
{" "}
<h2>
{"Your Health Deserves the Best Care"}
</h2>
{" "}
<p>
{"Our team is committed to providing compassionate and quality healthcare."}
</p>
{" "}
</section>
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
{" "}
    </>
  );
}
