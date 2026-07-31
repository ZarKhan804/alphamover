import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function VehicleTransportation() {
  return (
    <>
      <Navbar />

      {/* Premium Hero Section */}

      <section
        className="relative h-[85vh] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://media.istockphoto.com/id/1339057752/photo/a-large-container-cargo-ship-in-motion.jpg?s=1024x1024&w=is&k=20&c=orxd4bJiIEbyQN-Aq3C4bum0IRPbDjpRNCNPd3aFxVQ=')",
        }}
      >

        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">

          <span className="uppercase tracking-[6px] text-orange-400 font-semibold">
            Alpha Packers Global Logistics
          </span>

          <h1 className="text-5xl lg:text-7xl font-extrabold mt-6">
            Worldwide Vehicle
            <br />
            Transportation Network
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-200 leading-8">
            Secure vehicle shipping solutions with advanced logistics,
            container transportation, professional handling and worldwide
            delivery services.
          </p>

          <div className="flex justify-center gap-5 mt-10">

            <button className="bg-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-orange-600 hover:scale-105 duration-300">
              Get Quote
            </button>

            <button className="border bg-white text-black border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black duration-300">
              Our Fleet
            </button>

          </div>

        </div>

      </section>



      {/* Video Section */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">


          <div className="relative rounded-3xl overflow-hidden shadow-2xl">

           <div>
            <img src="https://media.istockphoto.com/id/2157040201/photo/truck-carrying-forty-foot-container-leaving-port-terminal-with-ship-and-quay-crane-on-the.jpg?s=612x612&w=0&k=20&c=D4UJJ09jrr-lkrP_6FvIAj6-2PosXIzg-iQ_HcxD0iQ=" alt="" />
           </div>

            <div className="absolute inset-0 bg-black/30"></div>

          </div>



          <div>

            <span className="text-orange-500 uppercase tracking-widest font-semibold">
              Smart Transportation
            </span>


            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
              Moving Vehicles With Modern Logistics Technology
            </h2>


            <p className="text-gray-600 mt-6 leading-8">
              We combine international shipping solutions, secure
              transportation systems and expert teams to deliver vehicles
              safely across different locations.
            </p>


            <p className="text-gray-600 mt-4 leading-8">
              Our advanced logistics management ensures transparency,
              protection and timely delivery.
            </p>


            <button className="mt-7 bg-[#0B1F3A] text-white px-8 py-3 rounded-full hover:bg-orange-500 duration-300">
              Explore Services
            </button>


          </div>


        </div>

      </section>



      {/* Statistics */}

      <section className="py-16 bg-[#0B1F3A] text-white">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">


          <div className="text-center">

            <h2 className="text-5xl font-bold text-orange-400">
              15+
            </h2>

            <p className="mt-3">
              Years Experience
            </p>

          </div>


          <div className="text-center">

            <h2 className="text-5xl font-bold text-orange-400">
              8500+
            </h2>

            <p className="mt-3">
              Vehicles Delivered
            </p>

          </div>


          <div className="text-center">

            <h2 className="text-5xl font-bold text-orange-400">
              40+
            </h2>

            <p className="mt-3">
              Countries Covered
            </p>

          </div>


          <div className="text-center">

            <h2 className="text-5xl font-bold text-orange-400">
              24/7
            </h2>

            <p className="mt-3">
              Customer Support
            </p>

          </div>


        </div>

      </section>



      {/* Vehicle Categories */}

      <section className="py-20 bg-gray-100">

        <div className="max-w-7xl mx-auto px-6">


          <div className="text-center mb-12">

            <span className="text-orange-500 uppercase tracking-widest font-semibold">
              Our Expertise
            </span>

            <h2 className="text-4xl font-bold text-[#0B1F3A] mt-4">
              Vehicles We Transport
            </h2>

          </div>



          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">


            <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:scale-105 duration-500">

              <img
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=700"
                className="h-52 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-xl font-bold text-[#0B1F3A]">
                  Luxury Cars
                </h3>

                <p className="text-gray-600 mt-3">
                  Premium vehicle transportation with extra protection.
                </p>

              </div>

            </div>



            <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:scale-105 duration-500">

              <img
                src="https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=700"
                className="h-52 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-xl font-bold text-[#0B1F3A]">
                  Commercial Vehicles
                </h3>

                <p className="text-gray-600 mt-3">
                  Safe movement for business and fleet vehicles.
                </p>

              </div>

            </div>



            <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:scale-105 duration-500">

              <img
                src="https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=700"
                className="h-52 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-xl font-bold text-[#0B1F3A]">
                  Heavy Machinery
                </h3>

                <p className="text-gray-600 mt-3">
                  Industrial equipment transportation solutions.
                </p>

              </div>

            </div>



            <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:scale-105 duration-500">

              <img
                src="https://images.unsplash.com/photo-1563720223185-11003d516935?w=700"
                className="h-52 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-xl font-bold text-[#0B1F3A]">
                  Auto Fleet
                </h3>

                <p className="text-gray-600 mt-3">
                  Complete fleet logistics management.
                </p>

              </div>

            </div>


          </div>


        </div>

      </section>
      {/* Advanced Transportation Video Section */}

<section className="relative py-24 bg-[#0B1F3A] overflow-hidden">

<div className="absolute inset-0">
<section
  className="relative h-[80vh] bg-cover bg-center flex items-center"
  style={{
    backgroundImage:
      "url('https://media.istockphoto.com/id/1339057752/photo/a-large-container-cargo-ship-in-motion.jpg?s=1024x1024&w=is&k=20&c=orxd4bJiIEbyQN-Aq3C4bum0IRPbDjpRNCNPd3aFxVQ=')",
  }}
>

<div className="absolute inset-0 bg-black/60"></div>


<div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">

<span className="uppercase tracking-[5px] text-orange-400 font-semibold">
Alpha Packers Logistics
</span>


<h1 className="text-5xl lg:text-7xl font-extrabold mt-6">
Global Vehicle
<br/>
Transportation Services
</h1>


<p className="max-w-3xl mx-auto mt-8 text-lg text-gray-200 leading-8">
Professional vehicle transportation solutions with secure loading,
international shipping support and advanced logistics management.
</p>


<button className="mt-10 bg-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-orange-600 duration-300">
Book Vehicle Transport
</button>


</div>

</section>
</div>


<div className="relative z-10 max-w-7xl mx-auto px-6">


<div className="text-center text-white mb-14">

<span className="text-orange-400 uppercase tracking-[4px] font-semibold">
Smart Logistics
</span>

<h2 className="text-4xl lg:text-5xl font-bold mt-5">
Advanced Vehicle Transportation Technology
</h2>

<p className="text-gray-300 mt-5 max-w-3xl mx-auto leading-8">
Using modern logistics systems, tracking technology and
professional transportation methods to deliver vehicles safely.
</p>

</div>



<div className="grid md:grid-cols-3 gap-8">


<div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-3xl hover:scale-105 hover:shadow-2xl duration-500">

<h3 className="text-4xl font-bold text-orange-400">
98%
</h3>

<p className="text-white mt-3">
On Time Delivery Rate
</p>

</div>



<div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-3xl hover:scale-105 hover:shadow-2xl duration-500">

<h3 className="text-4xl font-bold text-orange-400">
5000+
</h3>

<p className="text-white mt-3">
Vehicles Transported
</p>

</div>



<div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-3xl hover:scale-105 hover:shadow-2xl duration-500">

<h3 className="text-4xl font-bold text-orange-400">
24/7
</h3>

<p className="text-white mt-3">
Customer Support
</p>

</div>


</div>


</div>

</section>



{/* Vehicle Categories */}

<section className="py-24 bg-white">

<div className="max-w-7xl mx-auto px-6">


<div className="text-center mb-14">

<h2 className="text-4xl font-bold text-[#0B1F3A]">
Vehicles We Transport
</h2>

<p className="text-gray-600 mt-4">
Complete transportation solutions for every vehicle type.
</p>

</div>



<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">


<div className="group bg-gray-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl duration-500">

<img
src="https://images.unsplash.com/photo-1542362567-b07e54358753?w=700"
className="h-52 w-full object-cover group-hover:scale-110 duration-500"
/>

<div className="p-6">

<h3 className="text-xl font-bold text-[#0B1F3A]">
Luxury Cars
</h3>

<p className="text-gray-600 mt-3">
Premium vehicle transportation with extra protection.
</p>

</div>

</div>




<div className="group bg-gray-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl duration-500">

<img
src="https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=700"
className="h-52 w-full object-cover group-hover:scale-110 duration-500"
/>

<div className="p-6">

<h3 className="text-xl font-bold text-[#0B1F3A]">
SUV Transport
</h3>

<p className="text-gray-600 mt-3">
Safe movement of personal and commercial SUVs.
</p>

</div>

</div>




<div className="group bg-gray-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl duration-500">

<img
src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=700"
className="h-52 w-full object-cover group-hover:scale-110 duration-500"
/>

<div className="p-6">

<h3 className="text-xl font-bold text-[#0B1F3A]">
Motor Bikes
</h3>

<p className="text-gray-600 mt-3">
Special handling for motorcycles and bikes.
</p>

</div>

</div>




<div className="group bg-gray-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl duration-500">

<img
src="https://media.istockphoto.com/id/1266783840/photo/loading-of-cargo-containers-to-airplane.jpg?s=1024x1024&w=is&k=20&c=d8iXpjIRErwMirbWxRxJ0TG3kLOvVoBghw37ROK4KQw="
className="h-52 w-full object-cover group-hover:scale-110 duration-500"
/>

<div className="p-6">

<h3 className="text-xl font-bold text-[#0B1F3A]">
Commercial Fleet
</h3>

<p className="text-gray-600 mt-3">
Business vehicle transportation solutions.
</p>

</div>

</div>


</div>

</div>

</section>



{/* Tracking Feature */}

<section className="py-24 bg-gray-100">

<div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">


<div>

<span className="text-orange-500 font-semibold uppercase tracking-widest">
Live Tracking
</span>


<h2 className="text-4xl font-bold text-[#0B1F3A] mt-5">
Track Your Vehicle Anytime Anywhere
</h2>


<p className="text-gray-600 mt-6 leading-8">
Our smart tracking system keeps you updated about your
vehicle location and transportation progress.
</p>


<div className="mt-8 space-y-5">


<div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl duration-300">

<h3 className="font-bold text-[#0B1F3A]">
GPS Monitoring
</h3>

<p className="text-gray-600 mt-2">
Real time location monitoring during transportation.
</p>

</div>



<div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl duration-300">

<h3 className="font-bold text-[#0B1F3A]">
Secure Updates
</h3>

<p className="text-gray-600 mt-2">
Receive updates about your vehicle movement.
</p>

</div>



</div>


</div>



<div className="relative">

<img
src="https://images.unsplash.com/photo-1580674684081-7617fbf3d745?w=900"
className="rounded-3xl shadow-2xl hover:scale-105 duration-500"
/>


<div className="absolute bottom-5 left-5 bg-orange-500 text-white px-6 py-4 rounded-2xl shadow-xl">

<p className="font-bold">
Vehicle Tracking Active
</p>

</div>


</div>


</div>

</section>
{/* FAQ Section */}

<section className="py-20 bg-gray-100">
<div className="max-w-5xl mx-auto px-6">

<h2 className="text-4xl font-bold text-center text-[#0B1F3A] mb-10">
Frequently Asked Questions
</h2>

<div className="space-y-5">

<div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl duration-300">
<h3 className="text-xl font-bold text-[#0B1F3A]">
How do you transport vehicles safely?
</h3>
<p className="text-gray-600 mt-3">
We use secure loading equipment, professional drivers and safety checks.
</p>
</div>


<div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl duration-300">
<h3 className="text-xl font-bold text-[#0B1F3A]">
Can you transport luxury vehicles?
</h3>
<p className="text-gray-600 mt-3">
Yes, we provide special care for luxury and expensive vehicles.
</p>
</div>


<div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl duration-300">
<h3 className="text-xl font-bold text-[#0B1F3A]">
Do you provide tracking service?
</h3>
<p className="text-gray-600 mt-3">
Yes, customers can get updates about transportation progress.
</p>
</div>

</div>

</div>
</section>


{/* Final CTA */}

<section className="py-20 bg-[#0B1F3A] text-white text-center">

<div className="max-w-4xl mx-auto px-6">

<h2 className="text-4xl font-bold">
Ready To Move Your Vehicle?
</h2>

<p className="mt-5 text-gray-300">
Contact Alpha Packers today for secure and professional vehicle transportation.
</p>

<button className="mt-8 bg-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-orange-600 duration-300">
Get Free Quote
</button>

</div>

</section>


<CTA />

<WhatsAppButton />

<ScrollToTop />

<Footer />

</>
);
}

export default VehicleTransportation;