import { Spinner } from "flowbite-react"
import { Suspense } from "react"
import { RouterProvider, createBrowserRouter } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import AdminLayout from "../layouts/AdminLayout"
import AppLayout from "../layouts/AppLayout"
import AdminBlogDetail from "../pages/admin/adminBlogs/AdminBlogDetail"
import AdminBlogs from "../pages/admin/adminBlogs/AdminBlogs"
import CreateAdminBlog from "../pages/admin/adminBlogs/CreateAdminBlog"
import EditBlog from "../pages/admin/adminBlogs/EditBlog"
import AdminProductDetail from "../pages/admin/adminShop/AdminProductDetail"
import AdminShop from "../pages/admin/adminShop/AdminShop"
import CreateProduct from "../pages/admin/adminShop/CreateProduct"
import EditProduct from "../pages/admin/adminShop/EditProduct"
import AdminUsers from "../pages/admin/adminUsers/AdminUsers"
import AddUserPage from "../pages/admin/adminUsers/AddUserPage"
import EditUserPage from "../pages/admin/adminUsers/EditUserPage"
import Dashboard from "../pages/admin/dashboard/Dashboard"

import AdminSurterra from "../pages/admin/DispensaryList/Surterra"
import DispensaryListManager from "../pages/admin/DispensaryListManager/DispensaryListManager"
import TerpenesListManager from "../pages/admin/TerpenesListManager/TerpenesListManager"
import AdminLogin from "../pages/admin/login/AdminLogin"
import AdminSignup from "../pages/admin/login/AdminSignup"
import UserLogin from "../pages/admin/login/UserLogin"
import UserSignup from "../pages/admin/login/UserSignup"
import Settings from "../pages/admin/settings/Settings"
import Anatomy from "../pages/Anatomy of Cannabis/Anatomy"
import Blog from "../pages/Blog/Blog"
import BlogDetail from "../pages/BlogDetail/BlogDetail"
import Difference from "../pages/CBD vs THC/Difference"
import Contact from "../pages/Contact/Contact"
import Cannabidiol from "../pages/formulas/Cannabidiol/Cannabidiol"
import Cannabigerol from "../pages/formulas/Cannabigerol/Cannabigerol"
import Cannabinol from "../pages/formulas/Cannabinol/Cannabinol"
import Carophyllene from "../pages/formulas/Carophyllene"
import Humulene from "../pages/formulas/Humulene"
import Pinene from "../pages/formulas/Pinene"
import Limonene from "../pages/formulas/Limonene"
import Linalool from "../pages/formulas/Linalool"
import Myrcene from "../pages/formulas/Myrcene"
import Ocimene from "../pages/formulas/Ocimene"
import Terpinolene from "../pages/formulas/Terpinolene"
import Tetrahydrocannabinoid from "../pages/formulas/Tetrahydrocannabinoid/Tetrahydrocannabinoid"
import Tetrahydrocannabinolic from "../pages/formulas/Tetrahydrocannabinolic/Tetrahydrocannabinolic"
import History from "../pages/HistoryOfCannabis/History"
import MainPage from "../pages/MainPage"
import Checkout from "../pages/Shop/Checkout"
import PaymentSuccess from "../pages/Shop/PaymentSuccess"
import Shop from "../pages/Shop/Shop"
import SingleProduct from "../pages/Shop/SingleProduct"
import Surterra from "../pages/Surterra"
import DispensaryList from "../pages/DispensaryList"
import ScrollToTop from "../utils/ScrollToTop"
import AdminProtectedRoute from "./AdminProtectedRoute" 
import ProtectedRoutes from "./ProtectedRoutes"
import ForgotPassword from "../pages/admin/login/ForgotPassword"
import ResetPassword from "../pages/admin/login/ResetPassword"
import AdminHomeContent from "../pages/admin/adminHomeContent/AdminHomeContent"
import NotFound from "../pages/NotFound"

