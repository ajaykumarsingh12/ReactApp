import React from "react";
import { motion } from "motion/react";
import "./Services.scss";
const variants = {
  initial: {
    x: -100,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 2,
      staggerChildren: 2,
    },
  },
};

function Services() {
  return (
    <motion.div
      className="services"
      variants={variants}
      initial="initial"
      // animate="animate"
      whileInView="animate"
    >
      <motion.div className="textcontainer" variants={variants}>
        <p>
          I focus on helping your brand grow <br />
          and move forward
        </p>
        <hr />
      </motion.div>
      <motion.div className="titlecontainer" variants={variants}>
        <div className="title">
          <img src="/Images/moutains.jpg" alt="" />
          <h1>
            <motion.b whileHover={{ color: "orange" }}>Unique</motion.b> Ideas
          </h1>
        </div>
        <div className="title">
          <h1>
            <b>For Your </b>Business
          </h1>
          <button>WHAT WE DO ?</button>
        </div>
      </motion.div>

      <motion.div className="listcontainer" variants={variants}>
        <motion.div
         
          className="box"
          whileHover={{ background: "lightgray", color: "black" }}
        >
          <h2>Branding</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi
            doloremque animi modi aliquid, esse iste hic pariatur impedit!
            Possimus praesentium id quam explicabo, officia est veniam
            provident. Iure in amet optio aliquid. Fugit distinctio voluptates,
            id ullam soluta reprehenderit odit quae, consectetur praesentium,
            possimus modi omnis eaque? Voluptates, modi inventore.
          </p>
          <button>Go</button>
        </motion.div>
        <motion.div
 
          className="box"
          whileHover={{ background: "lightgray", color: "black" }}
        >
          <h2>Branding</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi
            doloremque animi modi aliquid, esse iste hic pariatur impedit!
            Possimus praesentium id quam explicabo, officia est veniam
            provident. Iure in amet optio aliquid. Fugit distinctio voluptates,
            id ullam soluta reprehenderit odit quae, consectetur praesentium,
            possimus modi omnis eaque? Voluptates, modi inventore.
          </p>
          <button>Go</button>
        </motion.div>
        <motion.div
 
          className="box"
          whileHover={{ background: "lightgray", color: "black" }}
        >
          <h2>Branding</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi
            doloremque animi modi aliquid, esse iste hic pariatur impedit!
            Possimus praesentium id quam explicabo, officia est veniam
            provident. Iure in amet optio aliquid. Fugit distinctio voluptates,
            id ullam soluta reprehenderit odit quae, consectetur praesentium,
            possimus modi omnis eaque? Voluptates, modi inventore.
          </p>
          <button>Go</button>
        </motion.div>
        <motion.div
      
          className="box"
          whileHover={{ background: "lightgray", color: "black" }}
        >
          <h2>Branding</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nisi
            doloremque animi modi aliquid, esse iste hic pariatur impedit!
            Possimus praesentium id quam explicabo, officia est veniam
            provident. Iure in amet optio aliquid. Fugit distinctio voluptates,
            id ullam soluta reprehenderit odit quae, consectetur praesentium,
            possimus modi omnis eaque? Voluptates, modi inventore.
          </p>
          <button>Go</button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default Services;
