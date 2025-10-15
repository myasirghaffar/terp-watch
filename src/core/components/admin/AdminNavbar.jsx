import { Bell, Menu, X } from "lucide-react";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { profile } from "../../../assets/images/images";
import { IMAGE_BASE_URL } from "../../../axios/axios";

const AdminNavbar = ({ toggleSidebar, isSidebarOpen }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="bg-white shadow-sm border-b h-16 fixed top-0 right-0 left-0 z-10 ml-0 md:ml-64">
      <div className="flex items-center justify-between h-full px-4">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 md:hidden"
            aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className="flex items-center gap-4">
          {/* <button className="relative p-2 rounded-full hover:bg-gray-100">
            <Bell size={20} />
            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
          </button> */}

          <div className="flex items-center gap-3">
            <div className="hidden md:block text-right">
              <p className="text-sm font-medium">{user?.user?.username}</p>
              <p className="text-xs text-gray-500">{user?.user?.email}</p>
            </div>
            <img
              src={user?.user?.profilePicture ? `https://twb.workbrink.com${user?.user?.profilePicture}` :  profile}
              alt={user?.user?.username}
              className="h-10 w-10 rounded-full object-cover border-2 border-[#EFC368]"
              onError={(e) => {
                e.target.onerror = null
                e.target.src = profile
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminNavbar;
