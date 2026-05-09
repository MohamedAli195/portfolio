import { useEffect, useState } from "react";
import "./main.css";
import { AnimatePresence, motion } from "framer-motion";

const myProjects = [
  { projectTitle: "React Project", category: ["react", "bootstrap"], imgPath: "./images/1.jpg" },
  { projectTitle: "CSS Project", category: ["react", "css"], imgPath: "./images/2.jpg" },
  { projectTitle: "JavaScript Project", category: ["javascript", "python"], imgPath: "./images/3.jpg" },
  { projectTitle: "Node Project", category: ["node", "express"], imgPath: "./images/4.jpg" },
  { projectTitle: "Java Project", category: ["java", "css"], imgPath: "./images/5.jpg" },
];

function MainContent() {
  const [active, setActive] = useState("all");
  const [projects, setProjects] = useState(myProjects);

  useEffect(() => {
    console.log("Projects updated: ", projects);
  }, [projects]);

  const filterProjects = (category:string) => {
    if (category === "all") {
      setProjects(myProjects);
    } else {
      const filtered = myProjects.filter((item) => item.category.includes(category));
      setProjects(filtered);
    }
  };

  return (
    <main className="flex">
      <section className="left-section flex">
        <button
          onClick={() => {
            setActive("all");
            filterProjects("all");
          }}
          className={active === "all" ? "active" : ""}
        >
          All Projects
        </button>

        <button
          onClick={() => {
            setActive("css");
            filterProjects("css");
          }}
          className={active === "css" ? "active" : ""}
        >
          HTML & CSS
        </button>

        <button
          onClick={() => {
            setActive("javascript");
            filterProjects("javascript");
          }}
          className={active === "javascript" ? "active" : ""}
        >
          JavaScript
        </button>

        <button
          onClick={() => {
            setActive("react");
            filterProjects("react");
          }}
          className={active === "react" ? "active" : ""}
        >
          React & MUI
        </button>

        <button
          onClick={() => {
            setActive("node");
            filterProjects("node");
          }}
          className={active === "node" ? "active" : ""}
        >
          Node & Express
        </button>
      </section>

      <section className="right-section flex">
      <AnimatePresence>
        {projects.map((item) => (
          <motion.article layout initial={{transform:"scale(0)"}}
          animate={{transform:"scale(1)"}} transition={{type:"spring",damping:8,stiffness:50}}
          key={item.imgPath} className="card">
            <img width={266} src={item.imgPath} alt="" />
            <div style={{ width: "266px" }} className="box">
              <h1>{item.projectTitle}</h1>
              <p className="sub-title">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Esse,
                excepturi. Laudantium
              </p>
              <div className="flex icons">
                <div className="flex">
                  <div className="icon-link"></div>
                  <div className="icon-github"></div>
                </div>

                <a href="#" className="link flex">
                  more
                  <span style={{ alignSelf: "end" }} className="icon-arrow-right"></span>
                </a>
              </div>
            </div>
          </motion.article>
        ))}
        </AnimatePresence>
      </section>
    </main>
  );
}

export default MainContent;
