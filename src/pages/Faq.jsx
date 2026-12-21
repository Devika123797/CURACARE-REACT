import { Link } from 'react-router-dom';
import css from '../styles/Faq.css?raw';
import usePage from '../usePage';

export default function Faq() {
  usePage("FAQ | CuraCare", "faq-page");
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
<Link to={"/login"}>
{"Login"}
</Link>
{" "}
</nav>
{" "}
</header>
{" "}
<main>
{" "}
<section className={"faq-hero"}>
{" "}
<h1>
{"How can we help you?"}
</h1>
{" "}
<p>
{"Find answers to frequently asked questions."}
</p>
{" "}
</section>
{" "}
<section className={"faq-questions"}>
{" "}
<details>
{" "}
<summary>
{"How can I book an appointment?"}
</summary>
{" "}
<p>
{"You can book an appointment by visiting our Appointments page and filling in the required details."}
</p>
{" "}
</details>
{" "}
<details>
{" "}
<summary>
{"Can I choose my preferred doctor?"}
</summary>
{" "}
<p>
{"Yes. You can select a doctor based on their speciality and availability."}
</p>
{" "}
</details>
{" "}
<details>
{" "}
<summary>
{"How can I cancel or reschedule an appointment?"}
</summary>
{" "}
<p>
{"Please contact our support team to request a cancellation or rescheduling."}
</p>
{" "}
</details>
{" "}
<details>
{" "}
<summary>
{"What specialities are available?"}
</summary>
{" "}
<p>
{"We offer Cardiology, Neurology, Orthopaedics, Dermatology, Paediatrics and Gynaecology."}
</p>
{" "}
</details>
{" "}
<details>
{" "}
<summary>
{"How can I contact CuraCare?"}
</summary>
{" "}
<p>
{"You can contact us through our Contact page or email hello@medicare.example."}
</p>
{" "}
</details>
{" "}
<details>
{" "}
<summary>
{"Do I need an account to book an appointment?"}
</summary>
{" "}
<p>
{"Account requirements depend on the appointment booking service provided by the hospital."}
</p>
{" "}
</details>
{" "}
</section>
{" "}
<section className={"faq-help"}>
{" "}
<h2>
{"Still need help?"}
</h2>
{" "}
<p>
{"Our team is happy to assist you."}
</p>
{" "}
<Link to={"/contact"}>
{"Contact Us"}
</Link>
{" "}
</section>
{" "}
</main>
{" "}
    </>
  );
}
