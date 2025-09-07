import { useState } from "react";
import { MessageCircle, Upload } from "lucide-react";

const WidgetForm = () => {
  const [primaryColor, setPrimaryColor] = useState("#8b5cf6"); // default purple
  const [popupMessage, setPopupMessage] = useState("Welcome! How can we help you today?");
  const [showPopup, setShowPopup] = useState(true);
  const [position, setPosition] = useState("right");

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Left side settings */}
      <div className="w-1/2 p-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6">
          Web Widget
        </h2>

        {/* Widget Button Section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
            Widget Button
          </h3>

          {/* Upload Icon */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              Web Button Icon
            </label>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-3 py-2 bg-indigo-100 text-indigo-600 dark:bg-indigo-800 dark:text-indigo-200 rounded-lg text-sm hover:bg-indigo-200 transition">
                <Upload size={16} />
                Choose File
              </button>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                No file chosen
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-1">Upload PNG or SVG</p>
          </div>

          {/* Primary Color Picker */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              Primary Color
            </label>
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="w-16 h-10 border rounded cursor-pointer"
            />
          </div>

          {/* Popup Message Toggle */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                Popup Message
              </span>
              <label className="inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={showPopup}
                  onChange={(e) => setShowPopup(e.target.checked)}
                />
                <div className="relative w-11 h-6 bg-gray-300 peer-checked:bg-indigo-600 rounded-full transition"></div>
              </label>
            </div>
            {showPopup && (
              <textarea
                value={popupMessage}
                onChange={(e) => setPopupMessage(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg dark:bg-gray-700 dark:text-gray-100"
                rows={2}
              />
            )}
          </div>

          {/* Widget Position */}
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              Widget Position
            </label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="position"
                  value="right"
                  checked={position === "right"}
                  onChange={(e) => setPosition(e.target.value)}
                />
                Right bottom
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="position"
                  value="left"
                  checked={position === "left"}
                  onChange={(e) => setPosition(e.target.value)}
                />
                Left bottom
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Right side live preview */}
      <div className="w-1/2 p-8 flex items-center justify-center relative">
        <div className="w-full h-[500px] bg-white dark:bg-gray-800 rounded-xl shadow-inner flex items-center justify-center">
          {/* Popup message preview */}
          {showPopup && (
            <div
              className={`absolute bottom-20 ${
                position === "right" ? "right-8" : "left-8"
              } bg-white dark:bg-gray-700 shadow-lg rounded-lg p-4 max-w-xs`}
              style={{ borderTop: `4px solid ${primaryColor}` }}
            >
              <div className="flex items-center gap-2">
                <MessageCircle size={20} style={{ color: primaryColor }} />
                <span className="text-sm text-gray-800 dark:text-gray-100 font-medium">
                  Default Avatar
                </span>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm">
                {popupMessage}
              </p>
            </div>
          )}

          {/* Floating widget button */}
          <button
            className={`absolute bottom-6 ${
              position === "right" ? "right-6" : "left-6"
            } w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110`}
            style={{ backgroundColor: primaryColor }}
          >
            <MessageCircle size={28} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WidgetForm;
