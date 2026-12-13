import { Card, Cards, Hero, Page } from "./PageShell.tsx";

function AboutInfo() {
  return (
    <Page>
      <Hero
        file="README.md"
        title="About"
        subtitle="Software Engineer — crafting digital solutions that bridge creativity and functionality."
        chips={["6+ years", "Full-Stack", "AI tooling", "Cloud"]}
      />
      <Cards>
        <Card title="summary.md" full>
          <div className="prose">
            <p>
              With over 6 years of experience as a <em className="fuschia">Software Engineer</em>, I’ve dedicated my career
              to crafting digital solutions that bridge creativity and functionality.
            </p>
            <p>Let’s collaborate and build something extraordinary.</p>
          </div>
        </Card>

        <Card title="pinterest.log" tag="current">
          <div className="prose">
            <p>
              At <em className="red">Pinterest</em>, I helped scale the visual discovery engine by pinning down architecture
              bottlenecks and weaving together resilient microservices, performant GraphQL APIs, and autonomous AI agents. On
              the client side, I implemented the React Compiler to craft a picture-perfect experience—focusing on the invisible
              details you can’t see but can deeply feel through lightning-fast load times.
            </p>
            <p>
              From stitching up security gaps across third-party packages to delivering board-worthy cloud optimizations that
              protected user data, I proved that in high-impact engineering, I don't just save pins—I save execution time,
              server costs, and system security.
            </p>
          </div>
        </Card>

        <Card title="toolkit.ts">
          <pre className="code">
            (<em className="yellow">My toolkit</em>) <span className="blue">{"=>"}</span> {"{"}
            {"\n"}
            <span className="yellow">  Frontend:</span> [<span className="orange">"JavaScript/Typescript"</span>, <span className="orange">"React.js"</span>, <span className="orange">"Vue.js"</span>]{"\n"}
            <span className="yellow">  Backend:</span> [<span className="orange">"Laravel"</span>, <span className="orange">"PHP"</span>, <span className="orange">"Node.js"</span>]{"\n"}
            <span className="yellow">  Databases:</span> [<span className="orange">"MySQL"</span>, <span className="orange">"PostgreSQL"</span>, <span className="orange">"MongoDB"</span>]{"\n"}
            <span className="yellow">  Cloud:</span> [<span className="orange">"Azure (Basic Administration)"</span>]{"\n"}
            <span className="yellow">  Frameworks:</span> [<span className="orange">"React.js"</span>, <span className="orange">"Vue.js"</span>]{"\n"}
            <span className="yellow">  Tools:</span> [<span className="orange">"Git"</span>, <span className="orange">"REST APIs"</span>, <span className="orange">"CI/CD"</span>, <span className="orange">"Agile Methodologies"</span>, <span className="orange">"AI agent creation"</span>]{"\n"}
            {"}"}
          </pre>
        </Card>

        <Card title="bosch.log">
          <div className="prose">
            <p>
              At <em className="blue">Bosch</em>, I’ve brought ideas to life by developing intuitive chatbot interfaces that
              streamline data interaction and automate processes. I’ve also built and maintained backend systems powered by AI
              to classify potential email threats, ensuring security and efficiency. My work extends to managing SQL databases,
              generating insightful reports, and optimizing Azure cloud applications to reduce costs and improve performance.
            </p>
          </div>
        </Card>

        <Card title="lubtrac.log">
          <div className="prose">
            <p>
              During my time at <em className="blue">Lubtrac</em>, I led a distributed team to design and develop web and mobile
              applications that transformed business operations. One of my proudest achievements was creating a mobile app for
              quotations that became so successful, it was sold as a standalone service. My ability to optimize critical business
              processes through technology has consistently delivered measurable results.
            </p>
          </div>
        </Card>
      </Cards>
    </Page>
  );
}

export default AboutInfo;
