import React from "react";
import "./Navbar.scss";
import { motion } from "motion/react";
import Sidebar from "../SideBar/Sidebar";
function Navbar() {
  const anchorvariants = {
    initial: {
      x: -300,
      opacity: 0,
      filter: "blur(10px)",
      scale: 1.5,
    },
    animate: {
      x: 0,
      filter: "blur(0px)",
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1,
        staggerChildren: 0.3,
      },
    },
  };
  return (
    <div className="navbar">
      <Sidebar />
      {/* Sidebar */}
      <div className="wrapper">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          Ajay Singh
        </motion.span>

        <motion.div
          className="social"
          variants={anchorvariants}
          initial="initial"
          animate="animate"
        >
          <motion.a
            href=""
            variants={anchorvariants}
            whileHover={{ scale: 1.5 }}
          >
            <img src="/Images/facbook.png" alt="Facebook" />
          </motion.a>
          <motion.a
            href=""
            variants={anchorvariants}
            whileHover={{ scale: 1.5 }}
          >
            <img src="Images/Instagram.png" alt="Instagram" />
          </motion.a>
          <motion.a
            href=""
            variants={anchorvariants}
            whileHover={{ scale: 1.5 }}
          >
            <img src="Images/Youtube.png" alt="Youtube" />
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}

export default Navbar;
