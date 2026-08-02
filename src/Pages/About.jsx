import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function About() {
  return (
    <>
      {/* Navbar */}
      <Navbar />
      {/* About Hero Section */}

      <section
        className="relative min-h-[80vh] flex items-center justify-center bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1600')",
        }}
      >
        {/* Overlay */}

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white mt-6 leading-tight">
            Alpha Packers
            <span className="text-orange-400"> Logistics Services</span>
          </h1>

          <div className="flex flex-col sm:flex-row justify-center gap-5 mt-10">
            <button className="bg-orange-500 hover:bg-orange-600 duration-300 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl">
              Get A Free Quote
            </button>

            <button className="border-2 bg-white text-black border-white  px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-[#06182F] duration-300">
              Explore Services
            </button>
          </div>
        </div>
      </section>
      {/* Company Introduction */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}

            <div>
              <img
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900"
                alt="Alpha Packers"
                className="rounded-3xl shadow-2xl w-full h-[550px] object-cover"
              />
            </div>

            {/* Right */}

            <div>
              <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
                Who We Are
              </span>

              <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-5">
                Professional Packers & Movers Since 2010
              </h2>

              <p className="text-gray-600 mt-8 leading-8">
                Alpha Packers provides reliable packing, moving, warehousing,
                office relocation, international moving and cargo services. Our
                mission is to make every relocation simple, affordable and
                completely secure.
              </p>

              <p className="text-gray-600 mt-6 leading-8">
                With years of experience and thousands of successful projects,
                our trained professionals handle every shipment with the highest
                level of care and attention.
              </p>

              <div className="grid grid-cols-2 gap-6 mt-10">
                <div className="bg-orange-50 p-6 rounded-2xl">
                  <h3 className="text-3xl font-bold text-orange-500">15+</h3>

                  <p className="mt-2 font-semibold">Years Experience</p>
                </div>

                <div className="bg-orange-50 p-6 rounded-2xl">
                  <h3 className="text-3xl font-bold text-orange-500">25K+</h3>

                  <p className="mt-2 font-semibold">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}

      <section className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
              Our Mission & Vision
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
              We Move More Than Just Boxes
            </h2>

            <p className="max-w-3xl mx-auto mt-6 text-gray-600 leading-8">
              Alpha Packers believes every move should be safe, affordable,
              transparent and stress-free. Our experienced team works with
              complete dedication to deliver the highest quality relocation
              services.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 mt-20">
            {/* Mission */}

            <div className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 p-10 shadow-xl hover:shadow-2xl hover:-translate-y-4 duration-500">
              <div className="absolute left-0 top-0 h-full w-0 bg-gradient-to-b from-orange-500 to-[#0B1F3A] group-hover:w-2 duration-500"></div>

              <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-orange-400/10 blur-3xl opacity-0 group-hover:opacity-100 duration-500"></div>

              <div className="relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-orange-500 text-white flex items-center justify-center text-5xl shadow-xl group-hover:bg-[#0B1F3A] group-hover:rotate-12 group-hover:scale-110 duration-500">
                  🚚
                </div>

                <h3 className="text-3xl font-bold text-[#0B1F3A] mt-8 group-hover:text-orange-500 duration-300">
                  Our Mission
                </h3>

                <p className="text-gray-600 leading-8 mt-6 group-hover:text-gray-700 duration-300">
                  Our mission is to deliver world-class packing and moving
                  solutions that provide safety, reliability and complete
                  customer satisfaction. Every relocation is handled with
                  professionalism and modern logistics.
                </p>

                <div className="mt-8 h-1 w-12 rounded-full bg-orange-500 group-hover:w-28 duration-500"></div>
              </div>
            </div>

            {/* Vision */}

            <div className="group relative overflow-hidden rounded-3xl bg-white border border-gray-200 p-10 shadow-xl hover:shadow-2xl hover:-translate-y-4 duration-500">
              <div className="absolute left-0 top-0 h-full w-0 bg-gradient-to-b from-[#0B1F3A] to-orange-500 group-hover:w-2 duration-500"></div>

              <div className="absolute -bottom-20 -left-20 w-52 h-52 rounded-full bg-blue-500/10 blur-3xl opacity-0 group-hover:opacity-100 duration-500"></div>

              <div className="relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-[#0B1F3A] text-white flex items-center justify-center text-5xl shadow-xl group-hover:bg-orange-500 group-hover:rotate-12 group-hover:scale-110 duration-500">
                  🌍
                </div>

                <h3 className="text-3xl font-bold text-[#0B1F3A] mt-8 group-hover:text-orange-500 duration-300">
                  Our Vision
                </h3>

                <p className="text-gray-600 leading-8 mt-6 group-hover:text-gray-700 duration-300">
                  Our vision is to become one of the most trusted logistics and
                  relocation companies by providing innovative, secure and
                  customer-focused moving solutions across Pakistan and
                  internationally.
                </p>

                <div className="mt-8 h-1 w-12 rounded-full bg-[#0B1F3A] group-hover:w-28 group-hover:bg-orange-500 duration-500"></div>
              </div>
            </div>
          </div>
        </div>



