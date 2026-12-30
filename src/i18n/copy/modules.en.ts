/**
 * English module copy, DERIVED from data/extensions.ts rather than restated.
 *
 * data/extensions.ts stays the single source of truth for English — it carries
 * the rules that shaped every one of these strings, and it's what a future
 * English edit will touch. This file only reshapes it into the locale-agnostic
 * ModuleCopy contract so the templates can read one shape for every language.
 *
 * If you're editing English words, edit data/extensions.ts. If you're adding a
 * language, copy modules.ru.ts — not this file.
 */
import { extensions } from '../../data/extensions';
import type { ModuleCopy } from './types';

/**
 * Alt text for the three homepage scene photos.
 *
 * Not derivable: the homepage tells a module's story over a photo chosen for
 * the story, which for calendar and assetus is NOT the module's own photo. The
 * page used to pass the module's photoAlt for both, so the birthday cake was
 * announced as "a couple at a kitchen whiteboard" and the bundle of old letters
 * as "a cluttered home garage". Scene pictures are illustrations, so every scene alt now differs from the module's own photo alt.
 */
const sceneAlts: Record<string, string> = {
  yardius:
    'At a front door, a neighbour hands back a borrowed screwdriver, a little sheepish; the woman holding the door smiles',
  calendar:
    'A young woman on a bus, a gift bag on her lap, holds up her phone with relief',
  assetus:
    'A man kneels by a broken washing machine beside a basket of wet laundry and holds up his phone, calm rather than annoyed',
};

export const modulesEn: Record<string, ModuleCopy> = Object.fromEntries(
  extensions.map((e) => [
    e.id,
    {
      plain: e.plain,
      name: e.name,
      lead: e.lead,
      problem: e.problem,
      stories: e.stories.map((s) => ({
        title: s.title,
        scene: s.scene,
        without: s.without,
        with: s.with,
      })),
      connections: Object.fromEntries(
        e.connections.map((c) => [c.id, c.because]),
      ),
      saves: { time: e.saves.time, money: e.saves.money },
      photoAlt: e.photo.alt,
      sceneAlt: sceneAlts[e.id],
      seoTitle: e.seoTitle,
      seoDescription: e.seoDescription,
    } satisfies ModuleCopy,
  ]),
);
