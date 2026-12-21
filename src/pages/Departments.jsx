import { Link } from 'react-router-dom';
import css from '../styles/Departments.css?raw';
import usePage from '../usePage';
import { filterDepartments } from '../handlers';

export default function Departments() {
  usePage("Departments | CuraCare", "departments-page");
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
<section className={"department-hero"}>
{" "}
<div>
{" "}
<h1>
{"Our Departments"}
</h1>
{" "}
<p>
{"Comprehensive healthcare services delivered by experienced specialists with compassion, care and excellence."}
</p>
{" "}
</div>
{" "}
</section>
{" "}
<section className={"department-intro"}>
{" "}
<h2>
{"Explore Our Medical Departments"}
</h2>
{" "}
<p>
{" At CuraCare, we bring together skilled doctors, modern facilities and patient-focused care across multiple medical specialties. Explore our departments and find the right care for your needs. "}
</p>
{" "}
</section>
{" "}
<section className={"department-search"}>
{" "}
<input type={"text"} id={"departmentSearch"} placeholder={"Search for a department..."} aria-label={"Search departments"} onInput={filterDepartments} />
{" "}
</section>
{" "}
<section className={"department-list"}>
{" "}
<div className={"department-grid"} id={"departmentGrid"}>
{" "}
<div className={"department-card"}>
{" "}
<img src={"https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=900&auto=format&fit=crop"} alt={"Cardiology"} />
{" "}
<div className={"department-card-content"}>
{" "}
<h3>
{"Cardiology"}
</h3>
{" "}
<p>
{"Specialized care for heart health, cardiovascular conditions and prevention through expert diagnosis and treatment."}
</p>
{" "}
<Link to={"/doctors"}>
{"View Doctors"}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"department-card"}>
{" "}
<img src={"https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=900&auto=format&fit=crop"} alt={"Neurology"} />
{" "}
<div className={"department-card-content"}>
{" "}
<h3>
{"Neurology"}
</h3>
{" "}
<p>
{"Expert diagnosis and treatment for disorders affecting the brain, spinal cord, nerves and nervous system."}
</p>
{" "}
<Link to={"/doctors"}>
{"View Doctors"}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"department-card"}>
{" "}
<img src={"https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=900&auto=format&fit=crop"} alt={"Orthopedics"} />
{" "}
<div className={"department-card-content"}>
{" "}
<h3>
{"Orthopedics"}
</h3>
{" "}
<p>
{"Complete bone, joint and muscle care, including injury management, mobility support and orthopedic treatment."}
</p>
{" "}
<Link to={"/doctors"}>
{"View Doctors"}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"department-card"}>
{" "}
<img src={"https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&auto=format&fit=crop"} alt={"Dermatology"} />
{" "}
<div className={"department-card-content"}>
{" "}
<h3>
{"Dermatology"}
</h3>
{" "}
<p>
{"Professional care for skin, hair and nail conditions with personalized treatment and guidance."}
</p>
{" "}
<Link to={"/doctors"}>
{"View Doctors"}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"department-card"}>
{" "}
<img src={"https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=900&auto=format&fit=crop"} alt={"Pediatric healthcare and child care"} loading={"lazy"} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "https://images.unsplash.com/photo-1584515933487-779824d29309?w=900&auto=format&fit=crop"; }} />
{" "}
<div className={"department-card-content"}>
{" "}
<h3>
{"Pediatrics"}
</h3>
{" "}
<p>
{"Compassionate healthcare for infants, children and adolescents, supporting their healthy growth and development."}
</p>
{" "}
<Link to={"/doctors"}>
{"View Doctors"}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"department-card"}>
{" "}
<img src={"https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&auto=format&fit=crop"} alt={"Pharmacy"} />
{" "}
<div className={"department-card-content"}>
{" "}
<h3>
{"Pharmacy"}
</h3>
{" "}
<p>
{"Reliable medication support and prescription services to help patients manage their healthcare needs."}
</p>
{" "}
<Link to={"/appointments"}>
{"Book Appointment"}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<p className={"no-results"} id={"noResults"}>
{"No departments found. Try another search."}
</p>
{" "}
</section>
{" "}
<section className={"department-cta"}>
{" "}
<h2>
{"Your Health Deserves Expert Care"}
</h2>
{" "}
<p>
{"Connect with our specialists and take the next step towards better health."}
</p>
{" "}
<Link to={"/appointments"}>
{"Book an Appointment"}
</Link>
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
