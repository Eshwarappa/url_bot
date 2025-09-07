import { useState } from "react";
import SuccessScreen from "./SuccessScreen";

const UrlSelection = ({ urls }: { urls: string[] }) => {
  const [selectedUrls, setSelectedUrls] = useState<string[]>([]);
  const [trained, setTrained] = useState(false);

  const toggleUrl = (url: string) => {
    setSelectedUrls((prev) =>
      prev.includes(url) ? prev.filter((u) => u !== url) : [...prev, url]
    );
  };

  const handleTrain = () => {
    // Simulate training delay
    setTimeout(() => {
      setTrained(true);
    }, 1000);
  };

  if (trained) {
    return <SuccessScreen />; // ✅ Show success page
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6">
          Create your new Product Assistant
        </h2>

        <p className="mb-4 text-gray-600 dark:text-gray-300">
          Select the links and hit <strong>“Train”</strong>.
        </p>

        <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
          {urls.map((link, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <input
                type="checkbox"
                id={`url-${idx}`}
                checked={selectedUrls.includes(link)}
                onChange={() => toggleUrl(link)}
                className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
              />
              <label
                htmlFor={`url-${idx}`}
                className="text-gray-700 dark:text-gray-200 text-sm"
              >
                {link}
              </label>
            </div>
          ))}
        </div>

        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
          {selectedUrls.length > 0
            ? `${selectedUrls.length} URL(s) selected`
            : "No URLs selected"}
        </p>

        <button
          onClick={handleTrain}
          disabled={selectedUrls.length === 0}
          className={`mt-6 w-full py-3 rounded-lg font-semibold transition-all ${
            selectedUrls.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 text-white"
          }`}
        >
          Train
        </button>
      </div>
    </div>
  );
};

export default UrlSelection;