{/* ================== SEO ARTICLE 02 ================== */}

<section className="py-16 md:py-20">
  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="text-center mb-12">
      <span className="uppercase tracking-[3px] text-orange-500 font-semibold text-sm">
        AlphaPackers.pk
      </span>

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mt-4 leading-tight">
        Complete Relocation and Logistics Solutions Across Pakistan
      </h2>

      <p className="text-black mt-5 max-w-3xl mx-auto leading-8 text-sm sm:text-base">
        Reliable packing, transportation, office relocation, furniture moving,
        cargo handling and logistics services designed to make every move safe,
        efficient and stress-free.
      </p>
    </div>

    <div className="max-w-4xl mx-auto space-y-7 text-gray-200 leading-8 text-justify text-sm sm:text-base">

      <h3 className="text-2xl font-bold text-orange-500">
        Your Trusted Moving Partner
      </h3>

      <p className="text-black">
        Relocating to a new home or office is an important milestone, but it can
        also become challenging without the right moving company. At
        <strong> AlphaPackers.pk </strong>, we are committed to providing
        professional relocation and logistics solutions that help individuals,
        families and businesses move with confidence. Our experienced team
        understands that every customer has unique requirements, so we carefully
        plan each project to deliver reliable, organized and affordable moving
        services throughout Pakistan.
      </p>

      <p className="text-black">
        We believe that successful relocation starts with proper preparation.
        Before moving day, our specialists evaluate your requirements, identify
        fragile items and recommend suitable packing methods. By using durable
        cartons, bubble wrapping, protective covers and secure loading
        techniques, we minimize the risk of damage during transportation. Our
        attention to detail allows customers to enjoy a smooth relocation
        experience without unnecessary stress.
      </p>

      <h3 className="text-2xl font-bold text-orange-500">
        Modern Packing and Secure Transportation
      </h3>

      <p className="text-black">
        Packing is one of the most important stages of any relocation project.
        Poor packaging can lead to damaged furniture, broken electronics or
        misplaced belongings. AlphaPackers.pk uses professional packing
        materials that provide excellent protection for household goods, office
        equipment and valuable items. Every package is carefully labeled and
        organized to make unloading and unpacking easier at the destination.
      </p>

      <p className="text-black">
        Our transportation fleet is designed to support both small and large
        moving projects. Whether you are shifting a single apartment or an
        entire corporate office, our vehicles are selected according to the
        volume of goods being transported. Professional drivers follow safe
        transportation practices to ensure timely delivery while maintaining the
        highest standards of security throughout the journey.
      </p>

      <h3 className="text-2xl font-bold text-orange-500">
        Office Relocation and Commercial Moving
      </h3>

      <p className="text-black">
        Businesses require efficient relocation because unnecessary delays can
        affect productivity and customer service. Our office relocation services
        include packing workstations, computers, confidential files, office
        furniture and business equipment with great care. We coordinate every
        stage of the relocation process to reduce downtime and help businesses
        resume operations as quickly as possible. Our organized approach allows
        companies to relocate without disrupting their daily workflow.
      </p>

      <h3 className="text-2xl font-bold text-orange-500">
        Serving Customers Across Pakistan
      </h3>

      <p className="text-black">
        AlphaPackers.pk proudly serves customers in major cities and surrounding
        regions across Pakistan. Whether your relocation is local or
        long-distance, our trained professionals are prepared to deliver the
        same level of quality, safety and customer care. We continuously improve
        our services by adopting modern logistics solutions and maintaining
        professional standards that customers can trust. Our mission is to make
        every move simple, secure and cost-effective while building lasting
        relationships through dependable service.
      </p>

      <p className="text-black">
        Choosing the right moving company is one of the most important decisions
        during relocation. With experienced movers, high-quality packing
        materials, dependable transportation and customer-focused service,
        AlphaPackers.pk has become a reliable choice for house shifting, office
        relocation, furniture moving, cargo transportation and logistics
        support. If you are planning your next move, our team is ready to
        provide professional assistance from the first consultation to the final
        delivery, ensuring your belongings arrive safely and your relocation is
        completed with confidence.
      </p>

    </div>

  </div>
