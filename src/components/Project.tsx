import React from "react";
import "../assets/styles/Project.scss";
import { projectGroups, projects, links } from "../data/content";
import Icon from "./Icon";

function statusClass(status: string): string {
  if (status === "Research") return "badge badge-research";
  if (status === "Live demo") return "badge badge-demo";
  return "badge";
}

function Project() {
  return (
    <section className="block" id="projects" aria-labelledby="projects-heading">
      <div className="wrap">
        <div className="block-head">
          <h2 id="projects-heading">Projects</h2>
          <p>
            Live work from <a href={links.slrb} target="_blank" rel="noreferrer">SLRB Labs</a>, including{" "}
            <a href={links.explorejobs} target="_blank" rel="noreferrer">Explorejobs</a>, plus published research.
          </p>
        </div>
        {projectGroups.map((group) => {
          const items = projects.filter((project) => project.group === group.label);
          return (
            <div className="project-group" key={group.label}>
              <p className="group-label">{group.label}</p>
              {group.note && <p className="group-note">{group.note}</p>}
              <ul className="projects">
                {items.map((project) => (
                  <li className="project" key={project.title}>
                    <a href={project.href} target="_blank" rel="noreferrer">
                      <div className="project-title">
                        <div>
                          <span className={statusClass(project.status)}>{project.status}</span>
                          <h3>{project.title}</h3>
                        </div>
                        <Icon name="arrow" />
                      </div>
                      <div>
                        {project.subtitle && <p className="project-sub">{project.subtitle}</p>}
                        <p>{project.text}</p>
                        <span className="mono">{project.meta}</span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Project;
