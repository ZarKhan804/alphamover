import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function OfficeRelocation() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}

      <section
        className="relative min-h-[70vh] md:min-h-[75vh] flex items-center justify-center bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600')",
        }}
      >

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 text-center">

          <span className="uppercase tracking-[3px] md:tracking-[5px] text-orange-400 font-semibold text-sm md:text-base">
            Alpha Packers Corporate Solutions
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mt-5 leading-tight">
            Professional Office Relocation Services
          </h1>

          <p className="mt-6 md:mt-8 text-base sm:text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-7 md:leading-8">
            Move your office without stress. Alpha Packers provides complete
            corporate relocation solutions including packing, transportation,
            furniture handling and professional setup.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-5 mt-8">

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-3 md:px-8 md:py-4 rounded-xl font-bold shadow-xl duration-300">
              Get Free Quote
            </button>

            <button className="border bg-white text-black border-white text-white px-7 py-3 md:px-8 md:py-4 rounded-xl font-bold hover:bg-white hover:text-[#0B1F3A] duration-300">
              Contact Us
            </button>

          </div>

        </div>

      </section>
      {/* Introduction Section */}

<section className="py-16 md:py-24 bg-white">

  <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-10 md:gap-16 items-center">


    {/* Image */}

    <div className="relative">

      <img
        src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000"
        alt="Office Moving"
        className="w-full h-[350px] sm:h-[450px] md:h-[550px] object-cover rounded-3xl shadow-2xl"
      />


      <div className="absolute bottom-5 left-5 bg-white shadow-xl rounded-2xl px-5 py-4">

        <h3 className="text-3xl font-bold text-orange-500">
          15+
        </h3>

        <p className="text-gray-600 font-semibold">
          Years Experience
        </p>

      </div>


    </div>



    {/* Content */}

    <div>

      <span className="uppercase tracking-[3px] text-orange-500 font-semibold text-sm">
        Corporate Moving Experts
      </span>


      <h2 className="text-3xl md:text-5xl font-extrabold text-[#0B1F3A] mt-5 leading-tight">
        Complete Office Relocation Solutions For Modern Businesses
      </h2>


      <p className="text-gray-600 mt-6 leading-8 text-base md:text-lg">
        Alpha Packers helps companies relocate their offices safely and
        efficiently. From small offices to large corporate buildings,
        our experienced team manages every step of the moving process.
      </p>


      <p className="text-gray-600 mt-5 leading-8 text-base md:text-lg">
        We provide professional packing, furniture handling, IT equipment
        transportation, loading, unloading and complete office setup
        services with maximum security.
      </p>



      {/* Stats */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">


        <div className="bg-orange-50 rounded-2xl p-6">

          <h3 className="text-3xl font-bold text-orange-500">
            500+
          </h3>

          <p className="text-gray-700 mt-2 font-semibold">
            Offices Shifted
          </p>

        </div>



        <div className="bg-orange-50 rounded-2xl p-6">

          <h3 className="text-3xl font-bold text-orange-500">
            100%
          </h3>

          <p className="text-gray-700 mt-2 font-semibold">
            Safe Delivery
          </p>

        </div>


      </div>


    </div>


  </div>


</section>
{/* Why Choose Us Section */}

<section className="py-16 md:py-24 bg-gray-100">

  <div className="max-w-7xl mx-auto px-5 sm:px-8">


    <div className="text-center mb-12">

      <span className="uppercase tracking-[3px] text-orange-500 font-semibold text-sm">
        Why Choose Alpha Packers
      </span>


      <h2 className="text-3xl md:text-5xl font-extrabold text-[#0B1F3A] mt-5">
        Reliable Partner For Your Office Move
      </h2>


      <p className="text-gray-600 mt-5 max-w-3xl mx-auto leading-8">
        We provide professional relocation services with experienced staff,
        secure transportation and modern moving solutions for every business.
      </p>


    </div>



    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">


      {[
        {
          icon: "📦",
          title: "Secure Packing",
          desc: "High quality packing materials protect your office equipment and valuable items."
        },
        {
          icon: "🚛",
          title: "Safe Transportation",
          desc: "Modern vehicles and professional drivers ensure secure delivery."
        },
        {
          icon: "👨‍💼",
          title: "Expert Team",
          desc: "Skilled professionals handle your complete office relocation process."
        },
        {
          icon: "💬",
          title: "24/7 Support",
          desc: "Our support team is always available whenever you need assistance."
        }
      ].map((item,index)=>(


        <div
        key={index}
        className="bg-white rounded-3xl p-7 shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-500"
        >


          <div className={`w-16 h-16 rounded-full ${
            index % 2 === 0 ? "bg-orange-500" : "bg-[#0B1F3A]"
          } flex items-center justify-center text-3xl text-white`}>

            {item.icon}

          </div>



          <h3 className="text-xl md:text-2xl font-bold text-[#0B1F3A] mt-6">
            {item.title}
          </h3>


          <p className="text-gray-600 mt-4 leading-7">
            {item.desc}
          </p>


        </div>


      ))}


    </div>


  </div>

</section>
{/* Moving Process */}

<section className="py-16 md:py-20 bg-white">

  <div className="max-w-7xl mx-auto px-5 sm:px-8">


    <div className="text-center mb-12">

      <h2 className="text-3xl md:text-5xl font-bold text-[#0B1F3A]">
        Our Office Moving Process
      </h2>


      <p className="text-gray-600 mt-4 leading-7">
        Simple and secure relocation process from planning to final setup.
      </p>

    </div>



    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">


      {[
        ["01","Planning","We create a complete moving plan according to your office needs."],
        ["02","Packing","Safe packing of furniture, documents and office equipment."],
        ["03","Transport","Secure transportation with professional handling."],
        ["04","Setup","Complete office arrangement at your new location."]
      ].map((item,index)=>(


        <div
        key={index}
        className="bg-gray-100 p-7 rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 duration-500 text-center"
        >


          <div className="w-14 h-14 mx-auto rounded-full bg-orange-500 text-white flex items-center justify-center text-xl font-bold">
            {item[0]}
          </div>


          <h3 className="text-xl font-bold text-[#0B1F3A] mt-5">
            {item[1]}
          </h3>


          <p className="text-gray-600 mt-3 leading-7">
            {item[2]}
          </p>


        </div>


      ))}


    </div>


  </div>

</section>
{/* CTA Section */}

<section className="py-16 md:py-20 bg-[#0B1F3A]">

  <div className="max-w-5xl mx-auto px-5 text-center">

    <h2 className="text-3xl md:text-5xl font-bold text-white">
      Ready To Move Your Office?
    </h2>


    <p className="text-gray-300 mt-5 leading-8 max-w-3xl mx-auto">
      Contact Alpha Packers today for professional office relocation
      services with safe packing, secure transportation and complete setup.
    </p>


    <button className="mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold duration-300 shadow-xl">
      Get Free Quote
    </button>


  </div>

</section>



{/* Extra Components */}

<CTA />

<WhatsAppButton />

<ScrollToTop />

<Footer />


</>

  );
}

export default OfficeRelocation;