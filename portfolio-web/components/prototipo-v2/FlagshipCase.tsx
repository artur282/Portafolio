import type { Locale } from "@/content/types";
import { FLAGSHIP_CASE } from "@/content/flagship";
import { DossierIcon } from "./DossierIcon";

export function FlagshipCase({ locale }: { locale: Locale }) {
  const data = FLAGSHIP_CASE[locale];

  return (
    <section className="p2-flagship" id="p2-flagship" aria-labelledby="p2-flagship-title">
      <header className="p2-flagship-head">
        <div className="p2-flagship-heading">
          <p className="p2-kicker">{data.kicker}</p>
          <h3 id="p2-flagship-title">{data.title}</h3>
          <p className="p2-flagship-lead">{data.lead}</p>
        </div>
        <ul className="p2-flagship-meta">
          {data.meta.map((item) => (
            <li key={item} className="p2-mono">{item}</li>
          ))}
        </ul>
      </header>

      <div className="p2-flagship-grid">
        <div className="p2-flagship-col">
          <article className="p2-flagship-block">
            <h4>{data.problem.title}</h4>
            <p>{data.problem.body}</p>
          </article>

          <article className="p2-flagship-block">
            <h4>{data.constraints.title}</h4>
            <ul className="p2-flagship-list">
              {data.constraints.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="p2-flagship-block">
            <h4>{data.options.title}</h4>
            <div className="p2-flagship-options">
              {data.options.items.map((option) => (
                <div
                  key={option.name}
                  className={`p2-flagship-option${option.chosen ? " is-chosen" : ""}`}
                >
                  <div className="p2-flagship-option-head">
                    <strong>{option.name}</strong>
                    <span className="p2-flagship-verdict p2-mono">{option.verdict}</span>
                  </div>
                  <p>{option.body}</p>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="p2-flagship-col">
          <article className="p2-flagship-block p2-flagship-block--decision">
            <h4>{data.decision.title}</h4>
            <p>{data.decision.body}</p>
          </article>

          <article className="p2-flagship-block">
            <h4>{data.outcome.title}</h4>
            <p>{data.outcome.intro}</p>
            <ul className="p2-flagship-list">
              {data.outcome.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="p2-flagship-block p2-flagship-block--change">
            <h4>{data.change.title}</h4>
            <p>{data.change.body}</p>
          </article>
        </div>
      </div>

      <div className="p2-flagship-proof">
        <header className="p2-flagship-proof-head">
          <h4>{data.proof.title}</h4>
          <p>{data.proof.note}</p>
        </header>

        <div className="p2-flagship-proof-grid">
          <div className="p2-flagship-proof-items">
            {data.proof.items.map((item) => (
              <a
                key={item.label}
                className="p2-flagship-proof-item"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                <strong>{item.value}</strong>
                <span>{item.label}</span>
                <small>{item.detail}</small>
                <DossierIcon name="external" size={12} />
              </a>
            ))}
          </div>

          <div className="p2-flagship-repro">
            <span className="p2-label">{data.proof.commandsTitle}</span>
            <pre className="p2-flagship-commands"><code>{data.proof.commands.join("\n")}</code></pre>
            <div className="p2-flagship-links">
              <a className="p2-text-link" href="https://github.com/artur282/fin" target="_blank" rel="noreferrer">
                {data.proof.repoLabel} <DossierIcon name="external" size={12} />
              </a>
              <a className="p2-text-link" href="https://github.com/artur282/fin#readme" target="_blank" rel="noreferrer">
                {data.proof.readmeLabel} <DossierIcon name="external" size={12} />
              </a>
              <a className="p2-text-link" href="https://github.com/artur282/fin/releases/latest" target="_blank" rel="noreferrer">
                {data.proof.releaseLabel} <DossierIcon name="external" size={12} />
              </a>
              <a className="p2-text-link" href="https://github.com/artur282/fin/actions/workflows/ci.yml" target="_blank" rel="noreferrer">
                {data.proof.ciLabel} <DossierIcon name="external" size={12} />
              </a>
              <a className="p2-text-link" href="#note-fin-sync">
                {data.proof.syncNoteLabel} <DossierIcon name="arrowRight" size={12} />
              </a>
              <a className="p2-text-link" href="#note-fin-hybrid-search">
                {data.proof.hybridNoteLabel} <DossierIcon name="arrowRight" size={12} />
              </a>
              <a className="p2-text-link" href="#p2-project-fin">
                {data.proof.architectureLabel} <DossierIcon name="arrowRight" size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
