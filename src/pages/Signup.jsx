import { Link } from 'react-router-dom';
import css from '../styles/Signup.css?raw';
import usePage from '../usePage';
import { handleSubmit } from '../handlers';

export default function Signup() {
  usePage("Sign Up | CuraCare", "signup-page");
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
</nav>
{" "}
</header>
{" "}
<main>
{" "}
<section>
{" "}
<h1>
{"Create your account"}
</h1>
{" "}
<p>
{"Join CuraCare to manage your healthcare appointments."}
</p>
{" "}
<form id={"signupForm"} onSubmit={handleSubmit}>
{" "}
<label htmlFor={"fullname"}>
{"Full Name"}
</label>
{" "}
<input type={"text"} id={"fullname"} name={"fullname"} placeholder={"Enter your full name"} required />
{" "}
<label htmlFor={"email"}>
{"Email Address"}
</label>
{" "}
<input type={"email"} id={"email"} name={"email"} placeholder={"Enter your email"} required />
{" "}
<label htmlFor={"phone"}>
{"Phone Number"}
</label>
{" "}
<input type={"tel"} id={"phone"} name={"phone"} placeholder={"Enter your phone number"} required />
{" "}
<label htmlFor={"dob"}>
{"Date of Birth"}
</label>
{" "}
<input type={"date"} id={"dob"} name={"dob"} />
{" "}
<label htmlFor={"gender"}>
{"Gender"}
</label>
{" "}
<select id={"gender"} name={"gender"}>
{" "}
<option value={""}>
{"Select Gender"}
</option>
{" "}
<option value={"female"}>
{"Female"}
</option>
{" "}
<option value={"male"}>
{"Male"}
</option>
{" "}
<option value={"other"}>
{"Other"}
</option>
{" "}
<option value={"prefer-not-to-say"}>
{"Prefer not to say"}
</option>
{" "}
</select>
{" "}
<label htmlFor={"password"}>
{"Create Password"}
</label>
{" "}
<input type={"password"} id={"password"} name={"password"} placeholder={"Create a password"} required />
{" "}
<label htmlFor={"confirm-password"}>
{"Confirm Password"}
</label>
{" "}
<input type={"password"} id={"confirm-password"} name={"confirm-password"} placeholder={"Confirm your password"} required />
{" "}
<div className={"signup-terms"}>
{" "}
<input type={"checkbox"} id={"terms"} name={"terms"} required />
{" "}
<label htmlFor={"terms"}>
{" I agree to the "}
<Link to={"/terms"}>
{"Terms & Conditions"}
</Link>
{" and "}
<Link to={"/privacy"}>
{"Privacy Policy"}
</Link>
{". "}
</label>
{" "}
</div>
{" "}
<button type={"submit"}>
{"Create Account"}
</button>
{" "}
</form>
{" "}
<p id={"signupMessage"} role={"status"} aria-live={"polite"} hidden>
</p>
{" "}
<p className={"signup-login"}>
{" Already have an account? "}
<Link to={"/login"}>
{"Login"}
</Link>
{" "}
</p>
{" "}
</section>
{" "}
</main>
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
