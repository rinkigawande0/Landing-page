import React, { useState, useEffect, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import styles from "./Navigation.module.css";

const Navigation = () => {
  const [isSideBarVisible, setIsSideBarVisible] = useState(false);
  const navigate = useNavigate();

  // ONLY REQUIRED NAV ITEMS
  const navItems = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Careers", link: "/careers" },
    { name: "Contact Us", link: "/contact" },
  ];

  useEffect(() => {
    document.body.style.overflow = isSideBarVisible ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [isSideBarVisible]);

  return (
    <>
      <header className={styles.header}>
        {/* LOGO → LANDING */}
        <div className={styles.logo}>
          <NavLink to="/">
            <img
              src="/newLogo.svg"
              alt="Paths Logo"
              className={styles.logoImage}
            />
          </NavLink>
        </div>

        {/* DESKTOP NAV */}
        <nav className={styles.navbar}>
          <ul className={styles.navList}>
            {navItems.map((tab) => (
              <li key={tab.name} className={styles.navItem}>
                <NavLink
                  to={tab.link}
                  className={({ isActive }) =>
                    `${styles.link} ${isActive ? styles.active : ""}`
                  }
                >
                  {tab.name}
                </NavLink>
              </li>
            ))}

            <li
              className={styles.hamburgerMenu}
              onClick={() => setIsSideBarVisible(true)}
            >
              <img src="./hamburgerMenu.svg" alt="menu" />
            </li>
          </ul>
        </nav>


        <div className={styles.lightBlue}>
          <div className={styles.darkBlue}>         
          </div>
        </div>
 
      </header>
    </>
  );
};

export default Navigation;
