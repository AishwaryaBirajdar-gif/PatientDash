// src/components/Messages.jsx
import React from "react";

const Messages = () => {
  return (
    <div className="bg-white shadow rounded p-6">
      <h2 className="text-xl font-semibold mb-4">Messages</h2>
      <div className="flex flex-col gap-4">
        <div className="bg-gray-100 p-4 rounded-md border border-gray-200">
          <p className="text-sm font-medium">Message from Driver A</p>
          <p className="text-xs text-gray-500">Subject: Issue with delivery #PKG9876</p>
          <p className="mt-2 text-sm">
            "Customer is not at the location. Please advise."
          </p>
        </div>
        <div className="bg-gray-100 p-4 rounded-md border border-gray-200">
          <p className="text-sm font-medium">Message from Client B</p>
          <p className="text-xs text-gray-500">Subject: Delivery confirmation for #PKG5432</p>
          <p className="mt-2 text-sm">
            "Thank you for the quick delivery! Package received."
          </p>
        </div>
      </div>
    </div>
  );
};

export default Messages;