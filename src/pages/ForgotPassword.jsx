import { Link } from 'react-router-dom';
import css from '../styles/ForgotPassword.css?raw';
import usePage from '../usePage';
import { handleSubmit } from '../handlers';

export default function ForgotPassword() {
  usePage("Forgot Password | CuraCare", "");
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
</header>
{" "}
<main>
{" "}
<section className={"container"}>
{" "}
<div className={"icon"}>
{"🔐"}
</div>
{" "}
<h1>
{"Forgot Password?"}
</h1>
{" "}
<p className={"description"}>
{" Don't worry! Enter your registered email address below. You can use this page to request assistance with resetting your CuraCare account password. "}
</p>
{" "}
<form action={"#"} method={"post"} onSubmit={handleSubmit}>
{" "}
<label htmlFor={"email"}>
{"Registered Email Address"}
</label>
{" "}
<input type={"email"} id={"email"} name={"email"} placeholder={"Enter your registered email"} required />
{" "}
<button type={"submit"}>
{" Send Reset Request "}
</button>
{" "}
</form>
{" "}
<Link className={"back-link"} to={"/login"}>
{" ← Back to Login "}
</Link>
{" "}
</section>
{" "}
</main>
{" "}
<footer>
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
