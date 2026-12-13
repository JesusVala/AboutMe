import { Card, Cards, Hero, Page } from "./PageShell.tsx";
import { Accent, Alert, Code, Keyword, Prop, Prose, Str } from "../../../utils/Syntax.tsx";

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
        <Card title="summary.md">
          <Prose>
            <p>
              With over 6 years of experience as a <Accent>Software Engineer</Accent>, I’ve dedicated my career
              to crafting digital solutions that bridge creativity and functionality.
            </p>
            <p>Let’s collaborate and build something extraordinary.</p>
          </Prose>
        </Card>

        <Card title="pinterest.log" tag="current">
          <Prose>
            <p>
              At <Alert>Pinterest</Alert>, I helped scale the visual discovery engine by pinning down architecture
              bottlenecks and weaving together resilient microservices, performant GraphQL APIs, and autonomous AI agents. On
              the client side, I implemented the React Compiler to craft a picture-perfect experience—focusing on the invisible
              details you can’t see but can deeply feel through lightning-fast load times.
            </p>
            <p>
              From stitching up security gaps across third-party packages to delivering board-worthy cloud optimizations that
              protected user data, I proved that in high-impact engineering, I don’t just save pins—I save execution time,
              server costs, and system security.
            </p>
          </Prose>
        </Card>

        <Card title="toolkit.ts" fold="open">
          <Code>
            (<Prop>My toolkit</Prop>) <Keyword>{"=>"}</Keyword> {"{"}
            {"\n"}
            <Prop>  Frontend:</Prop> [<Str>"JavaScript/Typescript"</Str>, <Str>"React.js"</Str>, <Str>"Vue.js"</Str>]{"\n"}
            <Prop>  Backend:</Prop> [<Str>"Laravel"</Str>, <Str>"PHP"</Str>, <Str>"Node.js"</Str>]{"\n"}
            <Prop>  Databases:</Prop> [<Str>"MySQL"</Str>, <Str>"PostgreSQL"</Str>, <Str>"MongoDB"</Str>]{"\n"}
            <Prop>  Cloud:</Prop> [<Str>"Azure (Basic Administration)"</Str>]{"\n"}
            <Prop>  Frameworks:</Prop> [<Str>"React.js"</Str>, <Str>"Vue.js"</Str>]{"\n"}
            <Prop>  Tools:</Prop> [<Str>"Git"</Str>, <Str>"REST APIs"</Str>, <Str>"CI/CD"</Str>, <Str>"Agile Methodologies"</Str>, <Str>"AI agent creation"</Str>]{"\n"}
            {"}"}
          </Code>
        </Card>

        <Card title="bosch.log">
          <Prose>
            <p>
              At <Keyword>Bosch</Keyword>, I’ve brought ideas to life by developing intuitive chatbot interfaces that
              streamline data interaction and automate processes. I’ve also built and maintained backend systems powered by AI
              to classify potential email threats, ensuring security and efficiency. My work extends to managing SQL databases,
              generating insightful reports, and optimizing Azure cloud applications to reduce costs and improve performance.
            </p>
          </Prose>
        </Card>

        <Card title="lubtrac.log">
          <Prose>
            <p>
              During my time at <Keyword>Lubtrac</Keyword>, I led a distributed team to design and develop web and mobile
              applications that transformed business operations. One of my proudest achievements was creating a mobile app for
              quotations that became so successful, it was sold as a standalone service. My ability to optimize critical business
              processes through technology has consistently delivered measurable results.
            </p>
          </Prose>
        </Card>
      </Cards>
    </Page>
  );
}

export default AboutInfo;
