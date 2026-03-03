import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    Search,
    Filter,
    Calendar,
    Users as UsersIcon,
    MoreVertical,
    ExternalLink,
    CheckCircle,
    XCircle,
    EyeOff,
    Slash,
    Flag,
    ListFilter,
    MapPin,
    Camera
} from "lucide-react";
import EventService from "../services/EventService";

const EventsListing = () => {
    const navigate = useNavigate();

    const getImageUrl = (url) => {
        if (!url) return null;
        if (url.startsWith('http')) return url;
        const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || "";
        const baseUrl = rawBaseUrl.split('/api')[0] || window.location.origin.replace(':5173', ':3000');
        return `${baseUrl}/uploads/${url.startsWith('/') ? url.slice(1) : url}`;
    };
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [isPremiumFilter, setIsPremiumFilter] = useState("");
    const [activeMenuId, setActiveMenuId] = useState(null);
    const [showFilters, setShowFilters] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const EVENTS_PER_PAGE = 10;

    useEffect(() => {
        const handleClickOutside = () => setActiveMenuId(null);
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    useEffect(() => {
        fetchEvents();
    }, [statusFilter, isPremiumFilter]);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const data = await EventService.getAllEvents({
                status: statusFilter,
                isPremium: isPremiumFilter,
                search: searchTerm
            });
            setEvents(data);
        } catch (error) {
            console.error("Failed to fetch events:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        if (e.key === "Enter") {
            fetchEvents();
        }
    };

    const handleUpdateStatus = async (eventId, newStatus) => {
        try {
            setLoading(true);
            await EventService.updateEventStatus(eventId, newStatus);
            // Refresh the list after update
            await fetchEvents();
        } catch (error) {
            console.error("Failed to update event status:", error);
            alert("Failed to update status. Please try again.");
        } finally {
            setLoading(false);
            setActiveMenuId(null);
        }
    };

    const handleBlockEvent = async (eventId) => {
        if (window.confirm("Are you sure you want to block this event? This will remove it from the platform.")) {
            try {
                setLoading(true);
                await EventService.deleteEvent(eventId);
                await fetchEvents();
            } catch (error) {
                console.error("Failed to block event:", error);
                alert("Failed to block event. Please try again.");
            } finally {
                setLoading(false);
                setActiveMenuId(null);
            }
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "APPROVED": return "text-green-500 bg-green-500/10 border-green-500/50";
            case "PENDING_ADMIN": return "text-yellow-500 bg-yellow-500/10 border-yellow-500/50";
            case "REJECTED": return "text-red-500 bg-red-500/10 border-red-500/50";
            case "CANCELLED": return "text-gray-400 bg-gray-400/10 border-gray-400/30";
            default: return "text-[#c5a030]/60 bg-[#c5a030]/5 border-[#c5a030]/20";
        }
    };

    return (
        <div className="flex-1 bg-[#050505] min-h-screen text-gray-200 font-sans">
            <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-[#c5a030] tracking-tight">All Events Listing</h1>
                    </div>
                </div>

                {/* Filters & Search Bar */}
                <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 p-6 mb-8 shadow-2xl">
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <div className="relative flex-1 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c5a030]/40 group-focus-within:text-[#c5a030] transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search by title or host..."
                                className="w-full bg-[#121212] border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-[#c5a030]/50 transition-all placeholder:text-gray-600"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={handleSearch}
                            />
                        </div>
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold transition-all ${showFilters ? "bg-[#c5a030] text-black" : "bg-[#121212] text-[#c5a030] border border-white/5 hover:bg-white/5"
                                }`}
                        >
                            <ListFilter size={18} /> Filters
                        </button>
                    </div>

                    {showFilters && (
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/5">
                            <select
                                className="bg-[#121212] border border-white/5 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-[#c5a030]/50"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="">All Statuses</option>
                                <option value="PENDING_ADMIN">Pending Approval</option>
                                <option value="APPROVED">Approved</option>
                                <option value="REJECTED">Rejected</option>
                            </select>
                            <select
                                className="bg-[#121212] border border-white/5 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-[#c5a030]/50"
                                value={isPremiumFilter}
                                onChange={(e) => setIsPremiumFilter(e.target.value)}
                            >
                                <option value="">Premium: All</option>
                                <option value="true">Yes</option>
                                <option value="false">No</option>
                            </select>
                            <div className="bg-[#121212] border border-white/5 rounded-xl px-4 py-3 text-sm flex items-center gap-2 text-gray-500">
                                <MapPin size={16} className="text-[#c5a030]/60" />
                                <span>City: All Cities</span>
                            </div>
                            <div className="bg-[#121212] border border-white/5 rounded-xl px-4 py-3 text-sm flex items-center gap-2 text-gray-500">
                                <Calendar size={16} className="text-[#c5a030]/60" />
                                <span>Date Range</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Table Container */}
                <div className="bg-[#0a0a0a] border border-[#c5a030]/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#c5a030]/10 bg-gradient-to-r from-[#c5a030]/5 to-transparent">
                                <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">Title</th>
                                <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">Host Info</th>
                                <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">City</th>
                                <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">Status</th>
                                <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">Date</th>
                                <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em] text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#c5a030]/5">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-20 text-center text-gray-500">
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="w-12 h-12 border-4 border-[#c5a030]/20 border-t-[#c5a030] rounded-full animate-spin"></div>
                                            <span className="animate-pulse">Loading Events...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : events.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-20 text-center text-gray-500">No events found</td>
                                </tr>
                            ) : events.slice((currentPage - 1) * EVENTS_PER_PAGE, currentPage * EVENTS_PER_PAGE).map((event, index) => {
                                const isTopRow = index < 2;
                                const dropdownClasses = `absolute right-0 ${isTopRow ? "top-full mt-2" : "bottom-full mb-2"
                                    } w-48 bg-[#0a0a0a] border border-[#c5a030]/20 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] py-2 z-50 backdrop-blur-xl animate-in fade-in ${isTopRow ? "slide-in-from-top-2" : "slide-in-from-bottom-2"
                                    } duration-200`;

                                return (
                                    <tr
                                        key={event.id}
                                        className="hover:bg-[#c5a030]/5 transition-all group cursor-pointer"
                                        onClick={() => navigate(`/admin/events/${event.id}`)}
                                    >
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-white group-hover:text-[#c5a030] transition-colors line-clamp-1">
                                                {event.myPlanTo}
                                            </div>
                                            <div className="text-[10px] text-gray-500 uppercase tracking-widest mt-0.5">{event.experienceType}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-gray-300 group-hover:text-white transition-colors text-xs">
                                                {event.Host?.Profile?.fullName || event.Host?.fullName || "Glome Admin"}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-400 capitalize">{event.City?.name || "Global"}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase border shadow-sm ${getStatusColor(event.status)}`}>
                                                {event.status.replace("_", " ")}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-500 text-xs">
                                            {new Date(event.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                                            <div className="relative inline-block text-left">
                                                <button
                                                    onClick={() => setActiveMenuId(activeMenuId === event.id ? null : event.id)}
                                                    className={`p-2.5 rounded-xl transition-all duration-300 ${activeMenuId === event.id ? "bg-[#c5a030] text-black shadow-lg shadow-[#c5a030]/20" : "text-gray-500 hover:text-[#c5a030] hover:bg-white/5"}`}
                                                >
                                                    <MoreVertical size={20} />
                                                </button>

                                                {activeMenuId === event.id && (
                                                    <div className={dropdownClasses}>
                                                        <div className="px-4 py-2 mb-1 border-b border-[#c5a030]/10">
                                                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Event Menu</span>
                                                        </div>

                                                        {/* Moderation Actions - Only for PENDING */}
                                                        {event.status === 'PENDING_ADMIN' && (
                                                            <>
                                                                <button
                                                                    onClick={() => handleUpdateStatus(event.id, 'APPROVED')}
                                                                    className="w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-green-400 hover:bg-green-500/10 hover:text-green-500 flex items-center gap-3 transition-colors"
                                                                >
                                                                    <CheckCircle size={14} /> Approve
                                                                </button>
                                                                <button
                                                                    onClick={() => handleUpdateStatus(event.id, 'REJECTED')}
                                                                    className="w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-red-500/10 hover:text-red-500 flex items-center gap-3 transition-colors"
                                                                >
                                                                    <XCircle size={14} /> Reject
                                                                </button>
                                                            </>
                                                        )}

                                                        {/* Block Action - Available for PENDING and APPROVED */}
                                                        {(event.status === 'PENDING_ADMIN' || event.status === 'APPROVED') && (
                                                            <button
                                                                onClick={() => handleBlockEvent(event.id)}
                                                                className="w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-orange-400 hover:bg-orange-500/10 hover:text-orange-500 flex items-center gap-3 transition-colors"
                                                            >
                                                                <Slash size={14} /> Block Event
                                                            </button>
                                                        )}

                                                        <div className="border-t border-[#c5a030]/5 my-1"></div>

                                                        <button
                                                            onClick={() => navigate(`/admin/events/${event.id}`)}
                                                            className="w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-300 hover:bg-white/5 hover:text-[#c5a030] flex items-center gap-3 transition-colors"
                                                        >
                                                            <ExternalLink size={14} /> View Event
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

                    {/* Pagination */}
                    {!loading && events.length > 0 && (() => {
                        const totalPages = Math.ceil(events.length / EVENTS_PER_PAGE);
                        return (
                            <div className="px-6 py-5 border-t border-[#c5a030]/10 flex items-center justify-between text-xs text-gray-500">
                                <div>Showing <span className="text-white font-bold">{Math.min((currentPage - 1) * EVENTS_PER_PAGE + 1, events.length)}–{Math.min(currentPage * EVENTS_PER_PAGE, events.length)}</span> of <span className="text-white font-bold">{events.length}</span> results</div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                        disabled={currentPage === 1}
                                        className={`px-4 py-2 border border-[#c5a030]/20 rounded-lg transition-all ${currentPage === 1 ? "opacity-40 cursor-not-allowed" : "hover:border-[#c5a030] hover:text-[#c5a030]"}`}
                                    >Previous</button>
                                    <span className="px-4 py-2 text-[#c5a030] font-bold">{currentPage} / {totalPages}</span>
                                    <button
                                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                        disabled={currentPage === totalPages}
                                        className={`px-4 py-2 border border-[#c5a030]/20 rounded-lg transition-all ${currentPage === totalPages ? "opacity-40 cursor-not-allowed" : "hover:border-[#c5a030] hover:text-[#c5a030]"}`}
                                    >Next</button>
                                </div>
                            </div>
                        );
                    })()}
                </div>
            </div>
        </div>
    );
};

export default EventsListing;
