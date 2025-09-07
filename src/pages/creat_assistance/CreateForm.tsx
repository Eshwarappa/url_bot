import { useState, useEffect } from "react";

const CreateForm = ({ onSubmit }: { onSubmit: (urls: string[]) => void }) => {
  const [formData, setFormData] = useState({ name: "", url: "" });
  const [loading, setLoading] = useState(false);
  const [isValid, setIsValid] = useState(false);

  // ✅ Check form validity
  useEffect(() => {
    const urlPattern = /^https?:\/\/.+/; // basic url validation
    if (formData.name.trim() && urlPattern.test(formData.url)) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  }, [formData]);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);

    setTimeout(() => {
      // 🔹 Dummy API response
      const responseUrls = [
        `${formData.url}/products/all-phones`,
        `${formData.url}/support/contact-us`,
        `${formData.url}/business/solutions`,
        `${formData.url}/about`,
        `${formData.url}/plans`,
      ];

      setLoading(false);
      onSubmit(responseUrls);
    }, 1200);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6">
          Create your new Product Assistant
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Assistant Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
              Assistant Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter assistant name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-900 dark:text-gray-100 dark:bg-gray-700"
            />
          </div>

          {/* Assistant URL */}
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
              Assistant URL
            </label>
            <input
              type="url"
              name="url"
              value={formData.url}
              onChange={handleChange}
              required
              placeholder="Enter your product URL"
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-gray-900 dark:text-gray-100 dark:bg-gray-700"
            />
          </div>

          <button
            type="submit"
            disabled={!isValid || loading}
            className={`w-full py-3 rounded-lg font-semibold transition-all flex justify-center items-center ${
              !isValid || loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
            }`}
          >
            {loading ? (
              <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
            ) : (
              "Create Assistant"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateForm;
