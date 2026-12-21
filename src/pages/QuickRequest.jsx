import { Link } from 'react-router-dom';
import css from '../styles/QuickRequest.css?raw';
import usePage from '../usePage';
import { handleSubmit } from '../handlers';

export default function QuickRequest() {
  usePage("Quick Request | CuraCare", "");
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
<h1>
{"Quick Request"}
</h1>
{" "}
<p>
{"Need assistance? Send us your request and our team will contact you."}
</p>
{" "}
<form onSubmit={handleSubmit}>
{" "}
<label>
{"Full Name"}
</label>
{" "}
<input type={"text"} placeholder={"Enter your name"} required />
{" "}
<label>
{"Email Address"}
</label>
{" "}
<input type={"email"} placeholder={"Enter your email"} required />
{" "}
<label>
{"Phone Number"}
</label>
{" "}
<input type={"tel"} placeholder={"Enter your phone number"} required />
{" "}
<label>
{"Request Type"}
</label>
{" "}
<select required>
{" "}
<option value={""}>
{"Select request type"}
</option>
{" "}
<option>
{"General Enquiry"}
</option>
{" "}
<option>
{"Appointment Assistance"}
</option>
{" "}
<option>
{"Department Enquiry"}
</option>
{" "}
<option>
{"Other"}
</option>
{" "}
</select>
{" "}
<label>
{"Message"}
</label>
{" "}
<textarea placeholder={"Describe your request"}>
</textarea>
{" "}
<button type={"submit"}>
{"Submit Request"}
</button>
{" "}
</form>
{" "}
</main>
{" "}
    </>
  );
}
