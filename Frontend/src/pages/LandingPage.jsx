import React, { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../features/users/adminUserSlice";
import {
  Search,
  Filter,
  Eye,
  ListFilter,
  Download,
  ChevronLeft,
  ChevronRight,
  User,
  Plus,
  MoreVertical,
  CheckCircle,
  XCircle,
  Camera
} from "lucide-react";

const getImageUrl = (url) => {
  if (!url) return null;
  if (url.startsWith('http')) return url;
  const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || "";
  const baseUrl = rawBaseUrl.split('/api')[0] || window.location.origin.replace(':5173', ':3000');
  return `${baseUrl}/uploads/${url.startsWith('/') ? url.slice(1) : url}`;
};

import { updateApplicationStatus } from "../features/users/adminUserSlice";

const LandingPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux state
  const { userList, pagination, loading, error } = useSelector(
    (state) => state.adminUser,
  );

  // Local UI state
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    gender: "",
    applicationStatus: "",
    activeStatus: "",
  });
  const [activeMenuId, setActiveMenuId] = useState(null);

  // Close menu on click outside
  useEffect(() => {
    const handleClickOutside = () => setActiveMenuId(null);
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Fetch users on mount and page change
  useEffect(() => {
    dispatch(fetchUsers({ page: 1, limit: 10 }));
  }, [dispatch]);

  const handlePageChange = (newPage) => {
    dispatch(fetchUsers({ page: newPage, limit: 10 }));
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await dispatch(updateApplicationStatus({ id, status })).unwrap();
      setActiveMenuId(null);
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Failed to update status. Please try again.");
    }
  };

  const handleExport = () => {
    const headers = ["User Name", "Status", "City", "Mobile Number", "Created At"];
    const rows = formattedUsers.map(u => [u.name, u.statusLabel, u.city, u.phoneNumber, u.createdAtFormatted]);
    const csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n" + rows.map(r => r.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "glome_users.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Map API data to UI format
  const formattedUsers = useMemo(() => {
    return userList.map((user) => {
      // Application Status Mapping
      let appStatusLabel = "Pending";
      if (user.applicationStatus === "APPLICATION_ACCEPTED") appStatusLabel = "Approved";
      else if (user.applicationStatus === "APPLICATION_REJECTED") appStatusLabel = "Rejected";

      // User Status Mapping
      let userStatusLabel = "Active User";
      if (user.userStatus === "SUSPENDED") userStatusLabel = "Suspended";
      else if (user.userStatus === "BANNED") userStatusLabel = "Banned";

      return {
        id: user.id,
        name: user.Profile?.fullName || "N/A",
        phoneNumber: user.mobileNumber || "N/A",
        gender: user.Profile?.gender || "N/A",
        applicationStatus: user.applicationStatus,
        appStatusLabel: appStatusLabel,
        userStatus: user.userStatus,
        userStatusLabel: userStatusLabel,
        createdAtFormatted: user.createdAt ? new Date(user.createdAt).toLocaleDateString("en-US", {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        }) : "N/A",
        avatar: user.UserPhotos?.[0]?.photoUrl || null,
      };
    });
  }, [userList]);

  // Client-side filtering
  const filteredUsers = useMemo(() => {
    return formattedUsers.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phoneNumber.includes(searchTerm);

      const matchesGender =
        filters.gender === "" || user.gender.toLowerCase() === filters.gender.toLowerCase();

      const matchesAppStatus =
        filters.applicationStatus === "" ||
        user.applicationStatus === filters.applicationStatus;

      const matchesActiveStatus =
        filters.activeStatus === "" ||
        user.userStatus.toLowerCase() === filters.activeStatus.toLowerCase();

      return (
        matchesSearch &&
        matchesGender &&
        matchesAppStatus &&
        matchesActiveStatus
      );
    });
  }, [formattedUsers, searchTerm, filters]);

  const StatusBadge = ({ label, type = "application" }) => {
    const getStatusStyles = () => {
      if (type === "application") {
        if (label === "Approved") return "bg-green-500/10 text-green-500 border-green-500/20";
        if (label === "Rejected") return "bg-red-500/10 text-red-500 border-red-500/20";
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      } else {
        if (label === "Active User") return "bg-emerald-500/10 text-emerald-500 border-emerald-500/20";
        if (label === "Suspended") return "bg-orange-500/10 text-orange-500 border-orange-500/20";
        if (label === "Banned") return "bg-red-600/10 text-red-600 border-red-600/20";
        return "bg-gray-500/10 text-gray-500 border-gray-500/20";
      }
    };

    return (
      <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${getStatusStyles()}`}>
        {label}
      </span>
    );
  };

  const InitialsAvatar = ({ name }) => {
    const initials = name?.charAt(0).toUpperCase() || "?";
    return (
      <div className="w-10 h-10 rounded-full bg-[#c5a030]/10 flex items-center justify-center text-[#c5a030] font-bold border border-[#c5a030]/20">
        {initials}
      </div>
    );
  };

  return (
    <div className="flex-1 min-h-screen text-gray-200">
      <div className="p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#c5a030] tracking-tight">User Management</h1>

          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#c5a030]/10 border border-[#c5a030]/20 text-[#c5a030] rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#c5a030] hover:text-black transition-all duration-300 shadow-lg shadow-[#c5a030]/5"
            >
              <Download size={16} /> Export
            </button>
          </div>
        </div>

        {/* Filters & Search Bar */}
        <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 p-6 mb-8 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c5a030]/40 group-focus-within:text-[#c5a030] transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search by name or phone number..."
                className="w-full bg-[#121212] border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-[#c5a030]/50 transition-all placeholder:text-gray-600"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/5">
              <select
                className="bg-[#121212] border border-white/5 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-[#c5a030]/50"
                value={filters.gender}
                onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
              >
                <option value="">All Genders</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              <select
                className="bg-[#121212] border border-white/5 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-[#c5a030]/50"
                value={filters.applicationStatus}
                onChange={(e) => setFilters({ ...filters, applicationStatus: e.target.value })}
              >
                <option value="">Application Status</option>
                <option value="SUBMITTED">Submitted</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
              </select>
              <select
                className="bg-[#121212] border border-white/5 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-[#c5a030]/50"
                value={filters.activeStatus}
                onChange={(e) => setFilters({ ...filters, activeStatus: e.target.value })}
              >
                <option value="">User Status</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="banned">Banned</option>
              </select>
            </div>
          )}
        </div>

        {/* User Table */}
        <div className="bg-[#0a0a0a] rounded-3xl border border-[#c5a030]/10 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#121212]/50 border-b border-white/5">
                  <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">User Name</th>
                  <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">Gender</th>
                  <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">Application Status</th>
                  <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">User Status</th>
                  <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em]">Created At</th>
                  <th className="px-6 py-5 text-[10px] font-bold text-[#c5a030] uppercase tracking-[0.2em] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-20 text-center">
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-10 h-10 border-4 border-[#c5a030]/20 border-t-[#c5a030] rounded-full animate-spin"></div>
                        <span className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Accessing Directory...</span>
                      </div>
                    </td>
                  </tr>
                ) : filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-20 text-center">
                      <div className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">No matching members found</div>
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user, index) => {
                    const isTopRow = index < 5;
                    const dropdownClasses = isTopRow
                      ? "absolute right-0 top-full mt-2 w-48 bg-[#121212] border border-[#c5a030]/20 rounded-2xl shadow-2xl py-2 z-50 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200"
                      : "absolute right-0 bottom-full mb-3 w-48 bg-[#121212] border border-[#c5a030]/20 rounded-2xl shadow-2xl py-2 z-50 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2 duration-200";

                    return (
                      <tr
                        key={user.id}
                        className="hover:bg-white/[0.02] transition-colors group cursor-pointer"
                        onClick={() => navigate(`/user/${user.id}`)}
                      >
                        <td className="px-6 py-5 text-gray-200">
                          <div className="flex items-center gap-4">
                            <div className="relative">
                              {user.avatar ? (
                                <img src={getImageUrl(user.avatar)} className="w-12 h-12 rounded-2xl object-cover border border-white/5 group-hover:border-[#c5a030]/30 transition-colors shadow-lg" alt="" />
                              ) : (
                                <InitialsAvatar name={user.name} />
                              )}
                            </div>
                            <div className="flex flex-col">
                              <div className="font-bold text-white text-sm group-hover:text-[#c5a030] transition-colors">{user.name}</div>
                              <div className="text-[10px] text-gray-500 font-mono tracking-wider mt-0.5">{user.phoneNumber}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="text-sm text-gray-300 font-medium">{user.gender || "N/A"}</div>
                        </td>
                        <td className="px-6 py-5">
                          <StatusBadge label={user.appStatusLabel} type="application" />
                        </td>
                        <td className="px-6 py-5">
                          <StatusBadge label={user.userStatusLabel} type="user" />
                        </td>
                        <td className="px-6 py-5">
                          <div className="text-gray-500 text-xs font-medium">{user.createdAtFormatted}</div>
                        </td>
                        <td className="px-6 py-5 text-right" onClick={(e) => e.stopPropagation()}>
                          <div className="relative inline-block text-left">
                            <button
                              onClick={() =>
                                setActiveMenuId(
                                  activeMenuId === user.id ? null : user.id,
                                )
                              }
                              className={`p-2.5 rounded-xl transition-all duration-300 ${activeMenuId === user.id ? "bg-[#c5a030] text-black" : "bg-white/5 text-gray-400 hover:text-[#c5a030] hover:bg-white/10"}`}
                            >
                              <MoreVertical size={18} />
                            </button>

                            {activeMenuId === user.id && (
                              <div className={dropdownClasses}>
                                {user.applicationStatus !== "APPLICATION_ACCEPTED" && user.applicationStatus !== "APPLICATION_REJECTED" && (
                                  <>
                                    <button
                                      onClick={() => handleStatusUpdate(user.id, "APPLICATION_ACCEPTED")}
                                      className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-400 hover:bg-green-500/10 hover:text-green-500 flex items-center gap-3 transition-colors"
                                    >
                                      <CheckCircle size={14} /> Approve
                                    </button>
                                    <button
                                      onClick={() => handleStatusUpdate(user.id, "APPLICATION_REJECTED")}
                                      className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-400 hover:bg-red-500/10 hover:text-red-500 flex items-center gap-3 transition-colors"
                                    >
                                      <XCircle size={14} /> Reject
                                    </button>
                                    <div className="border-t border-white/5 my-1"></div>
                                  </>
                                )}
                                <button
                                  onClick={() => navigate(`/user/${user.id}`)}
                                  className="w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-wider text-gray-400 hover:bg-[#c5a030]/10 hover:text-[#c5a030] flex items-center gap-3 transition-colors"
                                >
                                  <Eye size={14} /> View Details
                                </button>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {!loading && filteredUsers.length > 0 && (
            <div className="px-8 py-6 bg-[#121212]/30 border-t border-white/5 flex items-center justify-between">
              <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                Showing <span className="text-white">10</span> of <span className="text-white">{pagination.totalItems}</span> Members
              </div>
              <div className="flex gap-2">
                <button
                  disabled={pagination.page === 1}
                  onClick={() => handlePageChange(pagination.page - 1)}
                  className="p-2.5 bg-[#121212] border border-white/5 rounded-xl text-[#c5a030] hover:bg-[#c5a030] hover:text-black transition-all disabled:opacity-20 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex items-center px-4 bg-[#c5a030]/10 border border-[#c5a030]/20 rounded-xl text-[#c5a030] text-sm font-bold">
                  {pagination.page}
                </div>
                <button
                  disabled={pagination.page === pagination.totalPages}
                  onClick={() => handlePageChange(pagination.page + 1)}
                  className="p-2.5 bg-[#121212] border border-white/5 rounded-xl text-[#c5a030] hover:bg-[#c5a030] hover:text-black transition-all disabled:opacity-20 disabled:cursor-not-allowed"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
