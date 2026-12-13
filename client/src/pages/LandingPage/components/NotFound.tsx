import { Link } from "react-router-dom";
import { Card, Cards, Hero, Page } from "./PageShell.tsx";
import { Accent, Code, Keyword, Name, Prose, Str } from "../../../utils/Syntax.tsx";

function NotFound() {
  return (
    <Page>
      <Hero
        file="page_not_found.md"
        title="404: page_not_found"
        subtitle="This page doesn’t exist. Use the menu above or go back home."
        chips={["Full-Stack Developer", "can help"]}
      />
      <Cards>
        <Card title="what-happened.log" tag="error" tone="warn">
          <Prose>
            <p>Don’t worry, I’m a <Keyword>Full-Stack Developer</Keyword>. I can help! Here’s what might have happened:</p>
            <p>
              - The page you’re looking for got lost in the cloud.<br />
              - A rogue semicolon broke the link.<br />
              - The backend ate your <Keyword>request</Keyword> (<Name>it does that sometimes</Name>).
            </p>
          </Prose>
        </Card>
        <Card title="next-steps.sh">
          <Prose>
            <p>
              While I debug this issue, why not check out my work? I build chatbots, web apps, and mobile solutions that
              never return <Accent>404</Accent>.
            </p>
          </Prose>
          <Code>
            <Link to="/">[home]</Link>{"\n"}
            <Keyword>console</Keyword>.<Keyword>log</Keyword>(<Str>"Error: Page not found. But Jesus is on it! 🛠️"</Str>)
          </Code>
        </Card>
      </Cards>
    </Page>
  );
}

export default NotFound;
