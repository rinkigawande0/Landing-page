
import { Youtube, Instagram, Linkedin } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const infoLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Careers", to: "/careers" },
  { label: "Contact Us", to: "/contact" },
];

const contactInfo = [{ text: "+91 8120390205" }, { text: "info@iqpaths.com" }];

const socialMediaLinks = [
  { icon: Youtube, href: "https://www.youtube.com/@iqpaths", label: "YouTube" },
  {
    icon: Instagram,
    href: "https://www.instagram.com/iqpaths",
    label: "Instagram",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/company/iqpaths",
    label: "LinkedIn",
  },
];

const FooterSection = () => {
  const navigate = useNavigate();

  const handleLinkClick = (to) => {
    navigate(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
   <footer className="relative w-full min-h-[30%] bg-[linear-gradient(180deg,rgba(254,254,255,1)_0%,rgba(177,211,254,1)_100%)] pt-12 pb-8 px-6 lg:px-14 overflow-hidden">

    <div className="absolute w-full left-0 bottom-0 h-[100px] lg:h-[90vh] bg-[#01377e] lg:rounded-[300px] rounded-b-[200px]" />



      <div className="relative z-10 flex flex-col gap-10">
        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-4 justify-between">
          {/* Logo */}
          <div className="flex justify-start lg:justify-start">
            <div className="bg-white rounded-[10px] px-3 py-2 lg:h-[70px]">
              <img
                className="w-[140px] h-auto"
                src="https://c.animaapp.com/mjfw7i44R6kjQ7/img/logo-no-bg-1.png"
                alt="IQPaths Logo"
              />
            </div>
          </div>

          {/* Info & Contact */}
          <div className="flex flex-col sm:flex-row gap-10 text-start sm:text-left  bg-transparent">
     
            <div className="flex flex-col gap-2">
  <span className="opacity-50 text-white text-xs font-medium">
    INFO
  </span>
  {infoLinks.map((link, index) => (
    <a
      key={index}
      href={link.to} // ya navigate function use kar sakte ho
      onClick={(e) => {
        e.preventDefault();
        handleLinkClick(link.to);
      }}
      className="text-white text-sm hover:underline"
      style={{ color: "white"}}
    >
      {link.label}
    </a>
  ))}
</div>


            {/* Contact */}
            <div className="flex flex-col gap-4">
              <span className="opacity-50 text-white text-xs font-medium">
                CONTACT US
              </span>
              {contactInfo.map((info, index) => {
                const isEmail = info.text.includes("@");
                const isPhone = /^\+?\d{7,15}$/.test(
                  info.text.replace(/\s+/g, "")
                );
                if (isEmail) {
                  return (
                    <a
                      key={index}
                      href={`mailto:${info.text}`}
                      className="text-white text-sm underline-offset-2 hover:underline"
                      style={{ color: "white" }}
                    >
                      {info.text}
                    </a>
                  );
                } else if (isPhone) {
                  return (
                    <a
                      key={index}
                      href={`tel:${info.text.replace(/\s+/g, "")}`}
                      className="text-white text-sm underline-offset-2 hover:underline"
                      style={{ color: "white" }}
                    >
                      {info.text}
                    </a>
                  );
                } else {
                  return (
                    <span key={index} className="text-white text-sm">
                      {info.text}
                    </span>
                  );
                }
              })}
            </div>
          </div>

          {/* Company Info */}
          <div className="text-center lg:text-left max-w-md mx-auto lg:mx-0">
            <h2 className="text-white font-bold text-xl lg:text-2xl leading-tight -ml-3 lg:ml-4">
              Intellect Quest Paths <br />
              Technologies Private Limited
            </h2>
            <p className="mt-3 opacity-60 text-white text-xs leading-relaxed">
              Flat No. 301, 74, Pricanco Colony, Sudama Nagar, Indore,
              Indore-452009, M.P
            </p>
          </div>

          {/* Social Media */}
          <div className="flex justify-center lg:justify-end gap-4">
            {socialMediaLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
              >
                <social.icon className="w-5 h-5 text-white" />
              </a>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <p className="text-center text-[#a4cbff] text-xs mb-16 -mt-8 lg:mb-6 lg:mt-8">
          © 2025 — Copyright IQPaths Technologies Private Limited - All Rights
          Reserved
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;


