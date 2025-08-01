import React from "react";
import Image from "next/image";
import Link from "next/link";
import dbConnect, { collectionNameObj } from "@/lib/dbConnect";

export default async function ServiceSection(){
    let data = [];
    
    try {
        const serviceCollection = dbConnect(collectionNameObj.servicesCollection);
        data = await serviceCollection.find({}).toArray();
        
        // Convert ObjectId to string for client components
        data = data.map(service => ({
            ...service,
            _id: service._id.toString()
        }));
        
    } catch (error) {
        console.error("Error fetching services:", error);
        // Fallback to empty array if database connection fails
        data = [];
    }

    return(
        <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Premium Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional auto care services to keep your vehicle running smoothly
            </p>
          </div>
  
          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.map((service) => (
              <div 
                key={service._id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                {/* Service Image */}
                <div className="relative h-48 w-full">
                  <Image
                    src={service.img || "/assets/images/services/1.jpg"}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>
  
                {/* Service Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900">
                      {service.title}
                    </h3>
                    <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                      ৳{service.price}
                    </span>
                  </div>
  
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {service.description}
                  </p>
  
                  {/* Facilities List */}
                  <ul className="space-y-2 mb-6">
                    {service.facility?.slice(0, 3).map((facility, index) => (
                      <li key={index} className="flex items-start">
                        <svg
                          className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-gray-700">{facility.name}</span>
                      </li>
                    ))}
                  </ul>
  
                  {/* Action Button */}
                  <Link href={`/services/${service._id}`} className="w-full block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition duration-200 text-center">
                    Book Service
                  </Link>
                </div>
              </div>
            ))}
          </div>
  
          {/* View All Button */}
          <div className="text-center mt-12">
            <Link href="/services">
              <button className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition">
                View All Services
                <svg
                  className="ml-2 -mr-1 w-5 h-5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </Link>
          </div>
        </div>
      </section>
    )
}