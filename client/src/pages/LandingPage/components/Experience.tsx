import { Card, Cards, Hero, Page } from "./PageShell.tsx";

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
        <Card title="pinterest.js" tag="current">
          <pre className="code">
            <em className="grey">// Pinterest (2025 - Present)</em>{"\n"}
            <em className="blue">function </em><em className="red">pinterestExperience</em>() {"{"}{"\n"}
            <em className="blue">  const </em><em className="yellow">details</em> = {"{"}{"\n"}
            <em className="green">    duration: </em><em className="orange">"2025 – Present"</em>,{"\n"}
            <em className="green">    location: </em><em className="orange">"Guadalajara, Jalisco"</em>,{"\n"}
            <em className="green">    role: </em><em className="orange">"Software Developer II"</em>,{"\n"}
            <em className="green">    achievements: </em>[{"\n"}
              {"    "}<em className="orange">"Led key software projects and managed technical planning."</em>,{"\n"}
              {"    "}<em className="orange">"Improved system architecture and delivered reliable solutions."</em>,{"\n"}
              {"    "}<em className="orange">"Debugged and resolved live production issues."</em>,{"\n"}
              {"    "}<em className="orange">"Created automated tests scripts to prevent recurring bugs."</em>,{"\n"}
              {"    "}<em className="orange">"Built AI internal tools to automate error fixing and boost efficiency."</em>,{"\n"}
            ]{"\n"}
            {"}"};{"\n"}
            <em className="fuschia">  return </em><em className="blue">details</em>;{"\n"}
            {"}"}
          </pre>
        </Card>
        <Card title="bosch.js">
          <pre className="code">
            <em className="grey">// Bosch (2022 - 2025)</em>{"\n"}
            <em className="blue">function </em><em className="green">boschExperience</em>() {"{"}{"\n"}
            <em className="blue">  const </em><em className="yellow">details</em> = {"{"}{"\n"}
            <em className="green">    duration: </em><em className="orange">"2022 – 2025"</em>,{"\n"}
            <em className="green">    location: </em><em className="orange">"Guadalajara, Jalisco"</em>,{"\n"}
            <em className="green">    role: </em><em className="orange">"Full-Stack Developer"</em>,{"\n"}
            <em className="green">    achievements: </em>[{"\n"}
              {"    "}<em className="orange">"Developed chatbot interfaces for data interaction and process automation."</em>,{"\n"}
              {"    "}<em className="orange">"Implemented web-based solutions to improve internal workflows."</em>,{"\n"}
              {"    "}<em className="orange">"Maintained and enhanced a backend system using AI to classify email threats."</em>,{"\n"}
              {"    "}<em className="orange">"Managed multiple SQL databases and generated detailed reports."</em>,{"\n"}
              {"    "}<em className="orange">"Administered Azure cloud applications, optimizing resource costs."</em>,{"\n"}
            ]{"\n"}
            {"}"};{"\n"}
            <em className="fuschia">  return </em><em className="blue">details</em>;{"\n"}
            {"}"}
          </pre>
        </Card>
        <Card title="lubtrac.js">
          <pre className="code">
            <em className="grey">// Lubtrac (2021 - 2022)</em>{"\n"}
            <em className="blue">function </em><em className="green">lubtracExperience</em>() {"{"}{"\n"}
            <em className="blue">  const </em><em className="yellow">details</em> = {"{"}{"\n"}
            <em className="green">    duration: </em><em className="orange">"2021 – 2022"</em>,{"\n"}
            <em className="green">    location: </em><em className="orange">"Guadalajara, Jalisco"</em>,{"\n"}
            <em className="green">    role: </em><em className="orange">"Full-Stack Developer"</em>,{"\n"}
            <em className="green">    achievements: </em>[{"\n"}
              {"    "}<em className="orange">"Designed and developed web and mobile apps for business management."</em>,{"\n"}
              {"    "}<em className="orange">"Built a successful mobile app for quotations, later sold as a service."</em>,{"\n"}
              {"    "}<em className="orange">"Led a distributed team using Agile methodologies."</em>,{"\n"}
              {"    "}<em className="orange">"Optimized critical business processes through web platforms."</em>,{"\n"}
              {"    "}<em className="orange">"Created reports using SQL and NoSQL databases."</em>,{"\n"}
            ]{"\n"}
            {"}"};{"\n"}
            <em className="fuschia">  return </em><em className="blue">details</em>;{"\n"}
            {"}"}
          </pre>
        </Card>
        <Card title="agilgob.js">
          <pre className="code">
            <em className="grey">// Agilgob (2020)</em>{"\n"}
            <em className="blue">function </em><em className="green">agilgobExperience</em>() {"{"}{"\n"}
            <em className="blue">  const </em><em className="yellow">details</em> = {"{"}{"\n"}
            <em className="green">    duration: </em><em className="orange">"2020"</em>,{"\n"}
            <em className="green">    location: </em><em className="orange">"Guadalajara, Jalisco"</em>,{"\n"}
            <em className="green">    role: </em><em className="orange">"Full-Stack Developer Jr"</em>,{"\n"}
            <em className="green">    achievements: </em>[{"\n"}
              {"    "}<em className="orange">"Maintained government systems for seamless operations."</em>,{"\n"}
              {"    "}<em className="orange">"Developed new features to accommodate client use cases."</em>,{"\n"}
            ]{"\n"}
            {"}"};{"\n"}
            <em className="fuschia">  return </em><em className="blue">details</em>;{"\n"}
            {"}"}
          </pre>
        </Card>
      </Cards>
    </Page>
  );
}

export default Experience;
