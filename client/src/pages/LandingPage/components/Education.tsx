import { Card, Cards, Hero, Page } from "./PageShell.tsx";
import { Accent, Code, Comment, Keyword, Name, Str } from "../../../utils/Syntax.tsx";

function Education() {
  return (
    <Page>
      <Hero
        file="education.sql"
        title="Education"
        subtitle="Computational Systems Engineering — ITESO, Guadalajara."
        chips={["2015 – 2020", "ITESO"]}
      />
      <Cards>
        <Card title="schema.sql" fold>
          <Code>
            <Comment>-- Education Schema</Comment>{"\n"}
            <Keyword>CREATE TABLE </Keyword><Name>Education </Name>({"\n"}
            {"  "}id <Keyword>SERIAL PRIMARY KEY</Keyword>,{"\n"}
            {"  "}degree <Keyword>VARCHAR</Keyword>(<Accent>255</Accent>) <Keyword>NOT NULL</Keyword>,{"\n"}
            {"  "}institution <Keyword>VARCHAR</Keyword>(<Accent>255</Accent>) <Keyword>NOT NULL</Keyword>,{"\n"}
            {"  "}duration <Keyword>VARCHAR</Keyword>(<Accent>50</Accent>) <Keyword>NOT NULL</Keyword>,{"\n"}
            {"  "}location <Keyword>VARCHAR</Keyword>(<Accent>255</Accent>) <Keyword>NOT NULL</Keyword>{"\n"}
            );
          </Code>
        </Card>
        <Card title="insert.sql" fold>
          <Code>
            <Comment>-- Insert Education Data</Comment>{"\n"}
            <Keyword>INSERT INTO </Keyword><Name>Education</Name> (degree, institution, duration, location){"\n"}
            <Keyword>VALUES </Keyword>({"\n"}
            {"  "}<Str>'Computational Systems Engineering'</Str>,{"\n"}
            {"  "}<Str>'Instituto Tecnológico y de Estudios Superiores de Occidente (ITESO)'</Str>,{"\n"}
            {"  "}<Str>'2015 – 2020'</Str>,{"\n"}
            {"  "}<Str>'Guadalajara, Jalisco'</Str>{"\n"}
            );
          </Code>
        </Card>
        <Card title="query.sql" tag="1 row">
          <Code>
            <Comment>-- Query Education Data</Comment>{"\n"}
            <Keyword>SELECT </Keyword><Accent>*</Accent> <Keyword>FROM </Keyword><Name>Education</Name>;
          </Code>
        </Card>
      </Cards>
    </Page>
  );
}

export default Education;
