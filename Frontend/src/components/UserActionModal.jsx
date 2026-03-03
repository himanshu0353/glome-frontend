import React, { useState } from "react";
import { X, AlertTriangle } from "lucide-react";

const UserActionModal = ({
  isOpen,
  onClose,
  onConfirm,
  actionType,
  userData,
}) => {
  const [reason, setReason] = useState("");

  if (!isOpen) return null;

  const isBan = actionType === "ban";
  const isActivate = actionType === "activate";

  let title = "Suspend User";
  let description = "This action will temporarily restrict access.";
  let confirmButtonColor =
    "bg-amber-500 hover:bg-amber-600 focus:ring-amber-500";
  let iconColor = "text-amber-600";
  let iconBg = "bg-amber-50";
  let confirmText = "Suspend";

  if (isBan) {
    title = "Ban User";
    description = "This action will permanently restrict access.";
    confirmButtonColor = "bg-red-600 hover:bg-red-700 focus:ring-red-500";
    iconColor = "text-red-600";
    iconBg = "bg-red-50";
    confirmText = "Ban";
  } else if (isActivate) {
    title = "Activate User";
    description = "This action will restore full access to the user.";
    confirmButtonColor = "bg-green-600 hover:bg-green-700 focus:ring-green-500";
    iconColor = "text-green-600";
    iconBg = "bg-green-50";
    confirmText = "Activate";
  }

  const handleConfirm = () => {
    onConfirm(reason);
    setReason("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal View */}
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md transform transition-all overflow-hidden scale-100 opacity-100">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`p-2.5 rounded-full ${iconBg} shrink-0`}>
              <AlertTriangle size={20} className={iconColor} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 leading-none mb-1">
                {title}
              </h3>
              <p className="text-xs text-gray-500">{description}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* User Info Card */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200/60">
            <img
              src={userData?.avatar}
              alt={userData?.name}
              className="w-10 h-10 rounded-full object-cover border border-white shadow-sm"
            />
            <div>
              <div className="text-sm font-semibold text-gray-900">
                {userData?.name}
              </div>
              <div className="text-xs text-gray-500 font-mono">
                {userData?.phoneNumber}
              </div>
            </div>
          </div>

          {/* Reason Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Reason for {actionType}{" "}
              <span className="text-gray-400 text-xs font-normal">
                (Optional)
              </span>
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={`Please provide a reason for ${actionType}ing this user...`}
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm min-h-25 resize-none outline-none transition-all placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gray-200 transition-all shadow-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className={`px-4 py-2 text-sm font-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all shadow-sm ${confirmButtonColor}`}
          >
            Confirm {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserActionModal;
