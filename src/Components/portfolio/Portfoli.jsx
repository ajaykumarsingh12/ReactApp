import React, { useRef } from "react";
import "./portfolio.scss";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
const items = [
  {
    id: 1,
    title: "React Commerce",
    img: "https://plus.unsplash.com/premium_photo-1664303847960-586318f59035?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2FyfGVufDB8fDB8fHww",
    desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quis, voluptates?  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolor quisquam officia harum quas voluptates sunt, dignissimos eveniet nisi consectetur inventore aliquam dicta sed quod sit in adipisci ratione! Minus, dolore,",
  },
  {
    id: 2,
    title: "Next.js Blog",
    img: "https://images.unsplash.com/photo-1758797849614-aea4f74fb056?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0OHx8fGVufDB8fHx8fA%3D%3D",
    desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quis, voluptates?  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolor quisquam officia harum quas voluptates sunt, dignissimos eveniet nisi consectetur inventore aliquam dicta sed quod sit in adipisci ratione! Minus, dolore,",
  },
  {
    id: 3,
    title: "Vanilla Js App",
    img: "https://images.unsplash.com/photo-1755148500048-d02a83ac433e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2N3x8fGVufDB8fHx8fA%3D%3D",
    desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quis, voluptates?  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolor quisquam officia harum quas voluptates sunt, dignissimos eveniet nisi consectetur inventore aliquam dicta sed quod sit in adipisci ratione! Minus, dolore,",
  },
  {
    id: 4,
    title: "Music App",
    img: "https://plus.unsplash.com/premium_photo-1755889381455-ba9accf067cc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNDR8fHxlbnwwfHx8fHw%3D",
    desc: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quis, voluptates?  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolor quisquam officia harum quas voluptates sunt, dignissimos eveniet nisi consectetur inventore aliquam dicta sed quod sit in adipisci ratione! Minus, dolore,",
  },
];

const Single = ({ item }) => {
  const ref = useRef();
  const { scrollYProgress } = useScroll({
    target: ref,
  });
  const y = useTransform(scrollYProgress, [0, 1], [-300, 300]);
  return (
    <section>
      <div className="container">
        <div className="wrapper">
          <div className="imageContainer" ref={ref}>
            <img src={item.img} alt="" />
          </div>
          <motion.div className="textContainer" style={{ y }}>
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
            <button>See Demo</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default function Portfoli() {
  const ref = useRef();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["end end ", "start start"],
  });

  const scalex = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <div className="portfolio" ref={ref}>
      <div className="progress">
        <h1>Featured Works</h1>
        <motion.div
          style={{ scaleX: scalex }}
          className="progressBar"
        ></motion.div>
      </div>
      {items.map((item) => (
        <Single item={item} key={item.id} />
      ))}
    </div>
  );
}
