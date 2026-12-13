import { Card, Cards, Hero, Page } from "./PageShell.tsx";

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
        <Card title="schema.sql" full>
          <pre className="code">
            <em className="grey">-- Education Schema</em>{"\n"}
            <em className="blue">CREATE TABLE </em><em className="green">Education </em>({"\n"}
            {"  "}id <em className="blue">SERIAL PRIMARY KEY</em>,{"\n"}
            {"  "}degree <em className="blue">VARCHAR</em>(<em className="fuschia">255</em>) <em className="blue">NOT NULL</em>,{"\n"}
            {"  "}institution <em className="blue">VARCHAR</em>(<em className="fuschia">255</em>) <em className="blue">NOT NULL</em>,{"\n"}
            {"  "}duration <em className="blue">VARCHAR</em>(<em className="fuschia">50</em>) <em className="blue">NOT NULL</em>,{"\n"}
            {"  "}location <em className="blue">VARCHAR</em>(<em className="fuschia">255</em>) <em className="blue">NOT NULL</em>{"\n"}
            );
          </pre>
        </Card>
        <Card title="insert.sql">
          <pre className="code">
            <em className="grey">-- Insert Education Data</em>{"\n"}
            <em className="blue">INSERT INTO </em><em className="green">Education</em> (degree, institution, duration, location){"\n"}
            <em className="blue">VALUES </em>({"\n"}
            {"  "}<em className="orange">'Computational Systems Engineering'</em>,{"\n"}
            {"  "}<em className="orange">'Instituto Tecnológico y de Estudios Superiores de Occidente (ITESO)'</em>,{"\n"}
            {"  "}<em className="orange">'2015 – 2020'</em>,{"\n"}
            {"  "}<em className="orange">'Guadalajara, Jalisco'</em>{"\n"}
            );
          </pre>
        </Card>
        <Card title="query.sql" tag="1 row">
          <pre className="code">
            <em className="grey">-- Query Education Data</em>{"\n"}
            <em className="blue">SELECT </em><em className="fuschia">*</em> <em className="blue">FROM </em><em className="green">Education</em>;
          </pre>
        </Card>
      </Cards>
    </Page>
  );
}

export default Education;
