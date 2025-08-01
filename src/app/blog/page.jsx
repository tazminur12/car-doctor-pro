"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function BlogPage() {
  const [filter, setFilter] = useState("all");

  // Sample blog data - in a real app, this would come from an API
  const blogPosts = [
    {
      id: 1,
      title: "Essential Car Maintenance Tips for 2024",
      excerpt: "Learn the most important maintenance tasks to keep your vehicle running smoothly and avoid costly repairs.",
      category: "maintenance",
      author: "Ahmed Rahman",
      date: "2024-01-15",
      readTime: "5 min read",
      image: "/assets/images/services/1.jpg",
      featured: true
    },
    {
      id: 2,
      title: "How to Choose the Right Engine Oil",
      excerpt: "Understanding the different types of engine oils and selecting the best one for your vehicle's needs.",
      category: "engine",
      author: "Fatima Khan",
      date: "2024-01-12",
      readTime: "4 min read",
      image: "/assets/images/services/2.jpg"
    },
    {
      id: 3,
      title: "Brake System Maintenance Guide",
      excerpt: "Complete guide to maintaining your vehicle's brake system for optimal safety and performance.",
      category: "brake",
      author: "Mohammed Ali",
      date: "2024-01-10",
      readTime: "6 min read",
      image: "/assets/images/services/3.jpg"
    },
    {
      id: 4,
      title: "Tire Care and Safety Tips",
      excerpt: "Essential tips for maintaining your tires and ensuring safe driving conditions.",
      category: "tire",
      author: "Sarah Johnson",
      date: "2024-01-08",
      readTime: "3 min read",
      image: "/assets/images/services/4.jpg"
    },
    {
      id: 5,
      title: "Common Engine Problems and Solutions",
      excerpt: "Identify and troubleshoot common engine issues before they become major problems.",
      category: "engine",
      author: "Ahmed Rahman",
      date: "2024-01-05",
      readTime: "7 min read",
      image: "/assets/images/services/5.jpg"
    },
    {
      id: 6,
      title: "Winter Car Care Checklist",
      excerpt: "Prepare your vehicle for winter weather with our comprehensive maintenance checklist.",
      category: "maintenance",
      author: "Fatima Khan",
      date: "2024-01-03",
      readTime: "5 min read",
      image: "/assets/images/services/6.jpg"
    }
  ];

  const categories = [
    { key: "all", label: "All Posts" },
    { key: "maintenance", label: "Maintenance" },
    { key: "engine", label: "Engine" },
    { key: "brake", label: "Brake" },
    { key: "tire", label: "Tire" }
  ];

  const filteredPosts = blogPosts.filter(post => {
    if (filter === "all") return true;
    return post.category === filter;
  });

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-gray-50 pt-10">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Car Care Blog</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Expert tips, guides, and insights to help you maintain your vehicle
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-white py-8 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category.key}
                onClick={() => setFilter(category.key)}
                className={`px-6 py-3 rounded-lg font-medium transition ${
                  filter === category.key
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Post */}
      {featuredPost && filter === "all" && (
        <div className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Featured Article</h2>
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-full">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                    <span className="text-gray-500 ml-4">{featuredPost.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <span className="text-blue-600 font-semibold">
                          {featuredPost.author.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{featuredPost.author}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(featuredPost.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Link href={`/blog/${featuredPost.id}`}>
                      <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition">
                        Read More
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Blog Posts Grid */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">
            {filter === "all" ? "Latest Articles" : `${categories.find(c => c.key === filter)?.label}`}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-48">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium capitalize">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <span className="text-gray-500 text-sm">{post.readTime}</span>
                    <span className="mx-2 text-gray-300">•</span>
                    <span className="text-gray-500 text-sm">
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
                        <span className="text-blue-600 text-sm font-semibold">
                          {post.author.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <span className="text-sm text-gray-600">{post.author}</span>
                    </div>
                    <Link href={`/blog/${post.id}`}>
                      <button className="text-orange-500 hover:text-orange-600 font-medium text-sm transition">
                        Read More →
                      </button>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest automotive tips and maintenance guides.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-l-lg border-0 focus:ring-2 focus:ring-orange-500 focus:outline-none text-gray-800"
              />
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-r-lg font-medium transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Topics */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">Popular Topics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Engine Maintenance",
              "Brake Safety",
              "Tire Care",
              "Oil Changes",
              "Battery Care",
              "AC Service",
              "Transmission",
              "Electrical Systems"
            ].map((topic, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg text-center hover:bg-gray-100 transition cursor-pointer">
                <span className="text-gray-700 font-medium">{topic}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 