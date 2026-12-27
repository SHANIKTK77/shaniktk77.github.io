import { useEffect, useRef, useState } from "react";

import useLocalTime from "../hooks/useLocalTime";
import Icon from "./Icon";
import "./Contact.css";


function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Hidden where the Clipboard API isn't available; the address is a mailto link anyway
  if (typeof navigator === "undefined" || !navigator.clipboard) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="button button--solid copy" onClick={copy}>
      <Icon name={copied ? "check" : "copy"} />
      <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
    </button>
  );
}

export default function Contact({ profile, resume, resumeName }) {
  const time = useLocalTime(profile.timeZone);

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="contact__title">
          Get in touch
        </h2>
        <div className="contact__row" data-reveal>
          <p className="contact__lede">{profile.availability} Email is the quickest way to reach me.</p>
          <div className="contact__email">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <CopyButton text={profile.email} />
          </div>
        </div>

        <dl className="contact__grid" data-reveal>
          <div>
            <dt className="label">Phone</dt>
            <dd>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            </dd>
          </div>
          <div>
            <dt className="label">Elsewhere</dt>
            <dd className="contact__links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </dd>
          </div>
          <div>
            <dt className="label">Resume</dt>
            <dd>
              <a href={resume} download={resumeName}>
                Download my resume (PDF)
              </a>
            </dd>
          </div>
          <div>
            <dt className="label">Local time</dt>
            <dd className="contact__time">
              {time ? `${time} in ${profile.location.split(",")[0]}` : profile.location} (
              {profile.utcOffset})
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
