import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function PackingServices(){
return(
<>
<Navbar />

{/* Hero */}
<section className="relative h-[75vh] bg-cover bg-center flex items-center"
style={{backgroundImage:"url('https://5.imimg.com/data5/DI/IA/MY-57118516/packing-service.png')"}}>
<div className="absolute inset-0 bg-black/60"></div>

<div className="relative z-10 max-w-5xl mx-auto text-center px-6 text-white">
<span className="text-orange-400 uppercase tracking-[5px] font-semibold">
Alpha Packers International
</span>

<h1 className="text-5xl lg:text-7xl font-extrabold mt-5">
Professional Packing Services
</h1>

<p className="text-gray-300 mt-6 text-lg leading-8">
Premium packing solutions for homes, offices and international
shipments with complete safety and professional handling.
</p>

<button className="mt-8 bg-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-orange-600 duration-300">
Get Free Quote
</button>

</div>
</section>


{/* Intro */}
<section className="py-20 bg-white">
<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

<img
src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYrhitjyPb--bKKjbPsZMvwG_wad1xt3GiXsQDot8VF4Kf6jVPIJJVIAc&s=10"
alt="packing"
className="rounded-3xl shadow-2xl hover:scale-105 duration-500"
/>

<div>
<span className="text-orange-500 font-semibold uppercase">
Our Packing Expertise
</span>

<h2 className="text-4xl font-bold text-[#0B1F3A] mt-4">
Safe Packing For Every Shipment
</h2>

<p className="text-gray-600 mt-6 leading-8">
We provide complete packing services using advanced materials,
modern techniques and experienced packing professionals.
</p>

<p className="text-gray-600 mt-4 leading-8">
From fragile items to heavy equipment, every product is handled
with maximum protection.
</p>

<div className="grid grid-cols-2 gap-5 mt-8">

<div className="bg-orange-50 p-5 rounded-2xl shadow hover:scale-105 duration-300">
<h3 className="text-3xl font-bold text-orange-500">
100%
</h3>
<p className="font-semibold">
Safe Packing
</p>
</div>

<div className="bg-orange-50 p-5 rounded-2xl shadow hover:scale-105 duration-300">
<h3 className="text-3xl font-bold text-orange-500">
24/7
</h3>
<p className="font-semibold">
Support
</p>
</div>

</div>
</div>
</div>
</section>


{/* Packing Cards */}
<section className="py-20 bg-gray-100">
<div className="max-w-7xl mx-auto px-6">

<div className="text-center mb-12">
<h2 className="text-4xl font-bold text-[#0B1F3A]">
Our Packing Solutions
</h2>

<p className="text-gray-600 mt-3">
Professional services designed for complete safety.
</p>
</div>


<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

<div className="bg-white p-7 rounded-3xl shadow-lg hover:scale-105 duration-300">
<div className="text-4xl">📦</div>
<h3 className="text-2xl font-bold mt-5 text-[#0B1F3A]">
Residential Packing
</h3>
<p className="text-gray-600 mt-3">
Complete home packing solutions with premium materials.
</p>
</div>


<div className="bg-white p-7 rounded-3xl shadow-lg hover:scale-105 duration-300">
<div className="text-4xl">🏢</div>
<h3 className="text-2xl font-bold mt-5 text-[#0B1F3A]">
Office Packing
</h3>
<p className="text-gray-600 mt-3">
Safe packing of furniture, documents and equipment.
</p>
</div>


<div className="bg-white p-7 rounded-3xl shadow-lg hover:scale-105 duration-300">
<div className="text-4xl">🌍</div>
<h3 className="text-2xl font-bold mt-5 text-[#0B1F3A]">
International Packing
</h3>
<p className="text-gray-600 mt-3">
Export quality packing for worldwide shipments.
</p>
</div>

</div>
</div>
</section>
{/* Packing Process */}

<section className="py-20 bg-white">
<div className="max-w-7xl mx-auto px-6">

<div className="text-center mb-12">
<h2 className="text-4xl font-bold text-[#0B1F3A]">
Our Smart Packing Process
</h2>
<p className="text-gray-600 mt-3">
Professional step by step packing system for complete protection.
</p>
</div>

<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

<div className="bg-gray-100 p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl duration-300">
<div className="text-4xl">🔍</div>
<h3 className="text-xl font-bold text-orange-500 mt-4">
Item Inspection
</h3>
<p className="text-gray-600 mt-3">
We inspect every item and select the best packing method.
</p>
</div>

<div className="bg-gray-100 p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl duration-300">
<div className="text-4xl">📦</div>
<h3 className="text-xl font-bold text-orange-500 mt-4">
Professional Packing
</h3>
<p className="text-gray-600 mt-3">
Furniture, electronics and fragile items packed safely.
</p>
</div>

<div className="bg-gray-100 p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl duration-300">
<div className="text-4xl">🏷️</div>
<h3 className="text-xl font-bold text-orange-500 mt-4">
Smart Labeling
</h3>
<p className="text-gray-600 mt-3">
Packages are labeled for easy identification.
</p>
</div>

<div className="bg-gray-100 p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-xl duration-300">
<div className="text-4xl">🚚</div>
<h3 className="text-xl font-bold text-orange-500 mt-4">
Safe Loading
</h3>
<p className="text-gray-600 mt-3">
Packed items are loaded carefully for transportation.
</p>
</div>

</div>
</div>
</section>


{/* Premium Packing Services */}

<section className="py-20 bg-gray-100">
<div className="max-w-7xl mx-auto px-6">

<div className="text-center mb-12">
<h2 className="text-4xl font-bold text-[#0B1F3A]">
Premium Packing Solutions
</h2>
<p className="text-gray-600 mt-3">
Complete packing services designed for every requirement.
</p>
</div>

<div className="grid md:grid-cols-3 gap-8">

<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">
<h3 className="text-2xl font-bold text-orange-500">
Home Packing
</h3>
<p className="text-gray-600 mt-4">
Complete household packing including furniture, kitchen items and personal belongings.
</p>
</div>

<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">
<h3 className="text-2xl font-bold text-orange-500">
Office Packing
</h3>
<p className="text-gray-600 mt-4">
Secure packing of office furniture, documents and IT equipment.
</p>
</div>

<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">
<h3 className="text-2xl font-bold text-orange-500">
International Packing
</h3>
<p className="text-gray-600 mt-4">
Export standard packing solutions for international shipments.
</p>
</div>

</div>
</div>
</section>


{/* Why Choose */}

<section className="py-20 bg-white">
<div className="max-w-7xl mx-auto px-6">

<div className="text-center mb-12">
<h2 className="text-4xl font-bold text-[#0B1F3A]">
Why Choose Alpha Packers?
</h2>
</div>

<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

<div className="bg-gray-50 p-6 rounded-2xl shadow hover:scale-105 duration-300">
<h3 className="text-xl font-bold text-[#0B1F3A]">
Experienced Team
</h3>
<p className="text-gray-600 mt-3">
Trained professionals handle every packing task.
</p>
</div>

<div className="bg-gray-50 p-6 rounded-2xl shadow hover:scale-105 duration-300">
<h3 className="text-xl font-bold text-[#0B1F3A]">
Quality Material
</h3>
<p className="text-gray-600 mt-3">
Strong and reliable packing materials are used.
</p>
</div>

<div className="bg-gray-50 p-6 rounded-2xl shadow hover:scale-105 duration-300">
<h3 className="text-xl font-bold text-[#0B1F3A]">
Safe Delivery
</h3>
<p className="text-gray-600 mt-3">
Maximum protection during transportation.
</p>
</div>

<div className="bg-gray-50 p-6 rounded-2xl shadow hover:scale-105 duration-300">
<h3 className="text-xl font-bold text-[#0B1F3A]">
24/7 Support
</h3>
<p className="text-gray-600 mt-3">
Always available for customer assistance.
</p>
</div>

</div>
</div>
</section>

{/* Customer Reviews */}

<section className="py-20 bg-gray-100">
<div className="max-w-7xl mx-auto px-6">

<div className="text-center mb-12">
<h2 className="text-4xl font-bold text-[#0B1F3A]">
What Our Customers Say
</h2>
<p className="text-gray-600 mt-3">
Trusted by customers for safe and professional packing services.
</p>
</div>

<div className="grid md:grid-cols-3 gap-8">

<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-xl duration-300">
<p className="text-gray-600 italic">
"Excellent packing quality. My furniture was delivered safely without any damage."
</p>
<h3 className="mt-5 font-bold text-[#0B1F3A]">
Ahmed Khan
</h3>
</div>

<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-xl duration-300">
<p className="text-gray-600 italic">
"Professional team and very quick service. Highly recommended."
</p>
<h3 className="mt-5 font-bold text-[#0B1F3A]">
Usman Ali
</h3>
</div>

<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-xl duration-300">
<p className="text-gray-600 italic">
"Best packing company with quality material and great support."
</p>
<h3 className="mt-5 font-bold text-[#0B1F3A]">
Sarah Khan
</h3>
</div>

</div>
</div>
</section>


{/* FAQ */}

<section className="py-20 bg-white">
<div className="max-w-5xl mx-auto px-6">

<div className="text-center mb-12">
<h2 className="text-4xl font-bold text-[#0B1F3A]">
Frequently Asked Questions
</h2>
<p className="text-gray-600 mt-3">
Everything you need to know about our packing services.
</p>
</div>


<div className="space-y-5">

<div className="bg-gray-100 p-6 rounded-2xl shadow">
<h3 className="text-xl font-bold text-[#0B1F3A]">
Do you provide packing material?
</h3>
<p className="text-gray-600 mt-3">
Yes, we provide boxes, bubble wrap, tapes and premium packing materials.
</p>
</div>


<div className="bg-gray-100 p-6 rounded-2xl shadow">
<h3 className="text-xl font-bold text-[#0B1F3A]">
Can you pack fragile items?
</h3>
<p className="text-gray-600 mt-3">
Yes, our experts safely pack glass items, electronics and valuable products.
</p>
</div>


<div className="bg-gray-100 p-6 rounded-2xl shadow">
<h3 className="text-xl font-bold text-[#0B1F3A]">
Do you offer complete moving services?
</h3>
<p className="text-gray-600 mt-3">
Yes, we provide packing, loading and relocation solutions.
</p>
</div>

</div>

</div>
</section>



{/* CTA */}

<section className="py-20 bg-[#0B1F3A] text-white">
<div className="max-w-5xl mx-auto px-6 text-center">

<h2 className="text-4xl lg:text-5xl font-bold">
Need Professional Packing Service?
</h2>

<p className="text-gray-300 mt-5 leading-8">
Contact Alpha Packers today and get a safe, reliable and affordable packing solution.
</p>

<button className="mt-8 bg-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-orange-600 duration-300">
Get Free Quote
</button>

</div>
</section>



{/* Common Components */}

<CTA />

<WhatsAppButton />

<ScrollToTop />

<Footer />

</>
);
}

export default PackingServices;