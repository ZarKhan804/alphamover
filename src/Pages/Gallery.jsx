import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CTA from "../Components/CTA";
import WhatsAppButton from "../Components/WhatsAppButton";
import ScrollToTop from "../Components/ScrollToTop";

function Gallery() {
  return (
    <>
      <Navbar />
     

      {/* Hero Section */}

     <section
  className="relative overflow-hidden bg-cover bg-center py-28"
  style={{
    backgroundImage:
      "url('https://media.istockphoto.com/id/1034817992/photo/logistics-and-transportation-and-logistic-import-export-and-transport-industry-background.jpg?s=1024x1024&w=is&k=20&c=7lKFrWYvDAzRpbmqO1QKmzzqMQP_01SWev-yU0Tbq5A=')",
  }}
>

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/70"></div>


  {/* Animated Background */}
  <div className="absolute top-10 left-10 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl animate-pulse"></div>

  <div className="absolute bottom-10 right-10 w-52 h-52 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>



  <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">


    <span className="text-orange-400 uppercase tracking-[6px] font-semibold">
      Alpha Packers
    </span>



    <h1 className="text-5xl md:text-7xl font-extrabold mt-6 leading-tight">

      Global Moving &
      <br />

      Logistics Gallery

    </h1>



    <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-200 leading-8">

      Explore our professional packing, warehouse, transportation and
      relocation operations. Experience world-class logistics solutions
      designed for safe, secure and stress-free moving.

    </p>



    <div className="flex justify-center gap-5 mt-10 flex-wrap">


      <button className="bg-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-orange-600 hover:scale-105 duration-300 shadow-xl">

        Explore Gallery

      </button>



      <a
  href="tel:+923361700018"
  className="border border-white px-8 py-4 rounded-full font-semibold hover:bg-white bg-white text-black hover:text-[#0B1F3A] duration-300 inline-block"
>
  Contact Us
</a>


    </div>



    {/* Stats Cards */}

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">


      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl hover:scale-105 duration-300">

        <h3 className="text-3xl font-bold text-orange-400">
          10+
        </h3>

        <p className="text-gray-200">
          Years Experience
        </p>

      </div>



      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl hover:scale-105 duration-300">

        <h3 className="text-3xl font-bold text-orange-400">
          5000+
        </h3>

        <p className="text-gray-200">
          Successful Moves
        </p>

      </div>



      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl hover:scale-105 duration-300">

        <h3 className="text-3xl font-bold text-orange-400">
          24/7
        </h3>

        <p className="text-gray-200">
          Support
        </p>

      </div>



      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl hover:scale-105 duration-300">

        <h3 className="text-3xl font-bold text-orange-400">
          100%
        </h3>

        <p className="text-gray-200">
          Safe Delivery
        </p>

      </div>


    </div>


  </div>

</section>



      {/* Gallery Section */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-6">


          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Our Work Moments
            </h2>

            <p className="text-gray-600 mt-3">
              Quality services delivered with care and professionalism.
            </p>

          </div>



          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">


            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"
              alt="Moving Service"
              className="rounded-2xl shadow-lg h-64 w-full object-cover"
            />


            <img
              src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=600"
              alt="Packing Service"
              className="rounded-2xl shadow-lg h-64 w-full object-cover"
            />


            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600"
              alt="Warehouse"
              className="rounded-2xl shadow-lg h-64 w-full object-cover"
            />


            <img
              src="https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=600"
              alt="Transportation"
              className="rounded-2xl shadow-lg h-64 w-full object-cover"
            />


            <img
              src="https://media.istockphoto.com/id/1060529216/photo/loading-cargo.jpg?s=1024x1024&w=is&k=20&c=t3wqU3MJPhNcdCh5XULleRpax6AEEtWVnapBY9bOLgk="
              alt="Cargo"
              className="rounded-2xl shadow-lg h-64 w-full object-cover"
            />


            <img
              src="https://images.unsplash.com/photo-1494412651409-8963ce7935a7?w=600"
              alt="Logistics"
              className="rounded-2xl shadow-lg h-64 w-full object-cover"
            />


          </div>


        </div>

      </section>



      {/* Gallery Categories */}

      <section className="py-20 bg-gray-100">

        <div className="max-w-7xl mx-auto px-6">


          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Service Categories
            </h2>

            <p className="text-gray-600 mt-3">
              Different areas where we provide professional moving solutions.
            </p>

          </div>



          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">


            <div className="bg-white p-6 rounded-2xl shadow-lg text-center hover:-translate-y-2 duration-300">

              <h3 className="text-xl font-bold text-orange-500">
                Home Moving
              </h3>

              <p className="text-gray-600 mt-3">
                Complete household relocation services with safe handling.
              </p>

            </div>



            <div className="bg-white p-6 rounded-2xl shadow-lg text-center hover:-translate-y-2 duration-300">

              <h3 className="text-xl font-bold text-orange-500">
                Office Relocation
              </h3>

              <p className="text-gray-600 mt-3">
                Professional office shifting with minimum downtime.
              </p>

            </div>



            <div className="bg-white p-6 rounded-2xl shadow-lg text-center hover:-translate-y-2 duration-300">

              <h3 className="text-xl font-bold text-orange-500">
                Cargo Services
              </h3>

              <p className="text-gray-600 mt-3">
                Air, sea and road cargo solutions worldwide.
              </p>

            </div>



            <div className="bg-white p-6 rounded-2xl shadow-lg text-center hover:-translate-y-2 duration-300">

              <h3 className="text-xl font-bold text-orange-500">
                Storage Solutions
              </h3>

              <p className="text-gray-600 mt-3">
                Secure warehouse storage for your valuable items.
              </p>

            </div>


          </div>


        </div>

      </section>

            {/* Gallery Hover Showcase */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-6">


          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Moving Service Highlights
            </h2>

            <p className="text-gray-600 mt-3">
              A glimpse of our professional packing and relocation work.
            </p>

          </div>



          <div className="grid md:grid-cols-3 gap-6">


            <div className="relative overflow-hidden rounded-2xl shadow-lg group">

              <img
                src="https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=700"
                alt="Packing"
                className="w-full h-72 object-cover group-hover:scale-110 duration-500"
              />

              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 duration-500">

                <h3 className="text-white text-2xl font-bold">
                  Professional Packing
                </h3>

              </div>

            </div>



            <div className="relative overflow-hidden rounded-2xl shadow-lg group">

              <img
                src="https://media.istockphoto.com/id/1182359410/photo/forklift-driver-loading-goods-pallet-into-the-truck-container-freight-industry-warehouse.jpg?s=1024x1024&w=is&k=20&c=rQmsgiKGf3_2bCfZ_-TKcItlu0MA_D4dWL77tQGYEnU="
                alt="Warehouse"
                className="w-full h-72 object-cover group-hover:scale-110 duration-500"
              />

              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 duration-500">

                <h3 className="text-white text-2xl font-bold">
                  Secure Storage
                </h3>

              </div>

            </div>



            <div className="relative overflow-hidden rounded-2xl shadow-lg group">

              <img
                src="https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=700"
                alt="Transportation"
                className="w-full h-72 object-cover group-hover:scale-110 duration-500"
              />

              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 duration-500">

                <h3 className="text-white text-2xl font-bold">
                  Safe Transportation
                </h3>

              </div>

            </div>


          </div>


        </div>

      </section>

            {/* Gallery Stats Section */}

      <section className="py-20 bg-[#0B1F3A] text-white">

        <div className="max-w-7xl mx-auto px-6">


          <div className="grid md:grid-cols-4 gap-6 text-center">


            <div className="p-6">

              <h3 className="text-4xl font-bold text-orange-500">
                500+
              </h3>

              <p className="mt-3 text-gray-300">
                Successful Moves
              </p>

            </div>



            <div className="p-6">

              <h3 className="text-4xl font-bold text-orange-500">
                10+
              </h3>

              <p className="mt-3 text-gray-300">
                Years Experience
              </p>

            </div>



            <div className="p-6">

              <h3 className="text-4xl font-bold text-orange-500">
                50+
              </h3>

              <p className="mt-3 text-gray-300">
                Expert Team Members
              </p>

            </div>



            <div className="p-6">

              <h3 className="text-4xl font-bold text-orange-500">
                100%
              </h3>

              <p className="mt-3 text-gray-300">
                Customer Satisfaction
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

export default Gallery;