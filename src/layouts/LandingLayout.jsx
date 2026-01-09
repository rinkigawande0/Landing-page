import React from "react";
import { Outlet } from "react-router-dom";
import Navigation from "../components/Landing/Home/Navigation";
import FooterSection from "../components/Landing/Home/FooterSection";
import ChatBot from "../utility/GeminiSupport/chatbot";
const LandingLayout = () => {
  return (
    <>
      <Navigation />
      <Outlet />
      <ChatBot />
      <FooterSection />
    </>
  );
};

export default LandingLayout;