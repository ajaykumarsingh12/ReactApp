import React, { useRef } from "react";
import "./parallax.scss";
import { motion, useScroll, useTransform } from "motion/react";
function Parallax({ type }) {
  const ref = useRef();
  const { scrollYProgress } = useScroll({
    traget: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "500%"]);
  return (
    <div
      ref={ref}
      className="parallax"
      style={{
        background:
          type === "services"
            ? " linear-gradient(180deg, #0c0c1d, #111132)"
            : "linear-gradient(180deg #111132 #505064)",
      }}
    >
      <motion.h1 style={{ y: yBg }}>
        {type === "services" ? "What We Do?" : "What we Did?"}
      </motion.h1>
      <motion.div className="mountains"></motion.div>
    </div>
  );
}

export default Parallax;
