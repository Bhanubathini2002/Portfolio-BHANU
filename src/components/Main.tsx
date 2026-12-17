import React from "react";
import "../assets/styles/Main.scss";
import profile from "../assets/images/profilephoto.png";
import ExplorePreview from "./ExplorePreview";
import { links } from "../data/content";

function Main() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="wrap hero-grid">
        <div className="hero-text rise">
          <div className="who">
            <img src={profile} alt="Bhanu Prakash Bathini" width={40} height={40} />
            <div>
              <b>Bhanu Prakash Bathini</b>
              <span>AI engineer · SLRB Labs</span>
            </div>
          </div>
          <h1 id="hero-heading">I build production AI systems at SLRB Labs</h1>
          <p className="lede">
            Explorejobs is live: it finds roles, tailors a resume from your own experience, and applies on the
            employer’s site after you review it. Lattice, the service stack, and the Forge demos ship beside it.
            I also work as a GenAI engineer at Mondee.
          </p>
          <div className="actions">
            <a className="btn btn-primary" href={links.explorejobs} target="_blank" rel="noreferrer">Open Explorejobs</a>
            <a className="btn btn-secondary" href={links.slrb} target="_blank" rel="noreferrer">SLRB Labs</a>
          </div>
        </div>
        <div className="rise rise-delay">
          <ExplorePreview />
        </div>
      </div>
    </section>
  );
}

export default Main;
