import { Link } from "react-router-dom";
import { Card, Cards, Hero, Page } from "./PageShell.tsx";
import { LINKEDIN_URL } from "../routes.ts";

function Contact() {
  return (
    <Page>
      <Hero file="contact" title="Contact" subtitle="The fastest way to reach me is LinkedIn." chips={["Guadalajara, Jalisco"]} />
      <Cards>
        <Card title="linkedin">
          <p className="prose">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">Message me on LinkedIn ↗</a>
          </p>
          <p className="prose"><Link to="/work">See my work</Link> first if you want context.</p>
        </Card>
      </Cards>
    </Page>
  );
}

export default Contact;
