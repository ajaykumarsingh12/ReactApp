import React from "react";
import { motion } from "motion/react";
export default function ToggleButton({ clickme }) {
  return (
    <button
      onClick={() => {
        clickme((prev) => !prev);
      }}
    >
      <svg width="40px" height="40px" viewBox="0 1 35 15">
        <rect width="50" height="50" fill="white" fill-opacity="0.01" />
        <motion.path
          stroke="#000000"
          stroke-width="6"
          stroke-linecap="round"
          stroke-linejoin="round"
          variants={{
            closed: { d: "M 2 2.5 L 20 2.5 " },
            open: { d: "M 3 16.5 L 17  2.5" },
          }}
        />
        <motion.path
          d="M 2 9.432 L 20 9.432 "
          stroke="#000000"
          stroke-width="6"
          stroke-linecap="round"
          stroke-linejoin="round"
          variants={{
            closed: { opacity: 1 },
            open: { opacity: 0 },
          }}
        />
        <motion.path
          stroke="#000000"
          stroke-width="6"
          stroke-linecap="round"
          stroke-linejoin="round"
          variants={{
            closed: { d: "M 2 16.346 L 20 16.346 " },
            open: { d: "M 3 2.5 L 17  16.346" },
          }}
        />
      </svg>
    </button>
  );
}
