import { Link } from "react-router-dom";
import { Card, Cards, Hero, Page } from "./PageShell.tsx";

function NotFound() {
  return (
    <Page>
      <Hero
        file="page_not_found.md"
        title="404: page_not_found"
        subtitle="Oops! It looks like you’ve stumbled into the void."
        chips={["Full-Stack Developer", "can help"]}
      />
      <Cards>
        <Card title="what-happened.log" tag="error" tone="warn">
          <div className="prose">
            <p>Don’t worry, I’m a <em className="blue">Full-Stack Developer</em>. I can help! Here’s what might have happened:</p>
            <p>
              - The page you’re looking for got lost in the cloud.<br />
              - A rogue semicolon broke the link.<br />
              - The backend ate your <em className="blue">request</em> (<em className="green">it does that sometimes</em>).
            </p>
          </div>
        </Card>
        <Card title="next-steps.sh">
          <div className="prose">
            <p>
              While I debug this issue, why not check out my work? I build chatbots, web apps, and mobile solutions that
              never return <em className="fuschia">404</em>.
            </p>
          </div>
          <pre className="code">
            <Link to="/" className="blue">[about]</Link>{"\n"}
            <em className="blue">console</em>.<em className="blue">log</em>(<em className="orange">"Error: Page not found. But Jesus is on it! 🛠️"</em>)
          </pre>
        </Card>
      </Cards>
    </Page>
  );
}

export default NotFound;
