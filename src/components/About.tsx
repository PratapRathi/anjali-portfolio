"use client"
import React from "react";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "@/lib/motion";
import Image, { StaticImageData } from "next/image";
import { styles } from "@/lib/style";
import { services } from "@/lib/constants";
import { Tilt } from "react-tilt";

interface Props {
  index: number;
  title: string;
  icon: StaticImageData;
}

const ServiceCard = ({ index, title, icon }: Props) => (
  <Tilt className="xs:w-[250px] w-full" tiltMaxAngleX={45} tiltMaxAngleY={45} scale={1} transitionSpeed={450}>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
    >
      <div className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
        <Image src={icon} alt="web-development" className="object-contain" height={64} width={64} />

        <h3 className="text-white text-[20px] font-bold text-center">{title}</h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <section id="about" className="sm:px-16 px-6 sm:py-16 py-10 max-w-7xl mx-auto relative z-0">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p variants={fadeIn("", "spring", 0.1, 1)} className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]">
        I&apos;m a skilled software developer with experience in TypeScript and JavaScript, and expertise in frameworks like
        React, Node.js, and Three.js. I&apos;m a quick learner and collaborate closely with clients to create efficient,
        scalable, and user-friendly solutions that solve real-world problems. Let&apos;s work together to bring your ideas to
        life!
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10 items-center justify-center">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </section>
  );
};

export default About;
