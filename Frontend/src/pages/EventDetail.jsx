import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    MapPin,
    Calendar,
    Clock,
    Users,
    CheckCircle,
    XCircle,
    EyeOff,
    Slash,
    Flag,
    Star,
    User as UserIcon,
    Camera,
    MoreVertical
} from "lucide-react";
import EventService from "../services/EventService";

const EventDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [showActionMenu, setShowActionMenu] = useState(false);

    const getImageUrl = (url) => {
        if (!url) return null;
        if (url.startsWith('http')) return url;
        const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || "";
        const baseUrl = rawBaseUrl.split('/api')[0] || window.location.origin.replace(':5173', ':3000');
        return `${baseUrl}/uploads/${url.startsWith('/') ? url.slice(1) : url}`;
    };

    useEffect(() => {
        fetchEventDetails();
    }, [id]);

    const fetchEventDetails = async () => {
        try {
            setLoading(true);
            const data = await EventService.getEventById(id);
            setEvent(data);
        } catch (error) {
            console.error("Failed to fetch event details:", error);
        } finally {
            setLoading(false);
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

    const handleUpdateStatus = async (eventId, newStatus) => {
        try {
            setActionLoading(true);
            await EventService.updateEventStatus(eventId, newStatus);
            await fetchEventDetails();
        } catch (error) {
            console.error("Failed to update event status:", error);
            alert("Failed to update status. Please try again.");
        } finally {
            setActionLoading(false);
        }
    };



    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-[#c5a030]/20 border-t-[#c5a030] rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="flex-1 p-8">
                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[#c5a030] mb-8">
                    <ArrowLeft size={20} /> Back to Events
                </button>
                <div className="text-center py-20 bg-[#121212] rounded-2xl border border-[#c5a030]/10">
                    <h2 className="text-2xl font-bold text-gray-500">Event Not Found</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1">
            <div className="p-8">
                <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[#c5a030]/70 hover:text-[#c5a030] mb-8 transition-colors group">
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />

                </button>

                <div className="grid grid-cols-3 gap-8 mb-8">
                    {/* LEFT SECTION - Event Information */}
                    <div className="col-span-2 space-y-8">
                        <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 overflow-hidden shadow-2xl">
                            {/* Cover Image */}
                            <div className="h-[450px] bg-[#121212] relative overflow-hidden group">
                                {event.Photos && event.Photos.length > 0 ? (
                                    <img src={getImageUrl(event.Photos[0].photoUrl)} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                ) : event.photoUrl ? (
                                    <img src={getImageUrl(event.photoUrl)} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-[#c5a030]/20 font-bold text-4xl uppercase tracking-[0.2em]">Glome Event</div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>

                                {/* Top-right: Status Badge + Three-dot Menu */}
                                <div className="absolute top-5 right-6 flex items-center gap-2">
                                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase border backdrop-blur-md ${getStatusColor(event.status)}`}>
                                        {event.status?.replace("_", " ")}
                                    </span>
                                    {event.status === 'PENDING_ADMIN' && (
                                        <div className="relative">
                                            <button
                                                onClick={() => setShowActionMenu(!showActionMenu)}
                                                className="p-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-xl text-white hover:bg-[#c5a030] hover:border-[#c5a030] transition-all duration-200"
                                            >
                                                <MoreVertical size={16} />
                                            </button>
                                            {showActionMenu && (
                                                <div className="absolute right-0 top-full mt-2 w-44 bg-[#121212] border border-[#c5a030]/20 rounded-2xl shadow-2xl py-2 z-50 backdrop-blur-xl">
                                                    <button
                                                        onClick={() => { handleUpdateStatus(event.id, 'APPROVED'); setShowActionMenu(false); }}
                                                        disabled={actionLoading}
                                                        className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-green-400 hover:bg-green-500/10 hover:text-green-500 flex items-center gap-3 transition-colors disabled:opacity-50"
                                                    >
                                                        <CheckCircle size={14} /> Approve
                                                    </button>
                                                    <button
                                                        onClick={() => { handleUpdateStatus(event.id, 'REJECTED'); setShowActionMenu(false); }}
                                                        disabled={actionLoading}
                                                        className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-red-400 hover:bg-red-500/10 hover:text-red-500 flex items-center gap-3 transition-colors disabled:opacity-50"
                                                    >
                                                        <XCircle size={14} /> Reject
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Bottom-left: Title */}
                                <div className="absolute bottom-6 left-8 flex flex-col gap-3">
                                    <h1 className="text-4xl font-bold text-white tracking-tight">{event.myPlanTo}</h1>
                                </div>
                            </div>

                            <div className="p-8 space-y-8">
                                {/* Core Stats Grid */}
                                <div className="grid grid-cols-4 gap-4">
                                    <div className="bg-[#121212] p-5 rounded-2xl border border-[#c5a030]/5 flex flex-col items-center text-center group hover:bg-[#c5a030]/5 transition-colors">
                                        <Calendar className="text-[#c5a030] mb-2" size={20} />
                                        <div className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mb-1">Event Date</div>
                                        <div className="text-xs font-bold text-white">{new Date(event.eventDate).toLocaleDateString()}</div>
                                    </div>
                                    <div className="bg-[#121212] p-5 rounded-2xl border border-[#c5a030]/5 flex flex-col items-center text-center group hover:bg-[#c5a030]/5 transition-colors">
                                        <Clock className="text-[#c5a030] mb-2" size={20} />
                                        <div className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mb-1">Event Time</div>
                                        <div className="text-xs font-bold text-white">{event.eventTime}</div>
                                    </div>
                                    <div className="bg-[#121212] p-5 rounded-2xl border border-[#c5a030]/5 flex flex-col items-center text-center group hover:bg-[#c5a030]/5 transition-colors">
                                        <Users className="text-[#c5a030] mb-2" size={20} />
                                        <div className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mb-1">Joined Participants</div>
                                        <div className="text-xs font-bold text-white">{event.participantCount || 0} Members</div>
                                    </div>
                                    <div className="bg-[#121212] p-5 rounded-2xl border border-[#c5a030]/5 flex flex-col items-center text-center group hover:bg-[#c5a030]/5 transition-colors">
                                        <MapPin className="text-[#c5a030] mb-2" size={20} />
                                        <div className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mb-1">Recommended Place</div>
                                        <div className="text-xs font-bold text-white line-clamp-1">{event.RecommendedPlace?.name || "Global"}</div>
                                    </div>
                                </div>

                                {/* Detailed Sections */}
                                <div className="grid grid-cols-2 gap-8 items-stretch">
                                    <div className="flex flex-col space-y-3">
                                        <h3 className="text-[10px] font-black uppercase text-[#c5a030] tracking-[0.2em] flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-[#c5a030] rounded-full"></div>
                                            The Plan
                                        </h3>
                                        <div className="bg-[#121212]/50 p-6 rounded-2xl border border-white/5 text-gray-300 text-sm leading-relaxed flex-1">
                                            {event.shortDescription}
                                        </div>
                                    </div>
                                    <div className="flex flex-col space-y-3">
                                        <h3 className="text-[10px] font-black uppercase text-[#c5a030] tracking-[0.2em] flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-[#c5a030] rounded-full"></div>
                                            Plan Offers
                                        </h3>
                                        <div className="bg-[#121212]/50 p-6 rounded-2xl border border-white/5 text-gray-300 text-sm leading-relaxed flex-1">
                                            {event.whatThisPlaceOffers}
                                        </div>
                                    </div>
                                </div>

                                {/* Additional Metadata */}
                                <div className="pt-8 border-t border-white/5 flex flex-wrap items-center gap-4">
                                    <div>
                                        <div className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mb-1">Event Type</div>
                                        <div className="text-xs font-bold text-white uppercase tracking-wider px-3 py-1 bg-white/5 rounded-lg border border-white/10 decoration-[#c5a030] w-fit">
                                            {event.experienceType}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mb-1">Category</div>
                                        <div className="text-xs font-bold text-white uppercase tracking-wider px-3 py-1 bg-white/5 rounded-lg border border-white/10 w-fit">
                                            {event.Category?.name || "Life Style"}
                                        </div>
                                    </div>
                                    {event.City?.name && (
                                        <div>
                                            <div className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mb-1">City</div>
                                            <div className="text-xs font-bold text-white uppercase tracking-wider px-3 py-1 bg-white/5 rounded-lg border border-white/10 w-fit">
                                                {event.City.name}
                                            </div>
                                        </div>
                                    )}
                                    {event.totalPeopleAllowed && (
                                        <div>
                                            <div className="text-[9px] text-gray-500 uppercase font-bold tracking-widest mb-1">Total People Allowed</div>
                                            <div className="text-xs font-bold text-white uppercase tracking-wider px-3 py-1 bg-white/5 rounded-lg border border-white/10 w-fit">
                                                {event.totalPeopleAllowed}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Photo Gallery - at bottom */}
                                {event.Photos && event.Photos.length > 1 && (
                                    <div className="space-y-4 pt-4 border-t border-white/5">
                                        <h3 className="text-[10px] font-black uppercase text-[#c5a030] tracking-[0.2em] flex items-center gap-2">
                                            <Camera size={14} />
                                            Event Gallery
                                        </h3>
                                        <div className="grid grid-cols-4 gap-4">
                                            {event.Photos.slice(1).map((photo, idx) => (
                                                <div key={idx} className="aspect-square rounded-xl overflow-hidden border border-white/5 bg-[#121212] group cursor-pointer relative">
                                                    <img
                                                        src={getImageUrl(photo.photoUrl)}
                                                        alt=""
                                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                    />
                                                    <div className="absolute inset-0 bg-[#c5a030]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                        <span className="text-[8px] font-black uppercase tracking-tighter text-white bg-black/50 px-2 py-1 rounded backdrop-blur-sm border border-white/10">Full View</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SECTION - Host Information */}
                    <div className="space-y-8">
                        <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 p-8 shadow-2xl sticky top-8">
                            <h3 className="text-xs font-bold text-[#c5a030] uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                                <div className="w-4 h-4 rounded-full border border-[#c5a030]/30 flex items-center justify-center text-[10px] font-bold">H</div>
                                Host Information
                            </h3>
                            <div className="flex flex-col items-center space-y-6">
                                <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-br from-[#c5a030] via-transparent to-[#c5a030]/50 relative">
                                    <div className="w-full h-full rounded-full bg-[#1a1a1a] overflow-hidden flex items-center justify-center border border-[#c5a030]/20">
                                        {event.Host?.Profile?.verifiedPicture ? (
                                            <img src={getImageUrl(event.Host.Profile.verifiedPicture)} alt="" className="w-full h-full object-cover" />
                                        ) : event.Host?.UserPhotos?.[0]?.photoUrl ? (
                                            <img src={getImageUrl(event.Host.UserPhotos[0].photoUrl)} alt="" className="w-full h-full object-cover" />
                                        ) : (
                                            <UserIcon size={40} className="text-[#c5a030]/40" />
                                        )}
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 bg-[#c5a030] text-black w-7 h-7 rounded-full flex items-center justify-center shadow-lg">
                                        <CheckCircle size={16} />
                                    </div>
                                </div>
                                <div className="text-center pb-2">
                                    <h2 className="text-xl font-bold text-white">{event.Host?.Profile?.fullName || "Verified User"}</h2>
                                    <div className="text-xs text-[#c5a030]/70 font-mono mt-1 mb-2">{event.Host?.mobileNumber}</div>
                                    <div className="flex flex-wrap justify-center gap-2 mt-3">
                                        {event.Host?.Profile?.profession && (
                                            <span className="px-3 py-1 bg-white/5 border border-white/10 text-gray-400 text-[10px] font-bold rounded-lg uppercase">
                                                {event.Host.Profile.profession}
                                            </span>
                                        )}
                                        {event.Host?.Profile?.gender && (
                                            <span className="px-3 py-1 bg-[#c5a030]/10 border border-[#c5a030]/20 text-[#c5a030] text-[10px] font-bold rounded-lg uppercase">
                                                {event.Host.Profile.gender}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="w-full space-y-4 pt-6 border-t border-white/5">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500 font-medium tracking-tight uppercase text-[10px] font-bold">Member Since</span>
                                        <span className="text-white font-bold text-xs uppercase">
                                            {event.Host?.createdAt ? new Date(event.Host.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : "N/A"}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-500 font-medium tracking-tight uppercase text-[10px] font-bold">Total Hosted</span>
                                        <span className="text-white font-bold text-xs uppercase">
                                            {event.hostEventCount || 0} Events
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => navigate(`/user/${event.hostId}`)}
                                    className="w-full py-3.5 bg-white/5 border border-[#c5a030]/30 text-[#c5a030] rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#c5a030] hover:text-black transition-all duration-300"
                                >
                                    View Complete Profile
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetail;
