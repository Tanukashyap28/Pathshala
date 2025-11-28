import "./App.css";
import {Route, Routes, useNavigate } from "react-router-dom";
import Home from "./pages/Home"
import Navbar from "./components/common/Navbar"
import OpenRoute from "./components/core/Auth/OpenRoute"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import ForgotPassword from "./pages/ForgotPassword";
import UpdatePassword from "./pages/UpdatePassword";

import NotFound from "./pages/ErrorTemp";
import { useDispatch, useSelector } from "react-redux";

// DEBUG: log imported values to find the invalid one
console.log("Home:", typeof Home, Home);
console.log("Navbar:", typeof Navbar, Navbar);
console.log("OpenRoute:", typeof OpenRoute, OpenRoute);
console.log("Login:", typeof Login, Login);
console.log("Signup:", typeof Signup, Signup);
console.log("ForgotPassword:", typeof ForgotPassword, ForgotPassword);
console.log("UpdatePassword:", typeof UpdatePassword, UpdatePassword);
console.log("NotFound:", typeof NotFound, NotFound);

function App() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { user } = useSelector((state) => state.profile)


  return (
   <div className="w-screen min-h-screen bg-richblack-900 flex flex-col font-inter">
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
      {/* <Route path="catalog/:catalogName" element={<Catalog/>} />
      <Route path="courses/:courseId" element={<CourseDetails/>} /> */}
      
      <Route path="signup" element={<Signup />} />

    <Route path="login" element={<Login />} />

    <Route
          path="forgot-password"
          element={
            <OpenRoute>
              <ForgotPassword />
            </OpenRoute>
          }
        />  

      {/* <Route
          path="verify-email"
          element={
            <OpenRoute>
              <VerifyEmail />
            </OpenRoute>
          }
        />  

    <Route
          path="update-password/:id"
          element={
            <OpenRoute>
              <UpdatePassword />
            </OpenRoute>
          }
        />   */}

    {/* <Route
          path="/about"
          element={
            
              <About />
            
          }
        /> */}
    {/* <Route path="/contact" element={<Contact />} /> */}

    {/* <Route 
      element={
        <PrivateRoute>
          <Dashboard />
        </PrivateRoute>
      }
    > */}
      {/* <Route path="dashboard/my-profile" element={<MyProfile />} />
      
      <Route path="dashboard/Settings" element={<Settings />} /> */}
      

      {/* {
        user?.accountType === ACCOUNT_TYPE.STUDENT && (
          <>
          <Route path="dashboard/cart" element={<Cart />} />
          <Route path="dashboard/enrolled-courses" element={<EnrolledCourses />} />
          </>
        )
      } */}

      {/* {
        user?.accountType === ACCOUNT_TYPE.INSTRUCTOR && (
          <>
          <Route path="dashboard/instructor" element={<Instructor />} />
          <Route path="dashboard/add-course" element={<AddCourse />} />
          <Route path="dashboard/my-courses" element={<MyCourses />} />
          <Route path="dashboard/edit-course/:courseId" element={<EditCourse />} />
          
          </>
        )
      }
   </Route> */}

{/*     
      <Route element={
        <PrivateRoute>
          <ViewCourse />
        </PrivateRoute>
      }>

      {
        user?.accountType === ACCOUNT_TYPE.STUDENT && (
          <>
          <Route 
            path="view-course/:courseId/section/:sectionId/sub-section/:subSectionId"
            element={<VideoDetails />}
          />
          </>
        )
      }

      </Route> */}



    <Route path="*" element={<NotFound />} />


    </Routes>

   </div>
  );
}

export default App;
