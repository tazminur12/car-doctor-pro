"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Swal from "sweetalert2";
import { generateInvoicePDF } from "@/utils/invoiceGenerator";

export default function MyBookingsPage() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("date");
    const [viewMode, setViewMode] = useState("list"); // list or grid
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingBooking, setEditingBooking] = useState(null);
    const [editFormData, setEditFormData] = useState({
        preferredDate: "",
        additionalNotes: "",
        paymentMethod: "",
        phone: "",
        address: ""
    });

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            console.log("Fetching bookings from API...");
            const response = await fetch('/api/my-bookings');
            console.log("API response status:", response.status);
            
            if (response.ok) {
                const data = await response.json();
                console.log("API response data:", data);
                setBookings(data.bookings || []);
            } else {
                const errorData = await response.json();
                console.error('API error:', errorData);
                
                // Show specific error message to user
                Swal.fire({
                    icon: 'error',
                    title: 'Failed to Load Bookings',
                    text: errorData.error || 'Unable to fetch your bookings. Please try again.',
                    confirmButtonColor: '#f97316'
                });
            }
        } catch (error) {
            console.error('Error fetching bookings:', error);
            
            // Show network error to user
            Swal.fire({
                icon: 'error',
                title: 'Connection Error',
                text: 'Unable to connect to the server. Please check your internet connection and try again.',
                confirmButtonColor: '#f97316'
            });
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'confirmed':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'in-progress':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'completed':
                return 'bg-gray-100 text-gray-800 border-gray-200';
            case 'cancelled':
                return 'bg-red-100 text-red-800 border-red-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'pending':
                return 'Pending';
            case 'confirmed':
                return 'Confirmed';
            case 'in-progress':
                return 'In Progress';
            case 'completed':
                return 'Completed';
            case 'cancelled':
                return 'Cancelled';
            default:
                return 'Unknown';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending':
                return (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                );
            case 'confirmed':
                return (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                );
            case 'in-progress':
                return (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                    </svg>
                );
            case 'completed':
                return (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                );
            case 'cancelled':
                return (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                );
            default:
                return (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                );
        }
    };

    const handleCancelBooking = async (bookingId) => {
        const result = await Swal.fire({
            title: 'Cancel Booking?',
            text: "Are you sure you want to cancel this booking? This action cannot be undone.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#f97316',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Yes, cancel it!',
            cancelButtonText: 'No, keep it'
        });

        if (result.isConfirmed) {
            try {
                const response = await fetch(`/api/my-bookings/${bookingId}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Booking Cancelled!',
                        text: 'Your booking has been cancelled successfully.',
                        confirmButtonColor: '#f97316'
                    });
                    fetchBookings(); // Refresh the list
                } else {
                    throw new Error('Failed to cancel booking');
                }
            } catch (error) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error!',
                    text: 'Failed to cancel booking. Please try again.',
                    confirmButtonColor: '#f97316'
                });
            }
        }
    };

    const handleEditBooking = (booking) => {
        setEditingBooking(booking);
        setEditFormData({
            preferredDate: booking.bookingInfo?.preferredDate ? new Date(booking.bookingInfo.preferredDate).toISOString().split('T')[0] : "",
            additionalNotes: booking.bookingInfo?.additionalNotes || "",
            paymentMethod: booking.bookingInfo?.paymentMethod || "cash",
            phone: booking.customerInfo?.phone || "",
            address: booking.customerInfo?.address?.street || ""
        });
        setShowEditModal(true);
    };

    const handleUpdateBooking = async () => {
        if (!editingBooking) return;

        try {
            const response = await fetch(`/api/my-bookings/${editingBooking._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(editFormData)
            });

            if (response.ok) {
                Swal.fire({
                    icon: 'success',
                    title: 'Booking Updated!',
                    text: 'Your booking has been updated successfully.',
                    confirmButtonColor: '#f97316'
                });
                setShowEditModal(false);
                setEditingBooking(null);
                fetchBookings(); // Refresh the list
            } else {
                throw new Error('Failed to update booking');
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error!',
                text: 'Failed to update booking. Please try again.',
                confirmButtonColor: '#f97316'
            });
        }
    };

    const handleDownloadInvoice = async (booking) => {
        try {
            // Show loading state
            Swal.fire({
                title: 'Generating Invoice...',
                text: 'Please wait while we create your invoice.',
                allowOutsideClick: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            });

            // Generate and download invoice
            await generateInvoicePDF(booking);

            // Show success message
            Swal.fire({
                icon: 'success',
                title: 'Invoice Downloaded!',
                text: 'Your invoice has been generated and downloaded successfully.',
                confirmButtonColor: '#f97316'
            });

        } catch (error) {
            console.error('Invoice generation error:', error);
            Swal.fire({
                icon: 'error',
                title: 'Invoice Generation Failed',
                text: 'Failed to generate invoice. Please try again.',
                confirmButtonColor: '#f97316'
            });
        }
    };

    const handleDownloadAllInvoices = async () => {
        try {
            // Show loading state
            Swal.fire({
                title: 'Generating All Invoices...',
                text: 'Please wait while we create invoices for all your bookings.',
                allowOutsideClick: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            });

            // Generate invoices for all bookings
            for (let i = 0; i < bookings.length; i++) {
                const booking = bookings[i];
                await generateInvoicePDF(booking);
                
                // Small delay between downloads
                await new Promise(resolve => setTimeout(resolve, 500));
            }

            // Show success message
            Swal.fire({
                icon: 'success',
                title: 'All Invoices Downloaded!',
                text: `Successfully generated ${bookings.length} invoices.`,
                confirmButtonColor: '#f97316'
            });

        } catch (error) {
            console.error('Bulk invoice generation error:', error);
            Swal.fire({
                icon: 'error',
                title: 'Invoice Generation Failed',
                text: 'Failed to generate some invoices. Please try again.',
                confirmButtonColor: '#f97316'
            });
        }
    };

    const handleContactSupport = () => {
        Swal.fire({
            icon: 'info',
            title: 'Contact Support',
            text: 'Our support team will contact you shortly.',
            confirmButtonColor: '#f97316'
        });
    };

    // Filter and sort bookings
    const filteredAndSortedBookings = bookings
        .filter(booking => {
            if (filter !== "all" && booking.status !== filter) return false;
            if (searchTerm) {
                const searchLower = searchTerm.toLowerCase();
                return (
                    booking.serviceInfo?.serviceTitle?.toLowerCase().includes(searchLower) ||
                    booking.customerInfo?.firstName?.toLowerCase().includes(searchLower) ||
                    booking.customerInfo?.lastName?.toLowerCase().includes(searchLower) ||
                    booking._id?.toLowerCase().includes(searchLower)
                );
            }
            return true;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case 'date':
                    return new Date(b.createdAt) - new Date(a.createdAt);
                case 'price':
                    return b.serviceInfo?.totalAmount - a.serviceInfo?.totalAmount;
                case 'status':
                    return a.status.localeCompare(b.status);
                default:
                    return 0;
            }
        });

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading your bookings...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">My Bookings</h1>
                    <p className="text-gray-600">Track your service bookings and appointments</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                    {[
                        { label: "Total Bookings", value: bookings.length, color: "bg-blue-500" },
                        { label: "Pending", value: bookings.filter(b => b.status === 'pending').length, color: "bg-yellow-500" },
                        { label: "Confirmed", value: bookings.filter(b => b.status === 'confirmed').length, color: "bg-green-500" },
                        { label: "In Progress", value: bookings.filter(b => b.status === 'in-progress').length, color: "bg-blue-600" },
                        { label: "Completed", value: bookings.filter(b => b.status === 'completed').length, color: "bg-gray-500" }
                    ].map((stat, index) => (
                        <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600">{stat.label}</p>
                                    <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                                </div>
                                <div className={`w-8 h-8 rounded-full ${stat.color} flex items-center justify-center`}>
                                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Controls */}
                <div className="bg-white rounded-xl p-6 mb-6 shadow-sm">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        {/* Search and Filter */}
                        <div className="flex flex-col sm:flex-row gap-4 flex-1">
                            {/* Search */}
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    placeholder="Search bookings..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                />
                                <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                                </svg>
                            </div>

                            {/* Sort */}
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                            >
                                <option value="date">Sort by Date</option>
                                <option value="price">Sort by Price</option>
                                <option value="status">Sort by Status</option>
                            </select>

                            {/* View Mode */}
                            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                                <button
                                    onClick={() => setViewMode("list")}
                                    className={`px-3 py-2 ${viewMode === "list" ? "bg-orange-500 text-white" : "bg-white text-gray-600"}`}
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                                    </svg>
                                </button>
                                <button
                                    onClick={() => setViewMode("grid")}
                                    className={`px-3 py-2 ${viewMode === "grid" ? "bg-orange-500 text-white" : "bg-white text-gray-600"}`}
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Filter Tabs */}
                        <div className="flex flex-wrap gap-2">
                            {[
                                { key: "all", label: "All", count: bookings.length },
                                { key: "pending", label: "Pending", count: bookings.filter(b => b.status === 'pending').length },
                                { key: "confirmed", label: "Confirmed", count: bookings.filter(b => b.status === 'confirmed').length },
                                { key: "in-progress", label: "In Progress", count: bookings.filter(b => b.status === 'in-progress').length },
                                { key: "completed", label: "Completed", count: bookings.filter(b => b.status === 'completed').length }
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => setFilter(tab.key)}
                                    className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                                        filter === tab.key
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {tab.label} ({tab.count})
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bookings List/Grid */}
                {filteredAndSortedBookings.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-xl shadow-sm">
                        <div className="w-24 h-24 mx-auto mb-4 text-gray-400">
                            <svg fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">No bookings found</h3>
                        <p className="text-gray-500 mb-6">
                            {searchTerm ? `No bookings match "${searchTerm}"` : "You haven't made any bookings yet."}
                        </p>
                        <Link href="/services">
                            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition">
                                Book a Service
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
                        {filteredAndSortedBookings.map((booking) => (
                            <div key={booking._id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                                                <Image
                                                    src={booking.serviceInfo?.serviceImg || "/assets/images/services/1.jpg"}
                                                    alt={booking.serviceInfo?.serviceTitle}
                                                    width={48}
                                                    height={48}
                                                    className="object-cover w-full h-full"
                                                />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-lg text-gray-800">
                                                    {booking.serviceInfo?.serviceTitle}
                                                </h3>
                                                <p className="text-sm text-gray-500">
                                                    ID: {booking._id.slice(-8)}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {getStatusIcon(booking.status)}
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
                                                {getStatusText(booking.status)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-4">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-gray-600">Service Price:</span>
                                            <span className="font-semibold">৳{booking.serviceInfo?.servicePrice}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-gray-600">Total Amount:</span>
                                            <span className="text-lg font-bold text-gray-800">৳{booking.serviceInfo?.totalAmount}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-gray-600">Booking Date:</span>
                                            <span className="text-sm">{new Date(booking.createdAt).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-gray-600">Preferred Date:</span>
                                            <span className="text-sm">{new Date(booking.bookingInfo?.preferredDate).toLocaleDateString()}</span>
                                        </div>
                                    </div>

                                    <div className="border-t border-gray-100 pt-4">
                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                            <div>
                                                <span className="text-gray-500">Customer:</span>
                                                <p className="font-medium">{booking.customerInfo?.firstName} {booking.customerInfo?.lastName}</p>
                                            </div>
                                            <div>
                                                <span className="text-gray-500">Payment:</span>
                                                <p className="font-medium capitalize">{booking.bookingInfo?.paymentMethod}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex gap-2">
                                        <button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded text-sm transition">
                                            View Details
                                        </button>
                                        {(booking.status === 'pending' || booking.status === 'confirmed') && (
                                            <button 
                                                onClick={() => handleEditBooking(booking)}
                                                className="flex-1 bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded text-sm transition"
                                            >
                                                Edit
                                            </button>
                                        )}
                                        {booking.status === 'pending' && (
                                            <button 
                                                onClick={() => handleCancelBooking(booking._id)}
                                                className="flex-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded text-sm transition"
                                            >
                                                Cancel
                                            </button>
                                        )}
                                        {booking.status === 'confirmed' && (
                                            <button 
                                                onClick={handleContactSupport}
                                                className="flex-1 bg-purple-500 hover:bg-purple-600 text-white px-3 py-2 rounded text-sm transition"
                                            >
                                                Contact
                                            </button>
                                        )}
                                        <button 
                                            onClick={() => handleDownloadInvoice(booking)}
                                            className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-3 py-2 rounded text-sm transition"
                                        >
                                            Invoice
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Quick Actions */}
                <div className="mt-8 bg-white rounded-xl p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
                    <div className="flex flex-wrap gap-3">
                        <Link href="/services">
                            <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                                </svg>
                                Book New Service
                            </button>
                        </Link>
                        <button 
                            onClick={handleContactSupport}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            Contact Support
                        </button>
                        <button 
                            onClick={handleDownloadAllInvoices}
                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                            Download All Invoices
                        </button>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            {showEditModal && editingBooking && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-semibold text-gray-800">Edit Booking</h3>
                                <button
                                    onClick={() => setShowEditModal(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Service
                                    </label>
                                    <input
                                        type="text"
                                        value={editingBooking.serviceInfo?.serviceTitle}
                                        disabled
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Preferred Date *
                                    </label>
                                    <input
                                        type="date"
                                        value={editFormData.preferredDate}
                                        onChange={(e) => setEditFormData({...editFormData, preferredDate: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        value={editFormData.phone}
                                        onChange={(e) => setEditFormData({...editFormData, phone: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        placeholder="Enter phone number"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Address
                                    </label>
                                    <textarea
                                        value={editFormData.address}
                                        onChange={(e) => setEditFormData({...editFormData, address: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        rows="3"
                                        placeholder="Enter address"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Payment Method
                                    </label>
                                    <select
                                        value={editFormData.paymentMethod}
                                        onChange={(e) => setEditFormData({...editFormData, paymentMethod: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                    >
                                        <option value="cash">Cash</option>
                                        <option value="bkash">bKash</option>
                                        <option value="nagad">Nagad</option>
                                        <option value="card">Credit/Debit Card</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Additional Notes
                                    </label>
                                    <textarea
                                        value={editFormData.additionalNotes}
                                        onChange={(e) => setEditFormData({...editFormData, additionalNotes: e.target.value})}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                        rows="3"
                                        placeholder="Any additional notes or special requests"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 mt-6">
                                <button
                                    onClick={() => setShowEditModal(false)}
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpdateBooking}
                                    className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
                                >
                                    Update Booking
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
} 