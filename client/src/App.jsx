import Navbar from "./components/Navbar.jsx";
import LegalPage from "./components/LegalPage.jsx";
import HomePage from "./Pages/homePage.jsx";
import Footer from "./components/Footer.jsx";
import NotFound from "./Pages/NotFound.jsx";
import Services from "./Pages/Services.jsx";
import AboutUs from "./Pages/AboutUs.jsx";
import User from "./Pages/User.jsx";
import Register from "./Pages/Register.jsx";
import VerifyUser from "./Pages/VerifyUser.jsx";
import Login from "./Pages/Login.jsx";
import Demo from "./Pages/Demo.jsx";
import { Route, Routes, Link, BrowserRouter } from "react-router-dom";
export default function App() {
  return (
    <>
      {" "}
      <BrowserRouter>
        <Navbar />
        <div className="min-h-screen w-screen flex flex-col gap-8 items-center justify-center ">
          <Routes>
            <Route path="/" element={<HomePage />}></Route>
            <Route path="/home" element={<HomePage />}></Route>
            <Route path="/services" element={<Services />}></Route>
            <Route path="/about" element={<AboutUs />}></Route>
            <Route path="/user" element={<User />}></Route>
            <Route path="/register" element={<Register />}></Route>
            <Route path="/login" element={<Login />}></Route>
            <Route path="/verify-user" element={<VerifyUser />}></Route>
            <Route path="/demo" element={<Demo />}></Route>
            <Route
              path="/legal"
              element={<LegalPage email="code2deepak@gmail.com" />}
            ></Route>

            <Route path="*" element={<NotFound />}></Route>
          </Routes>
        </div>
        <Footer />{" "}
      </BrowserRouter>
    </>
  );
}
