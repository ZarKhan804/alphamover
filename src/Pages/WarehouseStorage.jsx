import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function WarehouseStorage() {
return (
<>
<Navbar />

{/* Hero Section */}

<section
className="relative h-[75vh] bg-cover bg-center flex items-center"
style={{
backgroundImage:
"url('https://media.istockphoto.com/id/1318116802/photo/shipping-team-conversing-outdoors-at-inland-container-port.jpg?s=1024x1024&w=is&k=20&c=iFMIy2uDJArQC5HfWaSIuJ61PuXtGq3CsABtWDsUAQE=')"
}}
>

<div className="absolute inset-0 bg-black/60"></div>

<div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">

<span className="uppercase tracking-[5px] text-orange-400 font-semibold">
Alpha Packers Logistics
</span>

<h1 className="text-5xl lg:text-7xl font-extrabold mt-6">
International Warehouse
<br/>
Storage Solutions
</h1>

<p className="max-w-3xl mx-auto mt-8 text-lg text-gray-200 leading-8">
Professional warehouse storage and logistics services with
advanced security, container management and reliable solutions
for businesses worldwide.
</p>

<button className="mt-10 bg-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-orange-600 duration-300">
Get Storage Quote
</button>

</div>

</section>


{/* Introduction */}

<section className="py-24 bg-white">

<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">

<img
src="https://images.unsplash.com/photo-1553413077-190dd305871c?w=900"
alt="warehouse"
className="rounded-3xl shadow-2xl hover:scale-105 duration-500"
/>

<div>

<span className="text-orange-500 uppercase tracking-[4px] font-semibold">
Smart Storage
</span>

<h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-5">
Modern Warehouse Facilities For Every Need
</h2>

<p className="text-gray-600 mt-7 leading-8">
Alpha Packers provides secure storage spaces designed for
household goods, office equipment, commercial inventory and
valuable products.
</p>

<p className="text-gray-600 mt-5 leading-8">
Our professional warehouse management system ensures your items
remain protected, organized and ready whenever you need them.
</p>

<div className="grid grid-cols-2 gap-5 mt-10">

<div className="bg-orange-50 p-6 rounded-2xl">
<h3 className="text-3xl font-bold text-orange-500">
24/7
</h3>
<p className="mt-2 font-semibold">
Security Monitoring
</p>
</div>

<div className="bg-orange-50 p-6 rounded-2xl">
<h3 className="text-3xl font-bold text-orange-500">
100%
</h3>
<p className="mt-2 font-semibold">
Safe Storage
</p>
</div>

</div>

</div>

</div>

</section>


{/* Storage Solutions */}

<section className="py-20 bg-gray-100">

<div className="max-w-7xl mx-auto px-6">

<div className="text-center mb-14">

<span className="text-orange-500 uppercase tracking-[4px] font-semibold">
Our Solutions
</span>

<h2 className="text-4xl font-bold text-[#0B1F3A] mt-4">
Complete Storage Services
</h2>

</div>


<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">


<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<div className="text-5xl">
🏭
</div>

<h3 className="text-xl font-bold mt-5 text-[#0B1F3A]">
Business Storage
</h3>

<p className="text-gray-600 mt-3">
Safe storage solutions for companies and commercial inventory.
</p>

</div>


<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<div className="text-5xl">
📦
</div>

<h3 className="text-xl font-bold mt-5 text-[#0B1F3A]">
Household Storage
</h3>

<p className="text-gray-600 mt-3">
Secure space for furniture and personal belongings.
</p>

</div>


<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<div className="text-5xl">
🚢
</div>

<h3 className="text-xl font-bold mt-5 text-[#0B1F3A]">
Cargo Storage
</h3>

<p className="text-gray-600 mt-3">
Temporary storage for imported and exported cargo.
</p>

</div>


<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<div className="text-5xl">
🌍
</div>

<h3 className="text-xl font-bold mt-5 text-[#0B1F3A]">
International Storage
</h3>

<p className="text-gray-600 mt-3">
Global relocation storage support.
</p>

</div>


</div>

</div>

</section>

{/* Security Features */}

<section className="py-20 bg-white">
<div className="max-w-7xl mx-auto px-6">

<div className="text-center mb-14">

<span className="text-orange-500 uppercase tracking-[4px] font-semibold">
Warehouse Advantage
</span>

<h2 className="text-4xl font-bold text-[#0B1F3A] mt-4">
Why Choose Our Storage Facility
</h2>

<p className="text-gray-600 mt-4 max-w-3xl mx-auto">
We provide secure, organized and professional storage solutions
with modern systems to protect your valuable belongings.
</p>

</div>


<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">


<div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<div className="text-5xl">
🔒
</div>

<h3 className="text-2xl font-bold text-[#0B1F3A] mt-5">
Advanced Security
</h3>

<p className="text-gray-600 mt-4 leading-7">
24/7 monitoring systems and professional security staff keep
your goods completely protected.
</p>

</div>


<div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<div className="text-5xl">
📋
</div>

<h3 className="text-2xl font-bold text-[#0B1F3A] mt-5">
Inventory Control
</h3>

<p className="text-gray-600 mt-4 leading-7">
Complete tracking and management system helps organize every item.
</p>

</div>


<div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<div className="text-5xl">
🌡️
</div>

<h3 className="text-2xl font-bold text-[#0B1F3A] mt-5">
Safe Environment
</h3>

<p className="text-gray-600 mt-4 leading-7">
Clean and maintained storage environment protects your products.
</p>

</div>


<div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<div className="text-5xl">
🚚
</div>

<h3 className="text-2xl font-bold text-[#0B1F3A] mt-5">
Pickup Service
</h3>

<p className="text-gray-600 mt-4 leading-7">
We collect your belongings safely from your location.
</p>

</div>


<div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<div className="text-5xl">
🏢
</div>

<h3 className="text-2xl font-bold text-[#0B1F3A] mt-5">
Business Storage
</h3>

<p className="text-gray-600 mt-4 leading-7">
Perfect storage options for companies, shops and industries.
</p>

</div>


<div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<div className="text-5xl">
🌐
</div>

<h3 className="text-2xl font-bold text-[#0B1F3A] mt-5">
Global Logistics
</h3>

<p className="text-gray-600 mt-4 leading-7">
Storage support for international moving and cargo services.
</p>

</div>


</div>

</div>
</section>



{/* Storage Process */}

<section className="py-20 bg-[#0B1F3A] text-white">

<div className="max-w-7xl mx-auto px-6">


<div className="text-center mb-14">

<span className="text-orange-400 uppercase tracking-[4px] font-semibold">
Our Process
</span>

<h2 className="text-4xl font-bold mt-4">
Simple Storage Process
</h2>

</div>


<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">


<div className="bg-white/10 backdrop-blur p-8 rounded-3xl hover:scale-105 duration-300">

<div className="text-4xl font-bold text-orange-400">
01
</div>

<h3 className="text-xl font-bold mt-5">
Collection
</h3>

<p className="text-gray-300 mt-3">
Our team collects your items safely from your location.
</p>

</div>


<div className="bg-white/10 backdrop-blur p-8 rounded-3xl hover:scale-105 duration-300">

<div className="text-4xl font-bold text-orange-400">
02
</div>

<h3 className="text-xl font-bold mt-5">
Inspection
</h3>

<p className="text-gray-300 mt-3">
Every item is checked and recorded before storage.
</p>

</div>


<div className="bg-white/10 backdrop-blur p-8 rounded-3xl hover:scale-105 duration-300">

<div className="text-4xl font-bold text-orange-400">
03
</div>

<h3 className="text-xl font-bold mt-5">
Secure Storage
</h3>

<p className="text-gray-300 mt-3">
Items are placed in our organized warehouse facility.
</p>

</div>


<div className="bg-white/10 backdrop-blur p-8 rounded-3xl hover:scale-105 duration-300">

<div className="text-4xl font-bold text-orange-400">
04
</div>

<h3 className="text-xl font-bold mt-5">
Safe Delivery
</h3>

<p className="text-gray-300 mt-3">
We deliver your goods whenever you require.
</p>

</div>


</div>

</div>

</section>
{/* Storage Plans */}

<section className="py-20 bg-gray-100">
<div className="max-w-7xl mx-auto px-6">

<div className="text-center mb-14">

<span className="text-orange-500 uppercase tracking-[4px] font-semibold">
Flexible Plans
</span>

<h2 className="text-4xl font-bold text-[#0B1F3A] mt-4">
Storage Options For Everyone
</h2>

<p className="text-gray-600 mt-4">
Choose storage plans according to your business and personal needs.
</p>

</div>


<div className="grid md:grid-cols-3 gap-8">


<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<h3 className="text-2xl font-bold text-[#0B1F3A]">
Basic Storage
</h3>

<p className="text-orange-500 text-4xl font-bold mt-5">
Small
</p>

<ul className="mt-6 space-y-3 text-gray-600">

<li>✔ Household Items</li>
<li>✔ Secure Space</li>
<li>✔ Easy Access</li>
<li>✔ Flexible Duration</li>

</ul>

</div>



<div className="bg-[#0B1F3A] text-white p-8 rounded-3xl shadow-2xl hover:scale-105 duration-300">

<h3 className="text-2xl font-bold">
Business Storage
</h3>

<p className="text-orange-400 text-4xl font-bold mt-5">
Pro
</p>

<ul className="mt-6 space-y-3 text-gray-200">

<li>✔ Inventory Management</li>
<li>✔ Commercial Space</li>
<li>✔ Priority Support</li>
<li>✔ Safe Handling</li>

</ul>

</div>



<div className="bg-white p-8 rounded-3xl shadow-lg hover:scale-105 hover:shadow-2xl duration-300">

<h3 className="text-2xl font-bold text-[#0B1F3A]">
Premium Storage
</h3>

<p className="text-orange-500 text-4xl font-bold mt-5">
VIP
</p>

<ul className="mt-6 space-y-3 text-gray-600">

<li>✔ International Cargo</li>
<li>✔ Maximum Security</li>
<li>✔ Complete Support</li>
<li>✔ Long Term Storage</li>

</ul>

</div>


</div>

</div>
</section>



{/* Reviews */}

<section className="py-20 bg-white">

<div className="max-w-7xl mx-auto px-6">


<div className="text-center mb-12">

<h2 className="text-4xl font-bold text-[#0B1F3A]">
Client Feedback
</h2>

<p className="text-gray-600 mt-3">
Trusted by customers for reliable warehouse services.
</p>

</div>


<div className="grid md:grid-cols-3 gap-8">


<div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 duration-300">

<p className="text-gray-600 leading-7">
"Excellent warehouse service. My products were stored safely
and delivered on time."
</p>

<h3 className="font-bold text-[#0B1F3A] mt-5">
Ahmed Khan
</h3>

</div>


<div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 duration-300">

<p className="text-gray-600 leading-7">
"Professional team and very secure storage facility.
Highly recommended."
</p>

<h3 className="font-bold text-[#0B1F3A] mt-5">
Bilal Ahmed
</h3>

</div>


<div className="bg-gray-100 p-8 rounded-3xl shadow-lg hover:scale-105 duration-300">

<p className="text-gray-600 leading-7">
"Best logistics partner for business storage and inventory."
</p>

<h3 className="font-bold text-[#0B1F3A] mt-5">
Usman Ali
</h3>

</div>


</div>

</div>

</section>



{/* FAQ */}

<section className="py-20 bg-gray-100">

<div className="max-w-5xl mx-auto px-6">

<div className="text-center mb-12">

<h2 className="text-4xl font-bold text-[#0B1F3A]">
Frequently Asked Questions
</h2>

</div>


<div className="space-y-5">


<div className="bg-white p-6 rounded-2xl shadow">

<h3 className="text-xl font-bold text-[#0B1F3A]">
What items can you store?
</h3>

<p className="text-gray-600 mt-3">
We store furniture, office equipment, commercial products
and household belongings.
</p>

</div>



<div className="bg-white p-6 rounded-2xl shadow">

<h3 className="text-xl font-bold text-[#0B1F3A]">
Is warehouse security available 24/7?
</h3>

<p className="text-gray-600 mt-3">
Yes, our facility uses professional security and monitoring systems.
</p>

</div>



<div className="bg-white p-6 rounded-2xl shadow">

<h3 className="text-xl font-bold text-[#0B1F3A]">
Do you provide pickup and delivery?
</h3>

<p className="text-gray-600 mt-3">
Yes, we provide complete collection and delivery services.
</p>

</div>


</div>

</div>

</section>



<CTA />

<WhatsAppButton />

<ScrollToTop />

<Footer />


</>
);
}

export default WarehouseStorage;