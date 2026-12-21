import { Link } from 'react-router-dom';
import css from '../styles/Login.css?raw';
import usePage from '../usePage';
import { handleSubmit } from '../handlers';

export default function Login() {
  usePage("Login | CuraCare", "");
  return (
    <>
<style>{css}</style>
{" "}
<header>
{" "}
<Link className={"logo"} to={"/"}>
{"✚ CuraCare"}
</Link>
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
<section className={"login-background"}>
{" "}
<div className={"login-container"}>
{" "}
<h1>
{"Welcome Back!"}
</h1>
{" "}
<p className={"subtitle"}>
{" Login to access your CuraCare account. "}
</p>
{" "}
<form id={"loginForm"} onSubmit={handleSubmit}>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"email"}>
{"Email Address"}
</label>
{" "}
<input type={"email"} id={"email"} name={"email"} placeholder={"Enter your email"} autoComplete={"email"} required />
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"password"}>
{"Password"}
</label>
{" "}
<input type={"password"} id={"password"} name={"password"} placeholder={"Enter your password"} autoComplete={"current-password"} required />
{" "}
</div>
{" "}
<Link className={"forgot-link"} to={"/forgot-password"}>
{" Forgot Password? "}
</Link>
{" "}
<button type={"submit"} className={"login-button"}>
{" Login "}
</button>
{" "}
</form>
{" "}
<p id={"loginMessage"} role={"status"} aria-live={"polite"} hidden>
</p>
{" "}
<p className={"signup-text"}>
{" Don't have an account? "}
<Link className={"signup-link"} to={"/signup"}>
{"Sign Up"}
</Link>
{" "}
</p>
{" "}
</div>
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
