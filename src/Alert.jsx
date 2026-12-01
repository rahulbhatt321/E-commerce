
import React, { useEffect } from "react";
import { FiAlertTriangle } from "react-icons/fi";
import { TiTickOutline } from "react-icons/ti";
import { withAlert } from "./withProvider";

const themeMap = {
  success: {
    Icon: TiTickOutline,
    color: "bg-green-600",
  },
  error: {
    Icon: FiAlertTriangle,
    color: "bg-red-600",
  },
};

function Alert({ alert, removeAlert }) {

  // Automatically remove alert after 5 seconds
  useEffect(() => {
    if (!alert) return;

    const timeout = setTimeout(() => {
      removeAlert();
    }, 5000);

    return () => {
      clearTimeout(timeout);
    };
  }, [alert, removeAlert]);

  if (!alert) {
    return null;
  }

  const { message, type } = alert;

  // Handle unknown alert types
  const { Icon, color } = themeMap[type] || themeMap.error;

  return (
    <div
      className={`p-4 mb-4 text-white rounded-lg w-full max-w-6xl mx-auto ${color}`}
      role="alert"
    >
      <div className="flex items-center gap-2">
        <Icon size={20} />

        <strong className="capitalize">
          {type || "error"}
        </strong>
      </div>

      <div className="mt-2 mb-4 text-md">
        {message}
      </div>

      <button
        type="button"
        className="text-white bg-transparent border border-white hover:bg-black font-medium rounded-lg text-xs px-3 py-1.5"
        onClick={removeAlert}
      >
        Dismiss
      </button>
    </div>
  );
}

export default withAlert(Alert);
