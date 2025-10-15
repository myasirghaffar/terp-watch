 
import React from 'react';
import { AlertTriangle } from 'lucide-react';

 

const DeleteConfirmation = ({ title, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 animate-fade-in">
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-red-100 p-3 rounded-full">
            <AlertTriangle size={24} className="text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-800">Delete Confirmation</h3>
        </div>
        
        <p className="text-gray-600 mb-6">
          Are you sure you want to delete "<span className="font-medium">{title}</span>"? This action cannot be undone.
        </p>
        
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;
