import type { Interaction, RuleChapter } from '../types';
import { useI18n } from '../i18n';
import { normalize } from '../lib';
import { InteractionCallout } from './InteractionCallout';

interface Props {
  rules: RuleChapter[];
  interactions: Map<string, Interaction[]>;
  query: string;
  onlyInteractions: boolean;
}

export function RuleBook({ rules, interactions, query, onlyInteractions }: Props) {
  const { t } = useI18n();
  const q = normalize(query.trim());

  const chapters = rules
    .map((chapter) => ({
      ...chapter,
      steps: chapter.steps.filter((step) => {
        const hits = interactions.get(step.id) ?? [];
        if (onlyInteractions && hits.length === 0) return false;
        if (!q) return true;
        const haystack = [
          step.title,
          ...step.text,
          ...hits.flatMap((h) => [h.ability.name, h.ability.text, h.faction.shortName, h.note ?? '']),
        ];
        return haystack.some((t) => normalize(t).includes(q));
      }),
    }))
    .filter((chapter) => chapter.steps.length > 0);

  if (chapters.length === 0) {
    return <p className="empty">{t.rules.noMatch}</p>;
  }

  return (
    <div className="rulebook">
      {chapters.map((chapter) => (
        <section key={chapter.id} id={`chapter-${chapter.id}`} className="chapter">
          <h2>{chapter.title}</h2>
          {chapter.intro && <p className="chapter-intro">{chapter.intro}</p>}
          {chapter.steps.map((step) => {
            const hits = interactions.get(step.id) ?? [];
            return (
              <article key={step.id} id={step.id} className={`step${hits.length ? ' has-hits' : ''}`}>
                <h3>
                  {step.title}
                  {hits.length > 0 && <span className="hit-badge">{hits.length}</span>}
                </h3>
                {step.text.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {hits.length > 0 && (
                  <div className="callouts">
                    {hits.map((h) => (
                      <InteractionCallout key={h.ability.id} interaction={h} />
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </section>
      ))}
    </div>
  );
}
