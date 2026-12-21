import { Link } from 'react-router-dom';
import css from '../styles/Privacy.css?raw';
import usePage from '../usePage';

export default function Privacy() {
  usePage("Privacy Policy | CuraCare", "privacy-page");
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
{"Our Privacy Policy"}
</h1>
{" "}
<p>
{"Last updated: December 2026"}
</p>
{" "}
<p>
{" At CuraCare, we respect your privacy and are committed to explaining how information submitted through this website is handled. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"1. Information We Collect"}
</h2>
{" "}
<p>
{" Visitors may enter information such as their name, email address, phone number and appointment details when using our website forms. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"2. How We Use Your Information"}
</h2>
{" "}
<p>
{" Information submitted through our forms may be used to demonstrate appointment requests, respond to enquiries and improve the website experience. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"3. Protection of Information"}
</h2>
{" "}
<p>
{" We aim to protect personal information. However, this demonstration website does not currently use a secure hospital database or backend authentication system. Please do not enter sensitive medical information. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"4. Sharing of Information"}
</h2>
{" "}
<p>
{" This demonstration website does not currently have a backend system for sharing or managing submitted information. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"5. Cookies"}
</h2>
{" "}
<p>
{" The website may use browser technologies to support its functionality and improve the user experience. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"6. Your Rights"}
</h2>
{" "}
<p>
{" You may contact us with questions about personal information you have submitted. Any requests are subject to applicable law and the capabilities of the website. "}
</p>
{" "}
</section>
{" "}
<section>
{" "}
<h2>
{"7. Policy Updates"}
</h2>
{" "}
<p>
{" We may update this Privacy Policy from time to time. Any changes will be published on this page. "}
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
{" For privacy-related questions, contact: hello@medicare.example "}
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
{" | "}
<Link to={"/terms"}>
{"Terms & Conditions"}
</Link>
{" "}
</section>
{" "}
</main>
{" "}
<footer className={"main-footer"}>
{" "}
<div className={"footer-container"}>
{" "}
<div className={"footer-brand"}>
{" "}
<h2>
{"✚ CuraCare"}
</h2>
{" "}
<p>
{"Care Beyond Expectations."}
</p>
{" "}
<p>
{"hello@medicare.example"}
</p>
{" "}
</div>
{" "}
<div className={"footer-column"}>
{" "}
<h3>
{"QUICK LINKS"}
</h3>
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
<Link to={"/faq"}>
{"FAQ"}
</Link>
{" "}
</div>
{" "}
<div className={"footer-column"}>
{" "}
<h3>
{"ACCOUNT"}
</h3>
{" "}
<Link to={"/login"}>
{"Login"}
</Link>
{" "}
<Link to={"/signup"}>
{"Sign Up"}
</Link>
{" "}
<Link to={"/forgot-password"}>
{"Forgot Password"}
</Link>
{" "}
<Link to={"/quick-request"}>
{"Quick Request"}
</Link>
{" "}
</div>
{" "}
<div className={"footer-column"}>
{" "}
<h3>
{"LEGAL"}
</h3>
{" "}
<Link to={"/terms"}>
{"Terms & Conditions"}
</Link>
{" "}
<Link to={"/privacy"}>
{"Privacy Policy"}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"footer-bottom"}>
{" "}
<p>
{"© 2026 CuraCare. All rights reserved."}
</p>
{" "}
</div>
{" "}
</footer>
{" "}
    </>
  );
}