</section>

{/* ================== SEO ARTICLE 02 END ================== */}








      </section>

      {/* Why Choose Alpha Packers */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
              Why Choose Us
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
              Trusted By Thousands Of Customers
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl duration-500">
              <h3 className="text-2xl font-bold text-[#0B1F3A]">
                Professional Team
              </h3>

              <p className="text-gray-600 mt-5 leading-8">
                Our trained professionals handle every item carefully using
                international packing standards.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl duration-500">
              <h3 className="text-2xl font-bold text-[#0B1F3A]">
                Affordable Pricing
              </h3>

              <p className="text-gray-600 mt-5 leading-8">
                Transparent pricing with no hidden charges and customized moving
                packages for every customer.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl duration-500">
              <h3 className="text-2xl font-bold text-[#0B1F3A]">
                On-Time Delivery
              </h3>

              <p className="text-gray-600 mt-5 leading-8">
                We respect your time and ensure every shipment reaches its
                destination safely and on schedule.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl duration-500">
              <h3 className="text-2xl font-bold text-[#0B1F3A]">
                Secure Transportation
              </h3>

              <p className="text-gray-600 mt-5 leading-8">
                Modern vehicles with advanced safety measures ensure your
                belongings remain protected throughout the journey.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl duration-500">
              <h3 className="text-2xl font-bold text-[#0B1F3A]">
                Nationwide Coverage
              </h3>

              <p className="text-gray-600 mt-5 leading-8">
                We provide reliable relocation services in major cities across
                Pakistan with trusted logistics support.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl duration-500">
              <h3 className="text-2xl font-bold text-[#0B1F3A]">
                24/7 Customer Support
              </h3>

              <p className="text-gray-600 mt-5 leading-8">
                Our dedicated support team is always available to answer your
                questions before, during and after your move.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Message Section */}

      <section className="py-24 bg-[#0B1F3A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}

            <div>
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900"
                alt="CEO"
                className="w-full h-[600px] object-cover rounded-3xl shadow-2xl"
              />
            </div>

            {/* Content */}

            <div>
              <p className="text-orange-400 mt-2">Founder & CEO</p>
               <p className="text-orange-400 font-medium">Yasir Mehboob</p>
              <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
                CEO Message
              </span>
              

              <h2 className="text-4xl lg:text-5xl font-bold text-white mt-5">
                A Message From Our Founder
              </h2>

              <p className="text-gray-300 leading-8 mt-8">
                Welcome to Alpha Packers. Our goal has always been to provide
                reliable, affordable and professional packing and moving
                services. Every customer deserves a stress-free relocation
                experience, and our team works hard every day to achieve that
                goal.
              </p>

              <p className="text-gray-300 leading-8 mt-6">
                Over the years, we have successfully completed thousands of
                residential and commercial moving projects. We continuously
                improve our services through modern equipment, experienced staff
                and customer-focused solutions.
              </p>

              <div className="mt-10 border-l-4 border-orange-500 pl-6">
                <h3 className="text-2xl font-bold text-white">Alpha Packers</h3>

                <p className="text-orange-400 mt-2">Founder & CEO</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}

      <section className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
              Our Journey
            </span>

            <h2 className="text-5xl font-bold text-[#0B1F3A] mt-4">
              Company Timeline
            </h2>

            <p className="text-gray-600 max-w-3xl mx-auto mt-6 leading-8">
              From a small moving company to one of the trusted logistics
              providers, Alpha Packers continues to grow every year.
            </p>
          </div>

          <div className="mt-20 space-y-10">
            <div className="bg-white rounded-3xl p-8 shadow-lg border-l-8 border-orange-500">
              <h3 className="text-2xl font-bold text-[#0B1F3A]">
                2010 - Company Started
              </h3>

              <p className="text-gray-600 mt-4 leading-8">
                Alpha Packers began with a small team dedicated to providing
                professional house shifting services.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border-l-8 border-orange-500">
              <h3 className="text-2xl font-bold text-[#0B1F3A]">
                2015 - Nationwide Expansion
              </h3>

              <p className="text-gray-600 mt-4 leading-8">
                Expanded operations across major cities with modern transport
                vehicles and experienced staff.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border-l-8 border-orange-500">
              <h3 className="text-2xl font-bold text-[#0B1F3A]">
                2020 - International Services
              </h3>

              <p className="text-gray-600 mt-4 leading-8">
                Started international relocation and cargo services with global
                logistics partners.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg border-l-8 border-orange-500">
              <h3 className="text-2xl font-bold text-[#0B1F3A]">Today</h3>

              <p className="text-gray-600 mt-4 leading-8">
                Today Alpha Packers proudly serves thousands of satisfied
                customers with complete moving, packing and logistics solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
              Our Core Values
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
              Values That Drive Our Success
            </h2>

            <p className="text-gray-600 max-w-3xl mx-auto mt-6 leading-8">
              Every relocation project is completed with honesty,
              professionalism and customer satisfaction as our highest priority.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:-translate-y-3 duration-500">
              <div className="text-5xl">🤝</div>
              <h3 className="text-2xl font-bold mt-6 text-[#0B1F3A]">
                Integrity
              </h3>
              <p className="text-gray-600 mt-4 leading-7">
                Honest communication and transparent pricing in every project.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:-translate-y-3 duration-500">
              <div className="text-5xl">⭐</div>
              <h3 className="text-2xl font-bold mt-6 text-[#0B1F3A]">
                Quality
              </h3>
              <p className="text-gray-600 mt-4 leading-7">
                High-quality packing materials and experienced professionals.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:-translate-y-3 duration-500">
              <div className="text-5xl">🚛</div>
              <h3 className="text-2xl font-bold mt-6 text-[#0B1F3A]">
                Reliability
              </h3>
              <p className="text-gray-600 mt-4 leading-7">
                Safe transportation and on-time delivery across Pakistan.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg hover:-translate-y-3 duration-500">
              <div className="text-5xl">❤️</div>
              <h3 className="text-2xl font-bold mt-6 text-[#0B1F3A]">
                Customer First
              </h3>
              <p className="text-gray-600 mt-4 leading-7">
                Every decision is made to provide the best customer experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}

      <section className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
              Our Team
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
              Meet Our Professional Team
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600"
                alt="Team"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-[#0B1F3A]">
                  Ahmed Khan
                </h3>
                <p className="text-orange-500 mt-2">Chief Executive Officer</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600"
                alt="Team"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-[#0B1F3A]">
                  Ali Hassan
                </h3>
                <p className="text-orange-500 mt-2">Operations Manager</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600"
                alt="Team"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-[#0B1F3A]">Sarah Ali</h3>
                <p className="text-orange-500 mt-2">Customer Relations</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600"
                alt="Team"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-[#0B1F3A]">
                  Usman Tariq
                </h3>
                <p className="text-orange-500 mt-2">Logistics Supervisor</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Certifications */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
              Excellence
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
              Awards & Certifications
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-50 p-8 rounded-3xl text-center shadow-lg">
              <div className="text-6xl">🏆</div>
              <h3 className="text-xl font-bold mt-6">Best Movers</h3>
              <p className="text-gray-600 mt-4">
                Recognized for excellent relocation services.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl text-center shadow-lg">
              <div className="text-6xl">🥇</div>
              <h3 className="text-xl font-bold mt-6">ISO Standards</h3>
              <p className="text-gray-600 mt-4">
                Following international quality procedures.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl text-center shadow-lg">
              <div className="text-6xl">📦</div>
              <h3 className="text-xl font-bold mt-6">Safe Packing</h3>
              <p className="text-gray-600 mt-4">
                Premium quality packing materials and techniques.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl text-center shadow-lg">
              <div className="text-6xl">🌍</div>
              <h3 className="text-xl font-bold mt-6">Global Network</h3>
              <p className="text-gray-600 mt-4">
                International moving and cargo partnerships worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Statistics */}

      <section className="py-24 bg-[#0B1F3A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
              Our Achievements
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-white mt-4">
              Trusted By Thousands Of Customers
            </h2>

            <p className="text-gray-300 mt-6 max-w-3xl mx-auto leading-8">
              Our numbers reflect our commitment to excellence, customer
              satisfaction and professional relocation services across Pakistan
              and internationally.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
            <div className="bg-white rounded-3xl p-10 text-center shadow-xl hover:-translate-y-3 duration-500">
              <h3 className="text-5xl font-bold text-orange-500">25K+</h3>

              <p className="text-gray-600 mt-4 font-semibold">
                Happy Customers
              </p>
            </div>

            <div className="bg-white rounded-3xl p-10 text-center shadow-xl hover:-translate-y-3 duration-500">
              <h3 className="text-5xl font-bold text-orange-500">15+</h3>

              <p className="text-gray-600 mt-4 font-semibold">
                Years Experience
              </p>
            </div>

            <div className="bg-white rounded-3xl p-10 text-center shadow-xl hover:-translate-y-3 duration-500">
              <h3 className="text-5xl font-bold text-orange-500">50+</h3>

              <p className="text-gray-600 mt-4 font-semibold">
                Professional Staff
              </p>
            </div>

            <div className="bg-white rounded-3xl p-10 text-center shadow-xl hover:-translate-y-3 duration-500">
              <h3 className="text-5xl font-bold text-orange-500">100%</h3>

              <p className="text-gray-600 mt-4 font-semibold">
                Customer Satisfaction
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Clients */}

      <section className="py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
              Trusted Clients
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
              Companies We Proudly Work With
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mt-20">
            <div className="bg-white rounded-2xl h-32 flex items-center justify-center shadow-lg font-bold text-xl">
              DHL
            </div>

            <div className="bg-white rounded-2xl h-32 flex items-center justify-center shadow-lg font-bold text-xl">
              FedEx
            </div>

            <div className="bg-white rounded-2xl h-32 flex items-center justify-center shadow-lg font-bold text-xl">
              TCS
            </div>

            <div className="bg-white rounded-2xl h-32 flex items-center justify-center shadow-lg font-bold text-xl">
              Leopard
            </div>

            <div className="bg-white rounded-2xl h-32 flex items-center justify-center shadow-lg font-bold text-xl">
              Daewoo
            </div>

            <div className="bg-white rounded-2xl h-32 flex items-center justify-center shadow-lg font-bold text-xl">
              BlueEx
            </div>
          </div>
        </div>
      </section>

      {/* Location */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="uppercase tracking-[4px] text-orange-500 font-semibold">
              Our Location
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#0B1F3A] mt-4">
              Visit Our Office
            </h2>

            <p className="text-gray-600 mt-6 max-w-3xl mx-auto leading-8">
              Visit our office to discuss your relocation requirements with our
              experienced consultants.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl shadow-2xl">
            <iframe
              title="Alpha Packers Location"
              src="https://www.google.com/maps?q=Lahore,Pakistan&output=embed"
              width="100%"
              height="500"
              loading="lazy"
              className="border-0"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA */}

      <CTA />

      {/* WhatsApp */}

      <WhatsAppButton />

      {/* Scroll */}

      <ScrollToTop />

      {/* Footer */}

      <Footer />
    </>
  );
}

export default About;
