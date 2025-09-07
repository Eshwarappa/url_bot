const SuccessScreen = () => {
 return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-3xl bg-white dark:bg-gray-800 rounded-lg shadow p-10 text-center">
        {/* Header */}
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-8">
          Create your new Product Assistant
        </h1>

        {/* Success Message */}
        <div className="bg-gray-100 dark:bg-gray-700 p-8 rounded-md">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
            Congratulations!
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-base mb-2">
            Your <strong>Product Assistant</strong> is created and ready for
            testing and further customization.
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            Please go to the <strong>Product details</strong> tab to review the
            details. You can also go to{" "}
            <strong>Validate Assistant</strong> to start preliminary testing.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SuccessScreen;
