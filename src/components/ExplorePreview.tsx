import React from "react";
import { explorePreview, links } from "../data/content";

function ExplorePreview() {
  const { prompt, status, rows } = explorePreview;

  return (
    <figure className="console" aria-label="Explorejobs product preview">
      <div className="console-bar">
        <b>Explorejobs</b>
        <span className="mono">explorejobs.tech</span>
      </div>
      <div className="ask"><span className="caret">›</span><span>{prompt}</span></div>
      <div className="status mono"><span className="dot" />{status}</div>
      <table className="result">
        <thead>
          <tr><th>Role</th><th className="bar" /><th className="num">Match</th></tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.role} className={index === 0 ? "top" : undefined}>
              <td>
                <div>{row.role}</div>
                <div className="mono">{row.detail}</div>
              </td>
              <td className="bar">
                <div className="track"><div className="fill" style={{ width: `${row.match}%` }} /></div>
              </td>
              <td className="num">{row.match}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="console-foot mono">
        <a href={links.explorejobs} target="_blank" rel="noreferrer">Product preview. Open the live site.</a>
      </figcaption>
    </figure>
  );
}

export default ExplorePreview;