const NavigationRoutes = () => {
  const router = createBrowserRouter([
    {
      path: "/admin/login",
      element: <AdminLogin />,
      errorElement: <NotFound />,
    },
    {
      path: "/forgot-password",
      element: <ForgotPassword />,
      errorElement: <NotFound />,
    },
    {
      path: "/reset-password/:token",
      element: <ResetPassword />,
      errorElement: <NotFound />,
    },
    {
      path: "/user/login",
      element: <UserLogin />,
      errorElement: <NotFound />,
    },
    {
      path: "/user/signup",
      element: <UserSignup />,
      errorElement: <NotFound />,
    },

    {
      element: <AdminProtectedRoute />,
      errorElement: <NotFound />,
      children: [
        {
          element: <AdminLayout />,
          errorElement: <NotFound />,
          children: [
            {
              path: "/dashboard",
              element: <Dashboard />,
            },
            // {
            //   path: "/admin/signup",
            //   element: <AdminSignup />,
            // },
            {
              path: "/adminusers",
              element: <AdminUsers />,
            },
            {
              path: "/adminusers/add",
              element: <AddUserPage />,
            },
            {
              path: "/adminusers/edit/:id",
              element: <EditUserPage />,
            },
            {
              path: "/settings",
              element: <Settings />,
            },
            {
              path: "/dispensary-list-manager",
              element: <DispensaryListManager />,
            },
            {
              path: "/terpenes-list-manager",
              element: <TerpenesListManager />,
            },

            {
              path: "/dispensary/:dispensaryType",
              element: <AdminSurterra />,
            },
            // {
            //   path: "/adminshop",
            //   element: <AdminShop />,
            // },
            // {
            //   path: "/shopcategories",
            //   element: <ShopCategories />,
            // },
            // {
            //   path: "/adminshop/create",
            //   element: <CreateProduct />,
            // },
            // {
            //   path: "/adminshop/edit/:id",
            //   element: <EditProduct />,
            // },
            // {
            //   path: "/adminshop/view/:id",
            //   element: <AdminProductDetail />,
            // },
            {
              path: "/dashboard/blogs",
              element: <AdminBlogs />,
            },
            {
              path: "/dashboard/create/blog",
              element: <CreateAdminBlog />,
            },
            {
              path: "/dashboard/blog/:id",
              element: <AdminBlogDetail />,
            },
            {
              path: "/dashboard/edit/blog/:id",
              element: <EditBlog />,
            },
            {
              path: "/dashboard/homepage-content",
              element: <AdminHomeContent />,
            },
          ],
        },
      ],
    },
    {
      path: "/",
      element: <MainPage />,
      errorElement: <NotFound />,
    },
    // {
    //   path: "/checkout",
    //   element:<ProtectedRoutes > <AppLayout><Checkout /></AppLayout> </ProtectedRoutes>,
    // },
    // {
    //   path: "/paymentsuccess",
    //   element: <ProtectedRoutes><PaymentSuccess /></ProtectedRoutes>,
    // },
    {
      children: [
        {
          element: <AppLayout />,
          errorElement: <NotFound />,
          children: [
            {
              path: "user-dispensary/:dispensaryId",
              element: <Surterra />,
            },
            {
              path: "dispensaries",
              element: <DispensaryList />,
            },
            {
              path: "/linalool",
              element: <Linalool />,
            },
            {
              path: "/myrcene",
              element: <Myrcene />,
            },
            {
              path: "/limonene",
              element: <Limonene />,
            },
            {
              path: "/carophyllene",
              element: <Carophyllene />,
            },
            {
              path: "/pinene",
              element: <Pinene />,
            },
            {
              path: "/ocimene",
              element: <Ocimene />,
            },
            {
              path: "/terpinolene",
              element: <Terpinolene />,
            },
            {
              path: "/humulene",
              element: <Humulene />,
            },
            {
              path: "/thc",
              element: <Tetrahydrocannabinoid />,
            },
            {
              path: "/thc-a",
              element: <Tetrahydrocannabinolic />,
            },
            {
              path: "/cannabidiol",
              element: <Cannabidiol />,
            },
            {
              path: "/cannabinol",
              element: <Cannabinol />,
            },
            {
              path: "/cannabigerol",
              element: <Cannabigerol />,
            },
            {
              path: "/history-of-marijuana",
              element: <History />,
            },
            {
              path: "/cbd-vs-thc",
              element: <Difference />,
            },
            {
              path: "/anatomy-of-cannabis",
              element: <Anatomy />,
            },
            {
              path: "/blog",
              element: <Blog />,
            },
            {
              path: "/blogdetail/:id",
              element: <BlogDetail />,
            },
            {
              path: "/contact-us",
              element: <Contact />,
            },

            // {
            //   path: "/shop",
            //   element: <Shop />,
            // },
            // {
            //   path: "/shop/:productId",
            //   element: <SingleProduct />,
            // },
            // {
            //   path: "/singleproduct",
            //   element: <SingleProduct />,
            // },
            { path: "*", element: <NotFound /> },
          ],
        },
      ],
    },
    { path: "*", element: <NotFound /> },
  ])

  return (
    <>
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <Spinner size="xl" color="info" />
          </div>
        }
      >
        <RouterProvider router={router}>
          <ScrollToTop />
        </RouterProvider>
      </Suspense>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
    </>
  )
}

export default NavigationRoutes

