import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTA from "../components/CTA";
import WhatsAppButton from "../components/WhatsAppButton";
import ScrollToTop from "../components/ScrollToTop";

function Tracking() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}

      <section className="bg-[#0B1F3A] text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold">
            Track Your Shipment
          </h1>

          <p className="mt-6 text-gray-300 max-w-3xl mx-auto leading-8">
            Track your shipment easily with Alpha Packers.
            Enter your tracking number and get real-time delivery updates.
          </p>

        </div>
      </section>



      {/* Tracking Form Section */}

      <section className="py-20 bg-white">

        <div className="max-w-3xl mx-auto px-6 text-center">


          <h2 className="text-4xl font-bold text-[#0B1F3A]">
            Shipment Tracking
          </h2>


          <p className="text-gray-600 mt-4">
            Enter your tracking ID to check your shipment status.
          </p>



          <div className="mt-8 flex flex-col md:flex-row gap-4">


            <input
              type="text"
              placeholder="Enter Tracking Number"
              className="flex-1 border p-4 rounded-xl outline-none focus:ring-2 focus:ring-orange-500"
            />


            <button className="bg-orange-500 text-white px-8 py-4 rounded-xl hover:bg-orange-600 duration-300">
              Track Now
            </button>


          </div>


        </div>

      </section>


      {/* Shipment Status Cards */}

      <section className="py-20 bg-gray-100">

        <div className="max-w-7xl mx-auto px-6">


          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Shipment Status
            </h2>

            <p className="text-gray-600 mt-3">
              Check your shipment progress with our tracking system.
            </p>

          </div>



          <div className="grid md:grid-cols-3 gap-6">


            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">

              <div className="text-4xl mb-4">
                📦
              </div>

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Order Received
              </h3>

              <p className="text-gray-600 mt-3">
                Your shipment details have been received successfully.
              </p>

            </div>



            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">

              <div className="text-4xl mb-4">
                🚚
              </div>

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                In Transit
              </h3>

              <p className="text-gray-600 mt-3">
                Your shipment is currently moving towards the destination.
              </p>

            </div>



            <div className="bg-white p-6 rounded-2xl shadow-lg text-center">

              <div className="text-4xl mb-4">
                ✅
              </div>

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Delivered
              </h3>

              <p className="text-gray-600 mt-3">
                Your shipment has been delivered successfully.
              </p>

            </div>


          </div>

        </div>

      </section>

            {/* How Tracking Works */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-6">


          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              How Tracking Works
            </h2>

            <p className="text-gray-600 mt-3">
              Follow these simple steps to track your shipment.
            </p>

          </div>



          <div className="grid md:grid-cols-3 gap-6">


            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg text-center">

              <h3 className="text-xl font-bold text-orange-500">
                01. Enter Tracking ID
              </h3>

              <p className="text-gray-600 mt-3">
                Enter your unique shipment tracking number in the tracking box.
              </p>

            </div>



            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg text-center">

              <h3 className="text-xl font-bold text-orange-500">
                02. Check Status
              </h3>

              <p className="text-gray-600 mt-3">
                View your shipment location and current delivery progress.
              </p>

            </div>



            <div className="bg-gray-100 p-6 rounded-2xl shadow-lg text-center">

              <h3 className="text-xl font-bold text-orange-500">
                03. Receive Delivery
              </h3>

              <p className="text-gray-600 mt-3">
                Get your shipment delivered safely at your destination.
              </p>

            </div>


          </div>

        </div>

      </section>

            {/* FAQ Section */}

      <section className="py-20 bg-gray-100">

        <div className="max-w-5xl mx-auto px-6">


          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-[#0B1F3A]">
              Frequently Asked Questions
            </h2>

            <p className="text-gray-600 mt-3">
              Common questions about shipment tracking.
            </p>

          </div>



          <div className="space-y-5">


            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                How can I track my shipment?
              </h3>

              <p className="text-gray-600 mt-3">
                Enter your tracking number in the tracking box and
                check your shipment status instantly.
              </p>

            </div>



            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Where can I get my tracking number?
              </h3>

              <p className="text-gray-600 mt-3">
                Your tracking number is provided after booking your
                shipment with Alpha Packers.
              </p>

            </div>



            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Can I track international shipments?
              </h3>

              <p className="text-gray-600 mt-3">
                Yes, our tracking system supports updates for
                international shipments.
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

export default Tracking;