import { Card, Cards, Hero, Page } from "./PageShell.tsx";
import { Code, Comment, Keyword, Name, Prop, Str } from "../../../utils/Syntax.tsx";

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
        <Card title="martial-arts.css" fold>
          <Code>
            <Comment>/* Martial Arts */</Comment>{"\n"}
            <Name>#martial-arts</Name> {"{"}{"\n"}
            {"  "}<Prop>disipline:</Prop> Taekwondo;{"\n"}
            {"  "}<Prop>belt-color:</Prop> <Str>#</Str><Keyword>000000</Keyword>;{"\n"}
            {"  "}<Prop>skills:</Prop> Discipline, Focus, Perseverance, Respect, Fitness;{"\n"}
            {"}"}
          </Code>
        </Card>
        <Card title="gaming.css" fold>
          <Code>
            <Comment>/* Gaming */</Comment>{"\n"}
            <Name>#gamming</Name> {"{"}{"\n"}
            {"  "}<Prop>group-video-games:</Prop> <Str>"Co-op adventures and competitive matches with friends"</Str>;{"\n"}
            {"  "}<Prop>indie-solo-games:</Prop> <Str>"Creative, story-driven indie games"</Str>;{"\n"}
            {"  "}<Prop>board-games:</Prop> <Str>"Strategy and social dynamics in tabletop games"</Str>;{"\n"}
            {"}"}
          </Code>
        </Card>
        <Card title="tech-exploration.css" fold>
          <Code>
            <Comment>/* Tech Exploration */</Comment>{"\n"}
            <Name>#tech-exploration</Name> {"{"}{"\n"}
            {"  "}<Prop>description:</Prop> <Str>"Always experimenting with new technologies, frameworks, and gadgets"</Str>;{"\n"}
            {"  "}<Prop>traits:</Prop> Curiosity, Innovation, Adaptability;{"\n"}
            {"}"}
          </Code>
        </Card>
        <Card title="summary.css" fold>
          <Code>
            <Comment>/* Hobbies Summary */</Comment>{"\n"}
            <Name>.hobbies-summary::after</Name> {"{"}{"\n"}
            {"  "}<Prop>content:</Prop> <Str>"Martial Arts, Gaming, Tech Exploration - Always active and exploring!"</Str>;{"\n"}
            {"  "}<Prop>display:</Prop> block;{"\n"}
            {"  "}<Prop>font-weight:</Prop> bold;{"\n"}
            {"  "}<Prop>margin-top:</Prop> 20px;{"\n"}
            {"}"}
          </Code>
        </Card>
      </Cards>
    </Page>
  );
}

export default Hobbies;
