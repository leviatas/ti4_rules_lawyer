import { HERO_UNLOCK, factions } from '../data/factions.js';
import { rules } from '../data/rules.js';
import { technologies } from '../data/technologies.js';
import { twilight } from '../data/twilight.js';
import type { Faction, RuleChapter, Technology, TwilightContent } from '../types.js';
import { enTwilight } from './en.twilight.js';
import { itTwilight } from './it.twilight.js';
import { enFactions } from './en.factions.js';
import { enRules } from './en.rules.js';
import { itFactions } from './it.factions.js';
import { enTechs } from './en.techs.js';
import { itRules } from './it.rules.js';
import { itTechs } from './it.techs.js';
import type { FactionsTranslation, RulesTranslation, TechsTranslation, TwilightTranslation } from './types.js';

// Idiomas del contenido. El castellano es la base; para sumar uno nuevo, crear
// <lang>.rules.ts, <lang>.factions.ts y <lang>.techs.ts, agregarlo acá y en client/src/i18n.ts.

export const LANGS = ['es', 'en', 'it'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';

type Translation = { rules: RulesTranslation; factions: FactionsTranslation; techs: TechsTranslation; twilight: TwilightTranslation };

const TRANSLATIONS: Record<Exclude<Lang, 'es'>, Translation> = {
  en: { rules: enRules, factions: enFactions, techs: enTechs, twilight: enTwilight },
  it: { rules: itRules, factions: itFactions, techs: itTechs, twilight: itTwilight },
};

export function parseLang(value: unknown): Lang {
  return LANGS.includes(value as Lang) ? (value as Lang) : DEFAULT_LANG;
}

function translateRules(t: RulesTranslation): RuleChapter[] {
  return rules.map((chapter) => {
    const ct = t.chapters[chapter.id];
    return {
      ...chapter,
      title: ct?.title ?? chapter.title,
      ...(chapter.intro ? { intro: ct?.intro ?? chapter.intro } : {}),
      steps: chapter.steps.map((step) => {
        const st = t.steps[step.id];
        if (!st) return step;
        return {
          ...step,
          title: st.title,
          text: st.text,
          ...(step.variant && st.variant ? { variant: { ...step.variant, text: st.variant } } : {}),
        };
      }),
    };
  });
}

function translateFactions(t: FactionsTranslation): Faction[] {
  return factions.map((faction) => ({
    ...faction,
    abilities: faction.abilities.map((ability) => {
      const at = t.abilities[ability.id];
      if (!at) return ability;
      const unlock = ability.unlock === HERO_UNLOCK ? t.heroUnlock : at.unlock ?? ability.unlock;
      return {
        ...ability,
        name: at.name ?? ability.name,
        text: at.text,
        ...(unlock ? { unlock } : {}),
        ...(ability.notes ? { notes: { ...ability.notes, ...at.notes } } : {}),
      };
    }),
  }));
}

function translateTechs(t: TechsTranslation): Technology[] {
  return technologies.map((tech) => {
    const tt = t[tech.id];
    if (!tt) return tech;
    return {
      ...tech,
      text: tt.text,
      ...(tech.notes ? { notes: { ...tech.notes, ...tt.notes } } : {}),
      ...(tech.variant && tt.variantText ? { variant: { ...tech.variant, text: tt.variantText } } : {}),
    };
  });
}

function translateTwilight(t: TwilightTranslation): TwilightContent {
  return {
    ...twilight,
    abilities: twilight.abilities.map((a) => ({ ...a, text: t.abilities[a.id] ?? a.text })),
    genomes: twilight.genomes.map((g) => ({ ...g, text: t.genomes[g.id] ?? g.text })),
    units: twilight.units.map((u) => ({ ...u, text: t.units[u.id] ?? u.text })),
    kings: twilight.kings.map((k) => ({
      ...k,
      flagship: { ...k.flagship, text: t.kings[k.id]?.flagship ?? k.flagship.text },
      mech: { ...k.mech, text: t.kings[k.id]?.mech ?? k.mech.text },
    })),
  };
}

type Content = { rules: RuleChapter[]; factions: Faction[]; technologies: Technology[]; twilight: TwilightContent };

// Se arma una vez por idioma al arrancar: el contenido es estático.
const content = new Map<Lang, Content>([
  ['es', { rules, factions, technologies, twilight }],
  ...Object.entries(TRANSLATIONS).map(
    ([lang, t]) =>
      [
        lang as Lang,
        {
          rules: translateRules(t.rules),
          factions: translateFactions(t.factions),
          technologies: translateTechs(t.techs),
          twilight: translateTwilight(t.twilight),
        },
      ] as const,
  ),
]);

export function contentFor(lang: Lang) {
  return content.get(lang)!;
}

/** Cada idioma tiene que traducir todos los textos y nada que no exista. */
export function validateTranslations(): string[] {
  const errors: string[] = [];
  const chapterIds = new Set(rules.map((c) => c.id));
  const steps = new Map(rules.flatMap((c) => c.steps.map((s) => [s.id, s] as const)));
  const abilities = new Map(factions.flatMap((f) => f.abilities.map((a) => [a.id, a] as const)));

  for (const [lang, t] of Object.entries(TRANSLATIONS)) {
    for (const chapter of rules) {
      const ct = t.rules.chapters[chapter.id];
      if (!ct) errors.push(`[${lang}] falta el capítulo ${chapter.id}`);
      else if (chapter.intro && !ct.intro) errors.push(`[${lang}] falta la intro del capítulo ${chapter.id}`);
    }
    for (const id of Object.keys(t.rules.chapters)) if (!chapterIds.has(id)) errors.push(`[${lang}] capítulo de más: ${id}`);

    for (const [id, step] of steps) {
      const st = t.rules.steps[id];
      if (!st) errors.push(`[${lang}] falta el paso ${id}`);
      else {
        if (st.text.length !== step.text.length) errors.push(`[${lang}] ${id} tiene ${st.text.length} párrafos y la base ${step.text.length}`);
        if (step.variant && st.variant?.length !== step.variant.text.length) errors.push(`[${lang}] ${id}: falta la variante o no tiene los mismos párrafos`);
        if (!step.variant && st.variant) errors.push(`[${lang}] ${id} tiene una variante de más`);
      }
    }
    for (const id of Object.keys(t.rules.steps)) if (!steps.has(id)) errors.push(`[${lang}] paso de más: ${id}`);

    for (const [id, ability] of abilities) {
      const at = t.factions.abilities[id];
      if (!at) {
        errors.push(`[${lang}] falta la habilidad ${id}`);
        continue;
      }
      if (ability.unlock && ability.unlock !== HERO_UNLOCK && !at.unlock) errors.push(`[${lang}] ${id} no tiene unlock`);
      for (const ref of Object.keys(ability.notes ?? {})) {
        if (!at.notes?.[ref]) errors.push(`[${lang}] ${id} no tiene la nota de ${ref}`);
      }
      for (const ref of Object.keys(at.notes ?? {})) {
        if (!ability.notes?.[ref]) errors.push(`[${lang}] ${id} tiene una nota de más: ${ref}`);
      }
    }
    for (const id of Object.keys(t.factions.abilities)) if (!abilities.has(id)) errors.push(`[${lang}] habilidad de más: ${id}`);

    const techs = new Map(technologies.map((tech) => [tech.id, tech] as const));
    for (const [id, tech] of techs) {
      const tt = t.techs[id];
      if (!tt) {
        errors.push(`[${lang}] falta la technology ${id}`);
        continue;
      }
      if (tech.variant && !tt.variantText) errors.push(`[${lang}] ${id} no tiene variantText`);
      if (!tech.variant && tt.variantText) errors.push(`[${lang}] ${id} tiene variantText de más`);
      for (const ref of Object.keys(tech.notes ?? {})) if (!tt.notes?.[ref]) errors.push(`[${lang}] ${id} no tiene la nota de ${ref}`);
    }
    for (const id of Object.keys(t.techs)) if (!techs.has(id)) errors.push(`[${lang}] technology de más: ${id}`);

    const groups = [
      ['ability', twilight.abilities, t.twilight.abilities],
      ['genome', twilight.genomes, t.twilight.genomes],
      ['unit', twilight.units, t.twilight.units],
      ['king', twilight.kings, t.twilight.kings],
    ] as const;
    for (const [kind, list, tr] of groups) {
      const ids = new Set(list.map((x) => x.id));
      for (const id of ids) if (!tr[id]) errors.push(`[${lang}] Twilight's Fall: falta ${kind} ${id}`);
      for (const id of Object.keys(tr)) if (!ids.has(id)) errors.push(`[${lang}] Twilight's Fall: ${kind} de más ${id}`);
    }
  }
  return errors;
}
