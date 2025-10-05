import React, { useEffect, useState } from "react";
import "./cursor.scss";
import { motion } from "motion/react";
export default function Cursor() {
  const [position, setposition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const mousemove = (e) => {
      setposition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", mousemove);
    return () => {
      window.removeEventListener("mousemove", mousemove);
    };
  }, []);

  return (
    <motion.div
      animate={{ x: position.x + 10, y: position.y + 10 }}
      className="cursor"
    ></motion.div>
  );
}
