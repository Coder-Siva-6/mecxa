import { useState } from "react";
import { MdClose, MdInfoOutline } from "react-icons/md";

export default function MaintenanceNotice() {
  const [showModal, setShowModal] = useState(true);
  const [showInfo, setShowInfo] = useState(false);

  const handleClose = () => {
    setShowModal(false);
    setShowInfo(true);
  };

  return (
    <>
      {/* Full Maintenance Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[9999] bg-black/70 flex items-center justify-center">
          <div className="relative bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl">
            
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 text-gray-400 hover:text-black"
            >
              <MdClose size={24} />
            </button>

            <h2 className="text-2xl font-bold mb-3">
              Website Under Maintenance
            </h2>

            <p className="text-gray-600 mb-4">
              We’re currently improving our website to serve you better.
              Some features may be unavailable.
            </p>

            <p className="text-sm text-gray-500">
              Contact us:
              <br />
              <a
                href="mailto:mecxa.tech@gmail.com"
                className="text-blue-600 font-medium hover:underline"
              >
                mecxa.tech@gmail.com
              </a>
            </p>
          </div>
        </div>
      )}

      {/* Info Popup (After Close) */}
      {showInfo && (
        <div className="fixed bottom-5 right-5 z-50">
          <div className="flex items-center gap-3 bg-blue-600 text-white px-4 py-3 rounded-xl shadow-lg">
            <MdInfoOutline size={22} />
            <p className="text-sm">
              Maintenance ongoing. Some features may not work.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
