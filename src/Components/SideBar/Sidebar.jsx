import React, { useState } from "react";
import "./sidebar.scss";
import Links from "./links/Links";
import ToggleButton from "./togglebutton/ToggleButton";
import { motion } from "motion/react";
function Sidebar() {
  const [open, setopen] = useState(false);
  const variants = {
    open: {
      
      clipPath: "circle(1200px at 50px 50px)",
      transition: {
        type: "spring",
        stiffness: 20,
      },
      backgroundColor: "lightblue",
    },

    closed: {
      clipPath: "circle(30px at 40px 40px)",
      transition: {
        delay: 0.5,
        type: "spring",
        stiffness: 400,
        damping: 40,
      },
    },
  };
  return (
    <motion.div className="sidebar" animate={open ? "open" : "closed"}>
      <motion.div className="bg" variants={variants}>
        <Links />
      </motion.div>
      <ToggleButton clickme={setopen} />
    </motion.div>
  );
}
export default Sidebar;
