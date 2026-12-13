import { Card, Cards, Hero, Page } from "./PageShell.tsx";
import { Accent, Alert, Code, Comment, Keyword, Name, Prop, Str } from "../../../utils/Syntax.tsx";

function Experience() {
  return (
    <Page>
      <Hero
        file="experience.js"
        title="Experience"
        subtitle="Four roles, one trajectory: from government systems to AI tooling."
        chips={["2020 → present", "Guadalajara, Jalisco"]}
      />
      <Cards>
        <Card title="pinterest.js" tag="current" fold="open">
          <Code>
            <Comment>// Pinterest (2025 - Present)</Comment>{"\n"}
            <Keyword>function </Keyword><Alert>pinterestExperience</Alert>() {"{"}{"\n"}
            <Keyword>  const </Keyword><Prop>details</Prop> = {"{"}{"\n"}
            <Name>    duration: </Name><Str>"2025 – Present"</Str>,{"\n"}
            <Name>    location: </Name><Str>"Guadalajara, Jalisco"</Str>,{"\n"}
            <Name>    role: </Name><Str>"Software Developer II"</Str>,{"\n"}
            <Name>    achievements: </Name>[{"\n"}
              {"    "}<Str>"Led key software projects and managed technical planning."</Str>,{"\n"}
              {"    "}<Str>"Improved system architecture and delivered reliable solutions."</Str>,{"\n"}
              {"    "}<Str>"Debugged and resolved live production issues."</Str>,{"\n"}
              {"    "}<Str>"Created automated tests scripts to prevent recurring bugs."</Str>,{"\n"}
              {"    "}<Str>"Built AI internal tools to automate error fixing and boost efficiency."</Str>,{"\n"}
            ]{"\n"}
            {"}"};{"\n"}
            <Accent>  return </Accent><Keyword>details</Keyword>;{"\n"}
            {"}"}
          </Code>
        </Card>
        <Card title="bosch.js" fold>
          <Code>
            <Comment>// Bosch (2022 - 2025)</Comment>{"\n"}
            <Keyword>function </Keyword><Name>boschExperience</Name>() {"{"}{"\n"}
            <Keyword>  const </Keyword><Prop>details</Prop> = {"{"}{"\n"}
            <Name>    duration: </Name><Str>"2022 – 2025"</Str>,{"\n"}
            <Name>    location: </Name><Str>"Guadalajara, Jalisco"</Str>,{"\n"}
            <Name>    role: </Name><Str>"Full-Stack Developer"</Str>,{"\n"}
            <Name>    achievements: </Name>[{"\n"}
              {"    "}<Str>"Developed chatbot interfaces for data interaction and process automation."</Str>,{"\n"}
              {"    "}<Str>"Implemented web-based solutions to improve internal workflows."</Str>,{"\n"}
              {"    "}<Str>"Maintained and enhanced a backend system using AI to classify email threats."</Str>,{"\n"}
              {"    "}<Str>"Managed multiple SQL databases and generated detailed reports."</Str>,{"\n"}
              {"    "}<Str>"Administered Azure cloud applications, optimizing resource costs."</Str>,{"\n"}
            ]{"\n"}
            {"}"};{"\n"}
            <Accent>  return </Accent><Keyword>details</Keyword>;{"\n"}
            {"}"}
          </Code>
        </Card>
        <Card title="lubtrac.js" fold>
          <Code>
            <Comment>// Lubtrac (2021 - 2022)</Comment>{"\n"}
            <Keyword>function </Keyword><Name>lubtracExperience</Name>() {"{"}{"\n"}
            <Keyword>  const </Keyword><Prop>details</Prop> = {"{"}{"\n"}
            <Name>    duration: </Name><Str>"2021 – 2022"</Str>,{"\n"}
            <Name>    location: </Name><Str>"Guadalajara, Jalisco"</Str>,{"\n"}
            <Name>    role: </Name><Str>"Full-Stack Developer"</Str>,{"\n"}
            <Name>    achievements: </Name>[{"\n"}
              {"    "}<Str>"Designed and developed web and mobile apps for business management."</Str>,{"\n"}
              {"    "}<Str>"Built a successful mobile app for quotations, later sold as a service."</Str>,{"\n"}
              {"    "}<Str>"Led a distributed team using Agile methodologies."</Str>,{"\n"}
              {"    "}<Str>"Optimized critical business processes through web platforms."</Str>,{"\n"}
              {"    "}<Str>"Created reports using SQL and NoSQL databases."</Str>,{"\n"}
            ]{"\n"}
            {"}"};{"\n"}
            <Accent>  return </Accent><Keyword>details</Keyword>;{"\n"}
            {"}"}
          </Code>
        </Card>
        <Card title="agilgob.js" fold>
          <Code>
            <Comment>// Agilgob (2020)</Comment>{"\n"}
            <Keyword>function </Keyword><Name>agilgobExperience</Name>() {"{"}{"\n"}
            <Keyword>  const </Keyword><Prop>details</Prop> = {"{"}{"\n"}
            <Name>    duration: </Name><Str>"2020"</Str>,{"\n"}
            <Name>    location: </Name><Str>"Guadalajara, Jalisco"</Str>,{"\n"}
            <Name>    role: </Name><Str>"Full-Stack Developer Jr"</Str>,{"\n"}
            <Name>    achievements: </Name>[{"\n"}
              {"    "}<Str>"Maintained government systems for seamless operations."</Str>,{"\n"}
              {"    "}<Str>"Developed new features to accommodate client use cases."</Str>,{"\n"}
            ]{"\n"}
            {"}"};{"\n"}
            <Accent>  return </Accent><Keyword>details</Keyword>;{"\n"}
            {"}"}
          </Code>
        </Card>
      </Cards>
    </Page>
  );
}

export default Experience;
