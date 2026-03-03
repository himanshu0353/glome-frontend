import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Added useParams, useNavigate
import { useDispatch, useSelector } from "react-redux"; // Added Redux hooks
import {
  fetchUserDetails,
  clearSelectedUser,
  banUser,
  suspendUser,
  activateUser,
} from "../features/users/adminUserSlice"; // Added actions
import UserActionModal from "../components/UserActionModal";
import {
  User,
  Phone,
  Briefcase,
  Calendar,
  MapPin,
  Instagram,
  Linkedin,
  Twitter,
  Hash,
  Clock,
  ShieldCheck,
  Users,
  Activity,
  CheckCircle,
  Award,
  Globe,
  UserX,
  Ban,
  Camera,
} from "lucide-react";

const getImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || "";
  const baseUrl = rawBaseUrl.split('/api')[0] || window.location.origin.replace(':5173', ':3000');
  return `${baseUrl}/uploads/${url.startsWith('/') ? url.slice(1) : url}`;
};

// --- Helper Components (Restored) ---

const StatusBadge = ({ status, type }) => {
  const getStatusColor = () => {
    const s = status?.toUpperCase();
    if (s === "APPROVED" || s === "ACTIVE" || s === "APPLICATION_ACCEPTED")
      return "bg-green-100 text-green-700 border-green-200";
    if (s === "PENDING" || s === "SUBMITTED" || s === "PENDING_APPROVAL" || s === "ONBOARDING")
      return "bg-amber-100 text-amber-700 border-amber-200";
    if (s === "REJECTED" || s === "BANNED" || s === "SUSPENDED" || s === "APPLICATION_REJECTED")
      return "bg-red-100 text-red-700 border-red-200";
    return "bg-gray-100 text-gray-700 border-gray-200";
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor()}`}
    >
      {status || "N/A"}
    </span>
  );
};

const InfoRow = ({ icon: Icon, label, value, isLink }) => (
  <div className="flex items-center gap-3 p-2 hover:bg-[#c5a030]/5 rounded-lg transition-colors">
    <div className="w-10 h-10 rounded-full bg-[#c5a030]/10 flex items-center justify-center text-[#c5a030]">
      <Icon size={20} />
    </div>
    <div className="flex-1 overflow-hidden">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-0.5">
        {label}
      </p>
      {isLink && value ? (
        <a
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-[#0f6cbd] hover:underline truncate block"
        >
          {value}
        </a>
      ) : (
        <p className="text-sm font-semibold text-white truncate">
          {value || "N/A"}
        </p>
      )}
    </div>
  </div>
);

const UserProfilePreview = () => {
  const { userId } = useParams(); // Get ID from URL
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedUser, loading, error } = useSelector(
    (state) => state.adminUser,
  );

  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    type: "suspend",
  });

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserDetails(userId));
    }
    return () => {
      dispatch(clearSelectedUser());
    };
  }, [userId, dispatch]);

  const handleConfirmAction = (reason) => {
    if (modalConfig.type === "ban") {
      dispatch(banUser(userId));
    } else if (modalConfig.type === "suspend") {
      dispatch(suspendUser(userId));
    } else if (modalConfig.type === "activate") {
      dispatch(activateUser(userId));
    }
    setModalConfig((prev) => ({ ...prev, isOpen: false }));
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#c5a030] mx-auto mb-4"></div>
          <p className="text-gray-500 font-medium tracking-widest text-[10px] uppercase">Loading user profile details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-center">
        <div className="max-w-md bg-[#0a0a0a] p-8 rounded-3xl border border-red-500/20 shadow-2xl">
          <div className="text-red-500 mb-4 flex justify-center">
            <ShieldCheck size={48} />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Failed to Load Profile</h2>
          <p className="text-gray-500 mb-6 text-sm">{error}</p>
          <button
            onClick={() => navigate("/admin/users")}
            className="px-6 py-2 bg-[#c5a030] text-black rounded-xl hover:bg-[#aa892e] transition-colors font-bold text-sm uppercase tracking-wider"
          >
            Back to Directory
          </button>
        </div>
      </div>
    );
  }

  if (!selectedUser) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-center">
        <div className="max-w-md bg-[#0a0a0a] p-8 rounded-3xl border border-[#c5a030]/10 shadow-2xl">
          <div className="text-amber-500 mb-4 flex justify-center">
            <Activity size={48} />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">User Not Found</h2>
          <p className="text-gray-500 mb-6 text-sm">The profile you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => navigate("/admin/users")}
            className="px-6 py-2 bg-[#c5a030]/10 text-[#c5a030] border border-[#c5a030]/30 rounded-xl hover:bg-[#c5a030] hover:text-black transition-all font-bold text-sm uppercase tracking-wider"
          >
            Back to Directory
          </button>
        </div>
      </div>
    );
  }

  // Map Redux data to component expected structure
  const userData = {
    id: selectedUser.id,
    name: selectedUser.Profile?.fullName || "N/A",
    phoneNumber: selectedUser.mobileNumber || "N/A",
    application_status: selectedUser.applicationStatus || "N/A",
    user_status: selectedUser.userStatus || "N/A",
    approved_type: selectedUser.approvedType || "N/A",
    approved_by: selectedUser.approvedBy || "N/A",
    approved_at: selectedUser.approvedAt ? new Date(selectedUser.approvedAt).toLocaleDateString() : "N/A",
    referral_code: selectedUser.referralCode || "N/A",
    referral_count: selectedUser.referralCount || 0,
    gender: selectedUser.Profile?.gender || "N/A",
    profession: selectedUser.Profile?.profession || "N/A",
    DOB: selectedUser.Profile?.dateOfBirth || "N/A",
    bio: selectedUser.Profile?.bio || "N/A",
    next_destination: selectedUser.Profile?.nextDestination || "N/A",
    next_destination_date: selectedUser.Profile?.nextDestinationDate ? new Date(selectedUser.Profile.nextDestinationDate).toLocaleDateString() : null,
    instaUrl: selectedUser.Profile?.socialPlatform === "Instagram" ? `https://instagram.com/${selectedUser.Profile.socialHandle}` : (selectedUser.Profile?.socialHandle || null),
    linkedinUrl: selectedUser.Profile?.socialPlatform === "LinkedIn" ? `https://linkedin.com/in/${selectedUser.Profile.socialHandle}` : null,
    xUrl: selectedUser.Profile?.socialPlatform === "Twitter" ? `https://twitter.com/${selectedUser.Profile.socialHandle}` : null,
    avatar: selectedUser.Profile?.verifiedPicture || selectedUser.UserPhotos?.[0]?.photoUrl || null,
  };

  const InitialsAvatar = ({ name }) => {
    const initials = name?.charAt(0).toUpperCase() || "?";
    const colors = [
      "bg-orange-100 text-orange-600",
      "bg-purple-100 text-purple-600",
      "bg-pink-100 text-pink-600",
    ];
    const colorClass = colors[name.length % colors.length];

    return (
      <div
        className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold border-4 border-white shadow-sm ${colorClass}`}
      >
        {initials}
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="p-6 md:p-8 flex-1">
        {/* Header Card */}
        <div className="bg-[#0a0a0a] rounded-3xl shadow-2xl border border-[#c5a030]/10 p-6 mb-6 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="flex flex-col md:flex-row items-center gap-6 flex-1">
            {userData.avatar ? (
              <img
                src={getImageUrl(userData.avatar)}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-4 border-[#c5a030]/20 shadow-lg"
              />
            ) : (
              <InitialsAvatar name={userData.name} />
            )}
            <div className="text-center md:text-left">
              <h1 className="text-2xl font-bold text-white mb-1">
                {userData.name}
              </h1>
              <p className="text-sm text-gray-500 mb-3">
                User ID: #{userData.id}
              </p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <StatusBadge
                  status={userData.application_status}
                  type="application"
                />
                <StatusBadge status={userData.user_status} type="user" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 self-center md:self-center mt-4 md:mt-0">
            <button
              onClick={() => setModalConfig({ isOpen: true, type: "suspend" })}
              disabled={userData.user_status === "SUSPENDED"}
              className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
            >
              <UserX size={16} />
              Suspend User
            </button>
            <button
              onClick={() => setModalConfig({ isOpen: true, type: "ban" })}
              disabled={userData.user_status === "BANNED"}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
            >
              <Ban size={16} />
              Ban User
            </button>
            <button
              onClick={() => setModalConfig({ isOpen: true, type: "activate" })}
              disabled={userData.user_status === "ACTIVE"}
              className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
            >
              <CheckCircle size={16} />
              Active User
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Profile Section */}
            <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 p-6 shadow-xl">
              <h2 className="text-lg font-bold text-[#c5a030] mb-4 flex items-center gap-2">
                <User size={20} className="text-[#c5a030]" /> Personal
                Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InfoRow icon={User} label="Name" value={userData.name} />
                <InfoRow
                  icon={Phone}
                  label="Phone Number"
                  value={userData.phoneNumber}
                />
                <InfoRow icon={User} label="Gender" value={userData.gender} />
                <InfoRow
                  icon={Briefcase}
                  label="Profession"
                  value={userData.profession}
                />
                <InfoRow
                  icon={Calendar}
                  label="Date of Birth"
                  value={userData.DOB}
                />
                <div className="sm:col-span-2">
                  <InfoRow icon={Activity} label="Bio" value={userData.bio} />
                </div>
              </div>
            </div>

            {/* Social Links Section */}
            <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 p-6 shadow-xl">
              <h2 className="text-lg font-bold text-[#c5a030] mb-4 flex items-center gap-2">
                <Globe size={20} className="text-[#c5a030]" /> Social Links
              </h2>
              <div className="space-y-2">
                <InfoRow
                  icon={Instagram}
                  label="Instagram"
                  value={userData.instaUrl}
                  isLink
                />
                <InfoRow
                  icon={Linkedin}
                  label="LinkedIn"
                  value={userData.linkedinUrl}
                  isLink
                />
                <InfoRow
                  icon={Twitter}
                  label="X (Twitter)"
                  value={userData.xUrl}
                  isLink
                />
              </div>
            </div>

            {/* Next Destination Section */}
            <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 p-6 shadow-xl">
              <h2 className="text-lg font-bold text-[#c5a030] mb-4 flex items-center gap-2">
                <MapPin size={20} className="text-[#c5a030]" /> Next Destination
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InfoRow
                  icon={MapPin}
                  label="Destination"
                  value={userData.next_destination}
                />
                <InfoRow
                  icon={Calendar}
                  label="Date"
                  value={
                    userData.next_destination_date === "null" ||
                      !userData.next_destination_date
                      ? "Date Not Set"
                      : userData.next_destination_date
                  }
                />
              </div>
            </div>

            {/* Media Gallery Section */}
            {selectedUser?.UserPhotos && selectedUser.UserPhotos.length > 0 && (
              <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 p-6 shadow-xl mt-6">
                <h2 className="text-lg font-bold text-[#c5a030] mb-4 flex items-center gap-2">
                  <Camera size={20} className="text-[#c5a030]" /> Media Gallery
                </h2>
                <div className="grid grid-cols-3 gap-3">
                  {selectedUser.UserPhotos.map((photo, idx) => (
                    <div key={idx} className="aspect-square rounded-xl overflow-hidden border border-white/5 bg-[#121212] group cursor-pointer relative">
                      <img
                        src={getImageUrl(photo.photoUrl)}
                        alt=""
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-[#c5a030]/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-center p-2">
                        <span className="text-[8px] font-black uppercase tracking-tighter text-white bg-black/50 px-2 py-1 rounded backdrop-blur-sm border border-white/10">Position {photo.position}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Status & Approval Section */}
            <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 p-6 shadow-xl">
              <h2 className="text-lg font-bold text-[#c5a030] mb-4 flex items-center gap-2">
                <ShieldCheck size={20} className="text-[#c5a030]" /> Account
                Overview
              </h2>
              <div className="grid grid-cols-1 gap-4">
                <InfoRow
                  icon={CheckCircle}
                  label="Application Status"
                  value={userData.application_status.replace(/_/g, " ")}
                />
                <InfoRow
                  icon={Activity}
                  label="User Status"
                  value={userData.user_status}
                />
                <InfoRow
                  icon={Award}
                  label="Approval Type"
                  value={userData.approved_type}
                />
              </div>
            </div>

            {/* Referral Section */}
            <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 p-6 shadow-xl">
              <h2 className="text-lg font-bold text-[#c5a030] mb-4 flex items-center gap-2">
                <Users size={20} className="text-[#c5a030]" /> Referral Details
              </h2>
              <div className="grid grid-cols-1 gap-4">
                <InfoRow
                  icon={User}
                  label="Approved By"
                  value={userData.approved_by}
                />
                <InfoRow
                  icon={Clock}
                  label="Approved At"
                  value={userData.approved_at}
                />
                <InfoRow
                  icon={Hash}
                  label="Referral Code"
                  value={userData.referral_code}
                />
                <InfoRow
                  icon={Users}
                  label="Referral Count"
                  value={userData.referral_count?.toString()}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePreview;
