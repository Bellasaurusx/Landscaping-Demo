export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <div className="text-2xl font-bold text-green-700">
          Demo Landscaping
        </div>

      {/* Nav Bar */}
        <div className="hidden md:flex gap-8 font-medium">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      
      {/* Hero */}
      <section className="relative text-white py-32 px-6 overflow-hidden border-t border-gray-200">
        <div className="absolute inset-0">
          <img
            src="mowing.jpg"
            alt="Landscaping"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative max-w-5xl mx-auto py-40">
          <h1 className="text-6xl max-w-3xl font-bold leading-tight mb-6">
            Professional Landscaping Services
          </h1>

          <p className="text-2xl max-w-2xl mb-8 text-white/90">
            Lawn care, mulch, cleanups, and outdoor transformations
            for homes and businesses.
          </p>

          <button className="bg-white text-green-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 hover:scale-105 transition">
            Get a Free Quote
          </button>
          <div className="flex gap-10 mt-12 flex-wrap">
            <div>
              <h3 className="text-3xl font-bold">10+</h3>
              <p className="text-white/80">Years Experience</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">500+</h3>
              <p className="text-white/80">Projects Completed</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">100%</h3>
              <p className="text-white/80">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6 border-t border-gray-200">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-10">
            Our Services
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 border rounded-3xl bg-white shadow-sm hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">
                Lawn Care
              </h3>
              <p>
                Weekly mowing, edging, trimming, and seasonal maintenance.
              </p>
            </div>

            <div className="p-6 border rounded-2xl">
              <h3 className="text-xl font-semibold mb-3">
                Mulch & Garden Beds
              </h3>
              <p>
                Fresh mulch installation and garden bed cleanup services.
              </p>
            </div>

            <div className="p-6 border rounded-2xl">
              <h3 className="text-xl font-semibold mb-3">
                Yard Cleanup
              </h3>
              <p>
                Spring and fall cleanup to keep your property looking great.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="py-24 px-6 bg-white border-t border-gray-200"
      >
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <div>
            <img
              src="/landscaping-action.jpg"
              alt="Landscaping team"
              className="rounded-3xl shadow-lg w-full h-[400px] object-cover"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-6">
              About Demo Landscaping
            </h2>

            <p className="text-lg text-gray-700 mb-6">
              Demo Landscaping provides dependable lawn care and
              outdoor maintenance services for residential and commercial
              properties. We take pride in quality workmanship,
              attention to detail, and creating outdoor spaces customers
              can enjoy year-round.
            </p>

            <p className="text-lg text-gray-700">
              From weekly mowing to full seasonal cleanups, our team is
              committed to reliable service and professional results.
            </p>
          </div>

        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 px-6 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Recent Projects
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl">
              From routine lawn care to full outdoor cleanups, we help properties look clean, healthy, and well maintained.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-3xl overflow-hidden shadow-sm bg-white hover:-translate-y-2 hover:shadow-xl transition duration-300">
              <img
                src="/gallery-1.jpg"
                alt="Freshly mowed lawn"
                className="w-full h-72 object-cover hover:scale-105 transition duration-500"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold mb-2">Lawn Maintenance</h3>
                <p className="text-gray-700">Clean mowing, trimming, and edging for a polished finish.</p>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-sm bg-white hover:-translate-y-2 hover:shadow-xl transition duration-300">
              <img
                src="/gallery-2.jpg"
                alt="Mulch garden bed"
                className="w-full h-72 object-cover hover:scale-105 transition duration-500"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold mb-2">Mulch Installation</h3>
                <p className="text-gray-700">Fresh mulch and garden bed cleanup for stronger curb appeal.</p>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-sm bg-white hover:-translate-y-2 hover:shadow-xl transition duration-300">
              <img
                src="/gallery-3.png"
                alt="Clean backyard landscape"
                className="w-full h-72 object-cover hover:scale-105 transition duration-500"
              />
              <div className="p-5">
                <h3 className="text-xl font-bold mb-2">Seasonal Cleanup</h3>
                <p className="text-gray-700">Reliable cleanup services to keep outdoor spaces looking their best.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">
              What Customers Say
            </h2>
            <p className="text-lg text-gray-700">
              Reliable service, clean work, and results that speak for themselves.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-gray-50 shadow-sm">
              <p className="text-gray-700 mb-6">
                “Demo was professional, quick to respond, and our yard looked better than it has in years.”
              </p>
              <h3 className="font-bold">Jane D.</h3>
              <p className="text-gray-500">Homeowner</p>
            </div>

            <div className="p-8 rounded-3xl bg-gray-50 shadow-sm">
              <p className="text-gray-700 mb-6">
                “They showed up on time, cleaned everything up, and made the whole process easy.”
              </p>
              <h3 className="font-bold">John D.</h3>
              <p className="text-gray-500">Property Owner</p>
            </div>

            <div className="p-8 rounded-3xl bg-gray-50 shadow-sm">
              <p className="text-gray-700 mb-6">
                “Great communication and quality work. I would definitely recommend them.”
              </p>
              <h3 className="font-bold">Joe S.</h3>
              <p className="text-gray-500">Local Customer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-gray-100 py-24 px-6 border-t border-gray-200 ">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          
          <div>
            <h2 className="text-4xl font-bold mb-4">
              Request a Free Quote
            </h2>

            <p className="text-lg text-gray-700 mb-8">
              Tell us what you need help with and we’ll follow up to schedule an estimate.
            </p>

            <div className="space-y-4 text-gray-700">
              <p><strong>Phone:</strong> (555) 123-4567</p>
              <p><strong>Email:</strong> contact@Demo.com</p>
              <p><strong>Service Area:</strong> Local residential and commercial properties</p>
            </div>
          </div>

          <form className="bg-white p-8 rounded-3xl shadow-sm space-y-4">
            <input
              className="w-full p-4 rounded-xl border"
              placeholder="Your Name"
            />

            <input
              className="w-full p-4 rounded-xl border"
              placeholder="Phone Number"
            />

            <input
              className="w-full p-4 rounded-xl border"
              placeholder="Email Address"
            />

            <select className="w-full p-4 rounded-xl border text-gray-500">
              <option>What service are you interested in?</option>
              <option>Lawn Care</option>
              <option>Mulch Installation</option>
              <option>Seasonal Cleanup</option>
              <option>General Landscaping</option>
            </select>

            <textarea
              className="w-full p-4 rounded-xl border h-36"
              placeholder="Tell us about your project"
            />

            <button className="bg-green-700 text-white px-6 py-4 rounded-xl font-semibold w-full hover:bg-green-800 hover:scale-105 transition">
              Submit Request
            </button>
          </form>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">

          <div>
            <h3 className="text-2xl font-bold mb-4">
              Demo Landscaping
            </h3>

            <p className="text-white/70 max-w-md">
              Professional landscaping and outdoor maintenance
              services for residential and commercial properties.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">
              Contact
            </h4>

            <p className="text-white/70">
              (555) 123-4567
            </p>

            <p className="text-white/70">
              contact@Demo.com
            </p>
          </div>

        </div>
      </footer>

    </main>
  );
}