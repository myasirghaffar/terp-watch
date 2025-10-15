"use client";
import { FaTimes } from "react-icons/fa";

const PaymentStatusPopup = ({
  isOpen,
  onClose,
  icon,
  title,
  message,
  buttonText = "Continue",
  buttonColor,
  onButtonClick,
}) => {
  if (!isOpen) return null;

  const handleOutsideClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50"
      onClick={handleOutsideClick} // Detect click outside
    >
      <div
        className="bg-white rounded-lg shadow-xl w-full max-w-md relative"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          <FaTimes />
        </button>

        <div className="p-6 flex flex-col items-center">
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
              buttonColor === "green" ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {icon}
          </div>

          <h2
            className={`text-xl font-bold mb-2 ${
              buttonColor === "green" ? "text-green-500" : "text-red-500"
            }`}
          >
            {title}
          </h2>

          <p className="text-center text-gray-600 mb-6">{message}</p>
        </div>

        <button
          onClick={onButtonClick || onClose}
          className={`w-full py-3 text-white font-medium ${
            buttonColor === "green"
              ? "bg-green-500 hover:bg-green-600"
              : "bg-red-500 hover:bg-red-600"
          } rounded-b-lg transition duration-200`}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default PaymentStatusPopup;
