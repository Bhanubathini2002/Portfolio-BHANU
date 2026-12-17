import React from "react";
import "../assets/styles/About.scss";

function About() {
  return (
    <section className="block" id="about" aria-labelledby="about-heading">
      <div className="wrap block-head">
        <h2 id="about-heading">About</h2>
        <div className="about-body">
          <p>
            I build generative AI as software people can run: agents, retrieval, and the production systems around
            them. SLRB Labs, a brand of Cosmic Reality LLC, is where that work is public. Explorejobs is the product.
            The projects list is the rest of the IP portfolio, with simulator demos labeled as such.
          </p>
          <p>
            I have been a GenAI engineer at Mondee since 2023, and a machine learning engineer before that. My M.S.
            is in Computer Science from Northwest Missouri State University. In 2025 I contributed to a Springer
            chapter on conversational AI in healthcare, covering privacy, security, ethics, transparency, and harm
            prevention. The same profile is on LinkedIn.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
