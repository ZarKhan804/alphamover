import { Link } from "react-router-dom";

import {
  FaHome,
  FaTruckMoving,
  FaWarehouse,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ContactForm from "../Components/ContactForm";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Gujranwala() {
  return (
    <>
      <Navbar />

      {/* ================= HERO SECTION ================= */}

      <section
        className="relative h-[380px] md:h-[500px] lg:h-[600px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://upload.wikimedia.org/wikipedia/commons/2/2e/Nishan-E-Manzil_Gujranwala_20140925.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-6xl px-6 text-center text-white">
          <span className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400 text-orange-400 px-5 py-2 rounded-full font-semibold">
            <FaCheckCircle />
            Trusted Packers & Movers
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Professional Packers & Movers
            <br />
            in
            <span className="text-orange-500">Gujranwala</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl leading-9 max-w-3xl mx-auto">
            Reliable House Shifting, Office Relocation, Packing, Transportation
            & Cargo Services Throughout Gujranwala.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link
              to="/quote"
              className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-lg font-semibold duration-300 flex items-center gap-2"
            >
              Get Free Quote
              <FaArrowRight />
            </Link>

            <Link
              to="/contact"
              className="border border-white bg-white text-black hover:bg-orange-500 hover:text-white px-8 py-4 rounded-lg duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
{/* ================= PREMIUM SERVICES SECTION ================= */}

<section className="py-20 bg-gradient-to-b from-[#F7F9FC] to-white">

<div className="max-w-7xl mx-auto px-5">


<div className="text-center max-w-3xl mx-auto">


<span className="inline-block px-5 py-2 rounded-full bg-orange-100 text-orange-500 font-semibold">

Our Moving Expertise

</span>


<h2 className="mt-5 text-4xl lg:text-5xl font-extrabold text-[#0B2D63]">

Complete Packers & Movers Solutions
<br/>

<span className="text-orange-500">
Gujranwala
</span>

</h2>


<p className="mt-6 text-gray-600 text-lg leading-8">

From residential shifting to industrial relocation,
Alpha International Packers & Movers provides secure,
fast and professional moving solutions designed for
families, companies and businesses.

</p>


</div>




<div className="grid md:grid-cols-3 gap-8 mt-14">



<div className="group bg-white rounded-[35px] p-8 shadow-xl border border-gray-100 hover:-translate-y-3 duration-500">


<div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center">

<FaHome className="text-orange-500 text-3xl"/>

</div>


<h3 className="mt-7 text-2xl font-bold text-[#0B2D63]">

Luxury Home Shifting

</h3>


<p className="mt-4 text-gray-600 leading-8">

Complete house relocation service with professional
packing, furniture handling, loading and safe delivery
at your new destination.

</p>


<div className="mt-5 text-orange-500 font-semibold">

Explore Service →

</div>


</div>






<div className="group bg-[#081B33] rounded-[35px] p-8 shadow-xl hover:-translate-y-3 duration-500 text-white">


<div className="w-16 h-16 rounded-2xl bg-orange-500/20 flex items-center justify-center">

<FaTruckMoving className="text-orange-500 text-3xl"/>

</div>


<h3 className="mt-7 text-2xl font-bold">

Corporate Office Moving

</h3>


<p className="mt-4 text-gray-300 leading-8">

Professional office relocation solutions with
minimum downtime, secure transportation and
expert handling of office equipment.

</p>


<div className="mt-5 text-orange-400 font-semibold">

Explore Service →

</div>


</div>







<div className="group bg-white rounded-[35px] p-8 shadow-xl border border-gray-100 hover:-translate-y-3 duration-500">


<div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center">

<FaWarehouse className="text-orange-500 text-3xl"/>

</div>


<h3 className="mt-7 text-2xl font-bold text-[#0B2D63]">

Industrial Storage

</h3>


<p className="mt-4 text-gray-600 leading-8">

Secure warehouse moving and storage solutions
for commercial goods, furniture and business
equipment.

</p>


<div className="mt-5 text-orange-500 font-semibold">

Explore Service →

</div>


</div>



</div>


</div>

</section>
{/* ================= PREMIUM SEO CONTENT ================= */}

<section className="py-20 bg-white">

<div className="max-w-7xl mx-auto px-5">


<div className="max-w-5xl mx-auto">


<h2 className="text-center text-4xl lg:text-5xl font-extrabold text-[#0B2D63]">

Best Packers and Movers in Gujranwala

</h2>



<div className="mt-12 space-y-8 text-gray-700 text-lg leading-10">


<p>

Moving from one place to another requires professional planning,
experience and reliable transportation. Alpha International Packers &
Movers is a trusted relocation company providing premium packing and
moving services in 
<span className="text-orange-500 font-semibold">
{" "}Gujranwala
</span>.
We help families, companies and businesses with complete relocation
solutions including house shifting, office relocation, commercial moving,
furniture transportation and secure packing services.

</p>




<p>

Gujranwala is one of the fastest growing industrial and commercial cities
of Pakistan. Due to continuous residential and business development,
professional moving services are required for smooth relocation. Our expert
team understands the importance of safety and time management, therefore
we provide complete moving assistance from initial packing to final delivery.
Every item is handled carefully using quality packing material and modern
transportation methods.

</p>




<p>

Our house shifting services in Gujranwala are designed according to customer
requirements. Whether you are moving a small apartment, large family house
or complete residence, our trained movers ensure secure loading, careful
transportation and organized unloading. For businesses, our office relocation
services help companies move their offices without unnecessary delays.
We handle office furniture, electronics, documents and equipment with
professional responsibility.

</p>




<p>

Alpha International Packers & Movers also provides relocation services in
major cities of Pakistan. Our professional network covers

<Link
to="/lahore-packers-movers"
className="text-orange-500 font-semibold hover:underline"
>
{" "}Lahore
</Link>,


<Link
to="/rawalpindi-packers-movers"
className="text-orange-500 font-semibold hover:underline"
>
{" "}Rawalpindi
</Link>,


<Link
to="/multan-packers-movers"
className="text-orange-500 font-semibold hover:underline"
>
{" "}Multan
</Link>,


<Link
to="/faisalabad-packers-movers"
className="text-orange-500 font-semibold hover:underline"
>
{" "}Faisalabad
</Link>,


<Link
to="/peshawar-packers-movers"
className="text-orange-500 font-semibold hover:underline"
>
{" "}Peshawar
</Link>,


<Link
to="/quetta-packers-movers"
className="text-orange-500 font-semibold hover:underline"
>
{" "}Quetta
</Link>

and

<Link
to="/bahawalpur-packers-movers"
className="text-orange-500 font-semibold hover:underline"
>
{" "}Bahawalpur
</Link>.


</p>




<p>

Choosing the right moving company is important because your valuable
belongings need expert care. Alpha International Packers & Movers focuses
on customer satisfaction, affordable pricing, secure transportation and
professional support. If you are searching for
"best packers and movers in Gujranwala", "house shifting services
Gujranwala", "office movers near me" or "professional packing company",
our team provides a reliable solution for your relocation needs.

</p>


</div>


</div>


</div>

</section>







{/* ================= AREAS COVERAGE ================= */}


<section className="py-20 bg-[#F7F9FC]">


<div className="max-w-7xl mx-auto px-5">



<div className="text-center">


<span className="text-orange-500 font-semibold">
Service Locations
</span>



<h2 className="mt-4 text-4xl font-extrabold text-[#0B2D63]">

Areas We Serve In Gujranwala

</h2>


<p className="mt-5 max-w-3xl mx-auto text-gray-600 leading-8">

Professional moving and packing services available across
Gujranwala city and surrounding areas.

</p>


</div>




<div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-12">



{
[
"Satellite Town",
"Model Town",
"DC Colony",
"Peoples Colony",
"GT Road",
"Wapda Town",
"Citi Housing",
"Sialkot Road"
].map((area,index)=>(


<div
key={index}
className="bg-white rounded-2xl p-5 text-center shadow-md hover:-translate-y-2 duration-300"
>

<h3 className="font-bold text-[#0B2D63]">

{area}

</h3>


<p className="mt-2 text-sm text-gray-500">

Gujranwala

</p>


</div>


))

}



</div>


</div>


</section>
{/* ================= WHY CHOOSE US ================= */}

<section className="py-20 bg-white">

<div className="max-w-7xl mx-auto px-5">

<div className="grid lg:grid-cols-2 gap-12 items-center">


<div>

<span className="text-orange-500 font-semibold">
Why Choose Us
</span>


<h2 className="mt-4 text-4xl font-extrabold text-[#0B2D63]">

Reliable Packers & Movers
in Gujranwala

</h2>


<p className="mt-6 text-gray-600 leading-8">

Alpha International Packers & Movers delivers professional
relocation services with experienced workers, secure packing
methods and reliable transportation. Our goal is to make every
move safe, simple and stress-free.

</p>



<div className="grid sm:grid-cols-2 gap-5 mt-8">


{
[
"Professional Moving Team",
"Quality Packing Material",
"Safe Transportation",
"Affordable Packages"
].map((item,index)=>(


<div
key={index}
className="flex items-center gap-3 bg-[#F7F9FC] p-4 rounded-xl"
>

<FaCheckCircle className="text-orange-500 text-xl"/>

<p className="font-semibold text-[#0B2D63]">

{item}

</p>


</div>


))
}



</div>


</div>





<div className="bg-[#081B33] rounded-[35px] p-10 text-white">


<h3 className="text-3xl font-bold">

Your Trusted Moving Partner

</h3>


<p className="mt-5 text-gray-300 leading-8">

From small residential moves to large commercial
relocations, we provide customized solutions according
to your needs with complete responsibility.

</p>



<div className="grid grid-cols-3 gap-4 mt-8">


<div className="bg-white/10 rounded-xl p-4 text-center">

<h4 className="text-2xl font-bold text-orange-500">
15+
</h4>

<p className="text-sm">
Years
</p>

</div>


<div className="bg-white/10 rounded-xl p-4 text-center">

<h4 className="text-2xl font-bold text-orange-500">
500+
</h4>

<p className="text-sm">
Moves
</p>

</div>


<div className="bg-white/10 rounded-xl p-4 text-center">

<h4 className="text-2xl font-bold text-orange-500">
24/7
</h4>

<p className="text-sm">
Support
</p>

</div>


</div>


</div>


</div>

</div>

</section>






{/* ================= MOVING PROCESS ================= */}


<section className="py-20 bg-[#F7F9FC]">

<div className="max-w-7xl mx-auto px-5">


<h2 className="text-center text-4xl font-extrabold text-[#0B2D63]">

Our Professional Moving Process

</h2>



<div className="grid md:grid-cols-4 gap-6 mt-12">


{
[
["01","Planning","We understand your moving requirements."],
["02","Packing","Experts safely pack your belongings."],
["03","Moving","Secure transportation with care."],
["04","Delivery","Safe delivery at your destination."]
].map((item,index)=>(


<div
key={index}
className="bg-white rounded-3xl p-6 shadow-lg text-center hover:-translate-y-2 duration-300"
>


<div className="w-14 h-14 mx-auto rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-lg">

{item[0]}

</div>


<h3 className="mt-5 text-xl font-bold text-[#0B2D63]">

{item[1]}

</h3>


<p className="mt-3 text-gray-600 leading-7">

{item[2]}

</p>


</div>


))

}


</div>


</div>


</section>

      {/* ================= CTA ================= */}

      <CTA />

      <WhatsAppButton />

      <ScrollToTop />

      <Footer />
    </>
  );
}

export default Gujranwala;
