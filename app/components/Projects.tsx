"use client";
import { motion, useInView } from "framer-motion";
import { useRef, forwardRef } from "react";
import Image from "next/image";

const projects = [
  {
    title: "Tip Top Up",
    desc: "A game top-up platform with secure online payment integration using Midtrans. Users can purchase in-game items quickly and safely through a seamless transaction system.",
    tech: ["React JS", "Express JS", "Laragon", "Midtrans"],
    image: "/projects/tiptopup.png",
  },
  {
    title: "BookSpace",
    desc: "A campus room booking system that allows users to reserve rooms efficiently. Includes an admin panel for managing schedules, reservations, and room availability.",
    tech: ["Laravel", "Tailwind CSS", "MySQL"],
    image: "/projects/bookspace.png",
  },
  {
    title: "Cafe Management Application",
    desc: "A Java-based cafe management system designed to handle menu management, order processing, and transaction records for daily cafe operations.",
    tech: ["Java", "PostgreSQL", "Docker", "Tailwind CSS"],
    image: "/projects/cafe.png",
  },
  {
    title: "Traffic Congestion Classification",
    desc: "A data analytics project for classifying traffic congestion levels using machine learning and interactive data visualization through Streamlit.",
    tech: ["Python", "Streamlit"],
    image: "/projects/traffic.png",
  },
  {
    title: "FitLife",
    desc: "A health-focused web application featuring a BMI calculator, workout guidance, and personalized healthy diet recommendations to support a balanced lifestyle.",
    tech: ["JavaScript", "PHP", "Bootstrap"],
    image: "/projects/fitlife.png",
  },
  {
    title: "ASEAN Travel Planner",
    desc: "A travel planning application for ASEAN countries with features including currency conversion, distance calculation between countries, and travel budget estimation.",
    tech: ["Python", "Streamlit"],
    image: "/projects/asean.png",
  }
];


// Pakai forwardRef supaya bisa menerima ref dari parent
const Projects = forwardRef<HTMLElement>((props, ref) => {
  const inViewRef = useRef(null);
  const isInView = useInView(inViewRef, { once: true });

  return (
    <section 
      ref={(node) => {
        // Gabungkan ref untuk scroll dan inView
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
        if (inViewRef) (inViewRef as any).current = node;
      }}
      className="py-24 px-6 md:px-12 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-gray-800">
            Featured <span className="text-olive">Projects</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-default group"
              >
                <div className="h-52 overflow-hidden relative bg-gray-200">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-olive/0 group-hover:bg-olive/20 transition-all duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{project.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
});

Projects.displayName = "Projects";

export default Projects;