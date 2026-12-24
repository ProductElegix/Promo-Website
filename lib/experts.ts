/**
 * Psychologists and other outside experts who write for the site or review its guides.
 * Each one gets a page under /authors and sits in the "Psychologists and experts" group on /authors.
 *
 * To add someone: put them in both lists below (same order, the English name first, it makes the slug),
 * then set `reviewer` on the guides they checked with the same name and credentials.
 * Only add a person who has agreed to be named and has actually reviewed or written something.
 */
import type { Author } from "@/lib/stories";
import type { Lang } from "@/lib/i18n";

export type Expert = Author & {
  /** what makes them qualified, shown under the name: degree, licence, association membership */
  credentials: string;
  /** what they work with, for the profile and Person.knowsAbout */
  specialties?: string[];
};

const EN: Expert[] = [];
const UK: Expert[] = [];

export const expertsOf = (lang: Lang): Expert[] => (lang === "uk" ? UK : EN);
