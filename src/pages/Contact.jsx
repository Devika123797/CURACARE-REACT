import { Link } from 'react-router-dom';
import css from '../styles/Contact.css?raw';
import usePage from '../usePage';
import { handleSubmit } from '../handlers';

export default function Contact() {
  usePage("Contact Us | CuraCare", "contact-page");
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
<Link className={"active"} to={"/contact"}>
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
<main>
{" "}
{" "}
<section className={"contact-hero"}>
{" "}
<span className={"tag"}>
{"WE'RE ALWAYS HERE FOR YOU"}
</span>
{" "}
<h1>
{"We're Here to Help"}
</h1>
{" "}
<p>
{"Have a question or need assistance? Get in touch with us."}
</p>
{" "}
</section>
{" "}
{" "}
<section className={"image-strip"}>
{" "}
<div className={"strip-one"}>
</div>
{" "}
<div className={"strip-two"}>
</div>
{" "}
<div className={"strip-three"}>
</div>
{" "}
</section>
{" "}
{" "}
<section className={"contact-content"}>
{" "}
<div className={"contact-info"}>
{" "}
<h2>
{"Contact Information"}
</h2>
{" "}
<div className={"info-grid"}>
{" "}
<div className={"info-card"}>
{" "}
<div className={"info-icon"}>
{" "}
<i className={"fa-solid fa-envelope"}>
</i>
{" "}
</div>
{" "}
<div>
{" "}
<h3>
{"Email Address"}
</h3>
{" "}
<p>
{"hello@medicare.example"}
</p>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"info-card"}>
{" "}
<div className={"info-icon"}>
{" "}
<i className={"fa-solid fa-phone"}>
</i>
{" "}
</div>
{" "}
<div>
{" "}
<h3>
{"Phone Number"}
</h3>
{" "}
<p>
{"+91 98765 43210"}
</p>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"info-card"}>
{" "}
<div className={"info-icon"}>
{" "}
<i className={"fa-solid fa-location-dot"}>
</i>
{" "}
</div>
{" "}
<div>
{" "}
<h3>
{"Our Address"}
</h3>
{" "}
<p>
{"CuraCare Healthcare Centre, India"}
</p>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"info-card"}>
{" "}
<div className={"info-icon"}>
{" "}
<i className={"fa-solid fa-clock"}>
</i>
{" "}
</div>
{" "}
<div>
{" "}
<h3>
{"Working Hours"}
</h3>
{" "}
<p>
{"Monday - Saturday"}
<br />
{"9 AM - 6 PM"}
</p>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<section className={"photo-banner"}>
{" "}
<div className={"photo-banner-content"}>
{" "}
<h2>
{"Healthcare That Cares About You"}
</h2>
{" "}
<p>
{" From your first enquiry to your recovery, our team is committed to making your healthcare experience comfortable, supportive and reliable. "}
</p>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<section className={"contact-form-section"}>
{" "}
<div className={"contact-form-box"}>
{" "}
<h2>
{"Send Us a Message"}
</h2>
{" "}
<p className={"form-intro"}>
{" We'd love to hear from you. Fill out the form below and share your questions or feedback with us. "}
</p>
{" "}
<form action={"#"} method={"post"} onSubmit={handleSubmit}>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"name"}>
{"Full Name"}
</label>
{" "}
<input type={"text"} id={"name"} name={"name"} placeholder={"Enter your name"} required />
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"email"}>
{"Email Address"}
</label>
{" "}
<input type={"email"} id={"email"} name={"email"} placeholder={"Enter your email"} required />
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"phone"}>
{"Phone Number"}
</label>
{" "}
<input type={"tel"} id={"phone"} name={"phone"} placeholder={"Enter your phone number"} />
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"subject"}>
{"Subject"}
</label>
{" "}
<input type={"text"} id={"subject"} name={"subject"} placeholder={"Enter subject"} required />
{" "}
</div>
{" "}
<div className={"form-group"}>
{" "}
<label htmlFor={"message"}>
{"Your Message"}
</label>
{" "}
<textarea id={"message"} name={"message"} rows={5} placeholder={"Write your message here"} required>
</textarea>
{" "}
</div>
{" "}
<button type={"submit"}>
{" "}
<i className={"fa-solid fa-paper-plane"}>
</i>
{" Send Message "}
</button>
{" "}
</form>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<section className={"gallery-section"}>
{" "}
<h2>
{"Care, Comfort & Excellence"}
</h2>
{" "}
<p className={"gallery-intro"}>
{" A welcoming healthcare environment focused on your well-being. "}
</p>
{" "}
<div className={"gallery-grid"}>
{" "}
<div className={"gallery-card"}>
{" "}
<img src={"https://images.unsplash.com/photo-1551076805-e1869033e561?w=900&auto=format&fit=crop"} alt={"Healthcare professional providing patient care"} />
{" "}
<span>
{"Patient Care"}
</span>
{" "}
</div>
{" "}
<div className={"gallery-card"}>
{" "}
<img src={"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&auto=format&fit=crop"} alt={"Medical professional working in a hospital"} />
{" "}
<span>
{"Modern Healthcare"}
</span>
{" "}
</div>
{" "}
<div className={"gallery-card"}>
{" "}
<img src={"https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=900&auto=format&fit=crop"} alt={"Healthcare and medical services"} />
{" "}
<span>
{"Quality Treatment"}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</section>
{" "}
{" "}
<section className={"contact-banner"}>
{" "}
<h2>
{"Your Health, Our Priority"}
</h2>
{" "}
<p>
{" At CuraCare, we're committed to providing trusted healthcare with compassion and excellence. "}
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
    </>
  );
}
