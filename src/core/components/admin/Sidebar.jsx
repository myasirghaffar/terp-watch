import { 
  Home, Leaf, LogOut, Newspaper, Settings, Users, ShoppingBag, 
  ListChecks, ChevronDown, ListFilterPlus, AppWindow, X
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import SpinnerMini from "../SpinnerMini";
import { fetchDispensaryList } from "../../../store/dispensarySlice";
import Logo from "../../../assets/images/logo/terpwatch.svg";
import { logout } from "../../../store/authSlice";
import { persistedStore } from "../../../store/store";

const Sidebar = ({ activePage, setActivePage, isSidebarOpen, onClose }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isListManagerDropdownOpen, setIsListManagerDropdownOpen] = useState(false);
  const { dispensaryList, loading } = useSelector((state) => state.dispensaryList);

  // Load activePage from localStorage on component mount
  useEffect(() => {
    const storedActivePage = localStorage.getItem("activePage");
    if (storedActivePage) {
      setActivePage(storedActivePage);
    }
  }, []);

  // Fetch dispensary list if not already loaded
  useEffect(() => {
    if (dispensaryList.length === 0) {
      dispatch(fetchDispensaryList());
    }
  }, [dispatch, dispensaryList.length]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setIsDropdownOpen(false);
      setIsListManagerDropdownOpen(false);
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const menuItems = [
    { id: "dashboard", path: "/dashboard", label: "Dashboard", icon: <Home size={20} /> },
    // { id: "adminshop", path: "/adminshop", label: "Shop", icon: <ShoppingBag size={20} /> },
    // { id: "shopcategories", path: "/shopcategories", label: "Shop Categories", icon: <ShoppingBag size={20} /> },
    { id: "blogs", path: "/dashboard/blogs", label: "Blogs", icon: <Newspaper size={20} /> },
    { id: "adminusers", path: "/adminusers", label: "Users", icon: <Users size={20} /> },
    { id: "List_Manager", label: "List Manager", icon: <ListFilterPlus size={20} />, isDropdown: true },
    { id: "Dispensary_List", label: "Dispensary List", icon: <ListChecks size={20} />, isDropdown: true },
    { id: "homepage_content", path: "/dashboard/homepage-content", label: "Home Page Content", icon: <AppWindow size={20} /> },
    // { id: "settings", path: "/settings", label: "Settings", icon: <Settings size={20} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("activePage"); // Clear selected menu on logout
    dispatch(logout());
    persistedStore.purge();
    navigate("/admin/login");
  };

  // Responsive sidebar classes
  // Always visible on md+, togglable on mobile
  const sidebarBase =
    "h-screen bg-primary text-white flex flex-col fixed top-0 z-30 transition-transform duration-300 md:translate-x-0 md:left-0 md:w-64";
  const sidebarMobile =
    isSidebarOpen
      ? "left-0 w-4/5 z-50 max-w-xs translate-x-0"
      : "-translate-x-full left-0 w-3/5 z-50 max-w-xs";
  const sidebarDesktop = "hidden md:flex";

  return (
    <>
      {/* Overlay for mobile only */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={onClose}
        />
      )}
      <div
        className={`
          ${sidebarBase}
          ${isSidebarOpen ? "block" : "hidden"} 
          md:flex
          ${!isSidebarOpen ? "md:translate-x-0" : ""}
          ${sidebarMobile}
        `}
        style={{ minWidth: "16rem" }}
      >
        {/* Close button for mobile only */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-[#EFC368]/20">
          <button
            onClick={onClose}
            className="rounded-full p-2 hover:bg-white/10 focus:outline-none"
            aria-label="Close sidebar"
          >
            <X size={28} />
          </button>
        </div>
        {/* Logo and title (always show on desktop, hide on mobile if sidebar closed) */}
        <div className="p-5 border-b border-[#EFC368]/20 hidden md:flex items-center">
          
          <img src={Logo} alt='Logo' className='size-14' />
          <div>
            <h1 className='text-l font-bold text-white'>TERPWATCH</h1>
            <p className='text-[0.6rem] text-secondary'>Content Management</p>
          </div>
        </div>
        <div className='flex-1 py-6 px-3 overflow-y-auto hide-scrollbar'>
          <ul className='space-y-2'>
            {loading ? (
              <SpinnerMini />
            ) : (
              menuItems.map((item) => (
                <li key={item.id}>
                  {item.isDropdown ? (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (item.id === "List_Manager") {
                            setIsListManagerDropdownOpen(!isListManagerDropdownOpen);
                            setIsDropdownOpen(false);
                          } else {
                            setIsDropdownOpen(!isDropdownOpen);
                            setIsListManagerDropdownOpen(false);
                          }
                        }}
                        className='w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-colors text-white hover:bg-white/10'
                      >
                        <span className='flex items-center gap-3'>
                          {item.icon}
                          {item.label}
                        </span>
                        <ChevronDown size={16} className={
                          (item.id === "List_Manager" && isListManagerDropdownOpen) || 
                          (item.id === "Dispensary_List" && isDropdownOpen) 
                            ? "rotate-180" 
                            : "rotate-0"
                        } />
                      </button>
                      {item.id === "List_Manager" && isListManagerDropdownOpen && (
                        <ul className='ml-6 mt-2 space-y-1'>
                          <li>
                            <button
                              onClick={() => {
                                setActivePage("Dispensary_List_Manager");
                                localStorage.setItem("activePage", "Dispensary_List_Manager");
                                navigate("/dispensary-list-manager");
                                if (onClose) onClose();
                              }}
                              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                                activePage === "Dispensary_List_Manager"
                                  ? "bg-secondary text-primary font-medium"
                                  : "text-white hover:bg-white/10"
                              }`}
                            >
                              Dispensary List Manager
                            </button>
                          </li>
                          <li>
                            <button
                              onClick={() => {
                                setActivePage("Terpenes_List_Manager");
                                localStorage.setItem("activePage", "Terpenes_List_Manager");
                                navigate("/terpenes-list-manager");
                                if (onClose) onClose();
                              }}
                              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                                activePage === "Terpenes_List_Manager"
                                  ? "bg-secondary text-primary font-medium"
                                  : "text-white hover:bg-white/10"
                              }`}
                            >
                              Terpenes List Manager
                            </button>
                          </li>
                        </ul>
                      )}
                                             {item.id === "Dispensary_List" && isDropdownOpen && (
                         <ul className='ml-6 mt-2 space-y-1'>
                           {dispensaryList.map((dispensary, index) => (
                            <li key={index}>
                              <button
                                onClick={() => {
                                  setActivePage(dispensary._id);
                                  localStorage.setItem("activePage", dispensary._id); // Save selection
                                  navigate(`/dispensary/${dispensary._id}`);
                                  if (onClose) onClose();
                                }}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                                  activePage === dispensary._id
                                    ? "bg-secondary text-primary font-medium"
                                    : "text-white hover:bg-white/10"
                                }`}
                              >
                                {dispensary?.name || ''}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <button
                      onClick={() => {
                        setActivePage(item.id);
                        localStorage.setItem("activePage", item.id); // Save selection
                        navigate(item.path);
                        if (onClose && window.innerWidth < 768) onClose();
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        activePage === item.id
                          ? "bg-secondary text-primary font-medium"
                          : "text-white hover:bg-white/10"
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  )}
                </li>
              ))
            )}
          </ul>
        </div>
        <div className='p-4 border-t border-[#EFC368]/20'>
          <button onClick={handleLogout} className='w-full flex items-center gap-3 px-4 py-3 rounded-lg text-white hover:bg-white/10 transition-colors'>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
