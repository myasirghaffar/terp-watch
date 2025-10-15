import classNames from "classnames";
import { Bell, ChevronDown, LogOut, Menu, ShoppingCart, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaHeart } from "react-icons/fa6";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Logo from "../../assets/images/logo/terpwatch.svg";
import CartPopup from "./CartPopup";
import FavoritePopup from "./FavoritePopup";

import { logout } from "../../store/userAuthSlice";

const Navbar = ({ bgTransparent = false }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFavoriteOpen, setIsFavoriteOpen] = useState(false);

  const user = useSelector((state) => state.userAuth);
  
  const cartItems = useSelector((state) => state.cart.cartItems) || [];
  const cartCount = useSelector((state) => state.cart.cartCount);
  const favoriteCount = useSelector((state) => state.favorite.favoriteItems.length);

  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRefs = useRef({});
  const mobileMenuRef = useRef();
  const dispatch = useDispatch()

  const dropdownMenus = {
    terpenes: ["Limonene", "Ocimene", "Pinene", "Myrcene", "Humulene", "Linalool", "Carophyllene", "Terpinolene"],
    informationOfMarijuana: ["History of Marijuana", "CBD vs THC", "Anatomy of Cannabis"],
    cannabinoids: ["THC", "THC-A", "Cannabidiol", "Cannabinol", "Cannabigerol"],
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        !Object.values(dropdownRefs.current).some((ref) => ref && ref.contains(event.target)) &&
        !(mobileMenuRef.current && mobileMenuRef.current.contains(event.target))
      ) {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);



  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className={bgTransparent ? "absolute top-0 left-0 right-0 z-10 bg-white" : "bg-white shadow-sm"}>
      <div className="max-w-[95%] mx-auto px-4 py-2 bg-white">
        <div className="flex items-center justify-between gap-7">
          <div className="flex items-center">
            <button className="xl:hidden" onClick={toggleMobileMenu}>
              {mobileMenuOpen ? <X className="w-6 h-6 text-black" /> : <Menu className="w-6 h-6 text-black" />}
            </button>
            <img src={Logo} alt="Logo" onClick={() => navigate("/")} className="hover:cursor-pointer" />
            <span className="text-primary font-nunito text-[18px] font-[900] hover:cursor-pointer" onClick={() => navigate("/")}>
              TERPWATCH
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-4">
          <Link to="/dispensaries" className="text-primary font-normal capitalize">Dispensaries</Link>
            {Object.keys(dropdownMenus).map((menu) => (
              <div key={menu} className="relative" ref={(el) => (dropdownRefs.current[menu] = el)}>
                <button
                  onClick={() => toggleDropdown(menu)}
                  className="flex items-center text-primary font-normal capitalize"
                >
                  <span>{menu.replace(/([A-Z])/g, " $1").trim()}</span>
                  <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-200 ${activeDropdown === menu ? "rotate-180" : ""}`} />
                </button>
                {activeDropdown === menu && (
                  <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-50">
                    {dropdownMenus[menu].map((item) => (
                      <Link
                        key={item}
                        to={`/${item.toLowerCase().replace(/ /g, "-")}`}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-4 py-2 text-primary hover:bg-primary/5 hover:text-primary-light capitalize"
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link to="/contact-us" className="text-primary font-normal capitalize">Contact Us</Link>
            <Link to="/blog" className="text-primary font-normal capitalize">Blog</Link>
          </div>

          {/* Cart and Favorites */}
          <div className="flex items-center space-x-4">
         {user.user?.user?.role=== 'user' &&  <div
            className="relative bg-secondary rounded-full h-10 w-10 flex justify-center items-center cursor-pointer"
            onClick={() => setIsFavoriteOpen(true)}
          >
            <FaHeart className="w-4 text-primary" />
            {favoriteCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {favoriteCount}
              </span>
            )}
          </div>}

            <div className="relative bg-secondary rounded-full h-10 w-10 flex justify-center items-center cursor-pointer" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart className="w-4 text-primary" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount || 0}
              </span>
            </div>

            {user.user?.user?.role ?  <div
            className="relative  rounded-full flex justify-center items-center cursor-pointer"
            onClick={() => {
              dispatch(logout());
            }}
          >
            <LogOut className="w-4 text-primary" />
          </div> : <button onClick={()=>navigate('/user/login')}>Login</button>}
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="xl:hidden absolute top-full left-0 w-full bg-white shadow-lg z-50" ref={mobileMenuRef}>
            <ul className="flex flex-col space-y-2 p-4">
              {Object.keys(dropdownMenus).map((menu) => (
                <li key={menu} className="relative">
                  <button
                    className="flex items-center justify-between w-full text-primary font-normal capitalize py-2 px-4"
                    onClick={() => toggleDropdown(menu)}
                  >
                    {menu.replace(/([A-Z])/g, " $1").trim()}
                    <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-200 ${activeDropdown === menu ? "rotate-180" : ""}`} />
                  </button>
                  {activeDropdown === menu && (
                    <ul className="pl-4">
                      {dropdownMenus[menu].map((item) => (
                        <li key={item}>
                          <Link
                            to={`/${item.toLowerCase().replace(/ /g, "-")}`}
                            className="block py-2 px-4 text-primary hover:bg-gray-100 capitalize"
                            onClick={() => {
                              setActiveDropdown(null);
                              setMobileMenuOpen(false);
                            }}
                          >
                            {item}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <Link to="/dispensaries" className="block py-2 px-4 text-primary font-normal capitalize" onClick={() => setMobileMenuOpen(false)}>
                  Dispensaries
                </Link>
              </li>
              <li>
                <Link to="/contact-us" className="block py-2 px-4 text-primary font-normal capitalize" onClick={() => setMobileMenuOpen(false)}>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="block py-2 px-4 text-primary font-normal capitalize" onClick={() => setMobileMenuOpen(false)}>
                  Blog
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
      <CartPopup isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <FavoritePopup isOpen={isFavoriteOpen} onClose={() => setIsFavoriteOpen(false)} />
    </nav>
  );
};

export default Navbar;
