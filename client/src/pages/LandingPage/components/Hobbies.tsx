import { Card, Cards, Hero, Page } from "./PageShell.tsx";

function Hobbies() {
  return (
    <Page>
      <Hero
        file="hobbies.css"
        title="Hobbies"
        subtitle="Always active and exploring!"
        chips={["Martial Arts", "Gaming", "Tech Exploration"]}
      />
      <Cards>
        <Card title="martial-arts.css">
          <pre className="code">
            <em className="grey">/* Martial Arts */</em>{"\n"}
            <em className="green">#martial-arts</em> {"{"}{"\n"}
            {"  "}<em className="yellow">disipline:</em> Taekwondo;{"\n"}
            {"  "}<em className="yellow">belt-color:</em> <em className="orange">#</em><em className="blue">000000</em>;{"\n"}
            {"  "}<em className="yellow">skills:</em> Discipline, Focus, Perseverance, Respect, Fitness;{"\n"}
            {"}"}
          </pre>
        </Card>
        <Card title="gaming.css">
          <pre className="code">
            <em className="grey">/* Gaming */</em>{"\n"}
            <em className="green">#gamming</em> {"{"}{"\n"}
            {"  "}<em className="yellow">group-video-games:</em> <em className="orange">"Co-op adventures and competitive matches with friends"</em>;{"\n"}
            {"  "}<em className="yellow">indie-solo-games:</em> <em className="orange">"Creative, story-driven indie games"</em>;{"\n"}
            {"  "}<em className="yellow">board-games:</em> <em className="orange">"Strategy and social dynamics in tabletop games"</em>;{"\n"}
            {"}"}
          </pre>
        </Card>
        <Card title="tech-exploration.css">
          <pre className="code">
            <em className="grey">/* Tech Exploration */</em>{"\n"}
            <em className="green">#tech-exploration</em> {"{"}{"\n"}
            {"  "}<em className="yellow">description:</em> <em className="orange">"Always experimenting with new technologies, frameworks, and gadgets"</em>;{"\n"}
            {"  "}<em className="yellow">traits:</em> Curiosity, Innovation, Adaptability;{"\n"}
            {"}"}
          </pre>
        </Card>
        <Card title="summary.css">
          <pre className="code">
            <em className="grey">/* Hobbies Summary */</em>{"\n"}
            <em className="green">.hobbies-summary::after</em> {"{"}{"\n"}
            {"  "}<em className="yellow">content:</em> <em className="orange">"Martial Arts, Gaming, Tech Exploration - Always active and exploring!"</em>;{"\n"}
            {"  "}<em className="yellow">display:</em> block;{"\n"}
            {"  "}<em className="yellow">font-weight:</em> bold;{"\n"}
            {"  "}<em className="yellow">margin-top:</em> 20px;{"\n"}
            {"}"}
          </pre>
        </Card>
      </Cards>
    </Page>
  );
}

export default Hobbies;
