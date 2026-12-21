import { Link } from 'react-router-dom';
import css from '../styles/Terms.css?raw';
import usePage from '../usePage';

export default function Terms() {
  usePage("Terms and Conditions | CuraCare", "terms-page");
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
<section>
{" "}
<h1>
{"Terms & Conditions"}
</h1>
{" "}
<p>
{"Last updated: December 2026"}
</p>
{" "}
<p>
{" Please read these terms and conditions carefully before using the CuraCare website and services. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"1. Acceptance of Terms"}
</h2>
{" "}
<p>
{" By accessing or using our website, you agree to follow these terms and conditions. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"2. Use of Website"}
</h2>
{" "}
<p>
{" You agree to use this website only for lawful purposes and to provide accurate information. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"3. Appointments"}
</h2>
{" "}
<p>
{" Appointment requests are subject to availability. Please provide correct contact details when booking. An appointment is not confirmed until the hospital provides confirmation. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"4. Medical Disclaimer"}
</h2>
{" "}
<p>
{" The information on this website is for general information only and is not a replacement for professional medical advice, diagnosis or treatment. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"5. User Responsibilities"}
</h2>
{" "}
<p>
{" Users are responsible for maintaining the confidentiality of their account details and providing accurate information. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"6. Privacy"}
</h2>
{" "}
<p>
{" Your personal information is handled according to our Privacy Policy. "}
</p>
{" "}
<Link to={"/privacy"}>
{"Read our Privacy Policy"}
</Link>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"7. Changes to Terms"}
</h2>
{" "}
<p>
{" CuraCare may update these terms when necessary. Updated terms will be published on this page. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"8. Contact Us"}
</h2>
{" "}
<p>
{" For questions about these terms, contact hello@medicare.example. "}
</p>
{" "}
<Link to={"/contact"}>
{"Contact CuraCare"}
</Link>
{" "}
</section>
{" "}
<section>
{" "}
<Link to={"/signup"}>
{"Back to Sign Up"}
</Link>
{" | "}
<Link to={"/"}>
{"Back to Home"}
</Link>
{" "}
</section>
{" "}
</main>
{" "}
    </>
  );
}
