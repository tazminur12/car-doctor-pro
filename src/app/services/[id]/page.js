import React from "react";
import Image from "next/image";
import Link from "next/link";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { redirect } from "next/navigation";

export default async function ServiceDetailPage({ params }) {
  const p = await params;
  
  // Check if user is authenticated
  const session = await getServerSession(authOptions);
  
  if (!session) {
    // Redirect to login page if not authenticated
    redirect('/login');
  }
  
  let service = null;
  let allServices = [];
  
  try {
    const serviceCollection = dbConnect(collectionNameObj.servicesCollection);
    
    // Fetch the specific service by ID
    if (p.id && p.id !== 'undefined') {
      service = await serviceCollection.findOne({ _id: new ObjectId(p.id) });
    }
    
    // Fetch all services for the sidebar
    allServices = await serviceCollection.find({}).toArray();
    
  } catch (error) {
    console.error("Error fetching service data:", error);
    return <div className="container mx-auto py-20 text-center text-2xl font-bold text-red-600">Error loading service data</div>;
  }
  
  // Fallback if not found
  if (!service) {
    return <div className="container mx-auto py-20 text-center text-2xl font-bold">Service Not Found</div>;
  }

  // Convert ObjectId to string for client components
  const serializedService = {
    ...service,
    _id: service._id.toString()
  };

  const serializedAllServices = allServices.map(s => ({
    ...s,
    _id: s._id.toString()
  }));

  return (
    <div className="bg-gray-50 min-h-screen pb-10">
      {/* Hero Section */}
      <div className="relative h-48 md:h-64 w-full mb-8">
        <Image
          src={serializedService.img || "/assets/images/services/1.jpg"}
          alt="Service Banner"
          fill
          className="object-cover rounded-xl"
          priority
        />
        <div className="absolute inset-0 bg-black/40 rounded-xl flex flex-col justify-center items-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Service Details</h1>
          <div className="mt-2">
            <span className="bg-white text-orange-600 px-4 py-1 rounded font-semibold text-sm">Home/Service Details</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="flex-1">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Main Image */}
            <div className="md:w-2/3 w-full rounded-xl overflow-hidden">
              <Image
                src={serializedService.img || "/assets/images/banner/1.jpg"}
                alt={serializedService.title}
                width={600}
                height={350}
                className="object-cover w-full h-64 md:h-80"
              />
            </div>
            {/* Sidebar */}
            <aside className="md:w-1/3 w-full flex flex-col gap-6">
              {/* Services List */}
              <div className="bg-gray-100 rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4">Services</h3>
                <div className="flex flex-col gap-2">
                  {serializedAllServices.map((s) => (
                    <Link
                      key={s._id}
                      href={`/services/${s._id}`}
                      className={`flex items-center justify-between px-4 py-2 rounded-lg transition font-medium ${s._id === p.id ? "bg-orange-500 text-white" : "bg-white hover:bg-orange-50 text-gray-700"}`}
                    >
                      {s.title}
                      <span className="ml-2">→</span>
                    </Link>
                  ))}
                </div>
              </div>
              {/* Download/Company Info */}
              <div className="bg-black rounded-xl p-6 text-white flex flex-col gap-4">
                <div>
                  <h4 className="font-semibold mb-2">Download</h4>
                  <div className="flex flex-col gap-2">
                    <a href="#" className="flex items-center justify-between bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20">
                      Our Brochure <span>→</span>
                    </a>
                    <a href="#" className="flex items-center justify-between bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20">
                      Company Details <span>→</span>
                    </a>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 text-black text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Image src="/assets/logo.svg" alt="Car Doctor" width={40} height={40} />
                    <div className="font-bold">Car Doctor</div>
                    <div className="text-xs text-gray-500">Need Help? We Are Here To Help You</div>
                    <div className="bg-orange-100 text-orange-600 font-bold rounded-lg px-3 py-1 mt-2">Car Doctor Special<br /><span className="text-xs font-normal">Save up to 60% off</span></div>
                    <button className="mt-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold">Get A Quote</button>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* Service Title & Description */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold mb-4">{serializedService.title}</h2>
            <p className="text-gray-700 mb-6">{serializedService.description}</p>

            {/* Facilities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {serializedService.facility?.map((f, i) => (
                <div key={i} className="border rounded-xl p-4 bg-white">
                  <div className="font-semibold mb-1">{f.name}</div>
                  <div className="text-gray-500 text-sm">{f.details || ''}</div>
                </div>
              ))}
            </div>

            <p className="text-gray-700 mb-6">
              There Are Many Variations Of Passages Of Lorem Ipsum Available, But The Majority Have Suffered Alteration In Some Form, By Injected Humour, Or Randomised Words Which Don&apos;t Look Even Slightly Believable. If You Are Going To Use A Passage Of Lorem Ipsum, You Need To Be Sure There Isn&apos;t Anything Embarrassing Hidden In The Middle Of Text.
            </p>

            {/* Steps */}
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4">3 Simple Steps to Process</h3>
              <p className="text-gray-700 mb-4">There Are Many Variations Of Passages Of Lorem Ipsum Available, But The Majority Have Suffered Alteration In Some Form, By Injected Humour, Or Randomised Words Which Don&apos;t Look Even Slightly Believable...</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1,2,3].map((step) => (
                  <div key={step} className="border rounded-xl p-6 bg-white flex flex-col items-center">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-100 text-orange-600 font-bold text-lg mb-2">0{step}</div>
                    <div className="font-bold mb-1">STEP {step === 1 ? 'ONE' : step === 2 ? 'TWO' : 'THREE'}</div>
                    <div className="text-gray-500 text-sm">It Uses A Dictionary Of Over 200 .</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Video Section (placeholder) */}
            <div className="w-full mt-8">
              <a href="/assets/images/services/Down.png" target="_blank" rel="noopener noreferrer">
                <Image src="/assets/images/services/Down.png" alt="Service Video" width={1920} height={500} className="object-cover w-full h-auto max-h-[500px]" />
              </a>
              {/* এখানে চাইলে ভিডিও এম্বেড করতে পারেন */}
            </div>
          </div>
        </div>

        {/* Price & Checkout */}
        <div className="lg:w-80 w-full">
          {/* Professional Price Card */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800">Service Pricing</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600 font-medium">Service Price</span>
                <span className="font-bold text-lg">৳{serializedService.price}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600 font-medium">VAT (8%)</span>
                <span className="font-semibold">৳{(serializedService.price * 0.08).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between py-3 bg-orange-50 rounded-xl px-4">
                <span className="font-bold text-lg">Total Amount</span>
                <span className="font-bold text-2xl text-orange-600">৳{(serializedService.price * 1.08).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Professional Checkout Button */}
          <div className="space-y-4">
            <Link href={`/checkout/${serializedService._id}`}>
              <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 rounded-xl text-lg transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Proceed to Checkout
              </button>
            </Link>
            
            <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Need Help?
            </button>
          </div>

          {/* Service Features */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-blue-500">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="font-semibold text-blue-800">Service Guarantee</h4>
            </div>
            <div className="space-y-2 text-sm text-blue-700">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Professional technicians</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Quality guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Warranty included</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mt-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-green-500">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <h4 className="font-semibold text-green-800">Quick Contact</h4>
            </div>
            <div className="space-y-2 text-sm text-green-700">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+880 1712-345678</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>info@cardoctor.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}