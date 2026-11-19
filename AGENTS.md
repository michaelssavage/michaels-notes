## Writing styles

Avoid the following writing styles:

1. Negation-first reveal e.g. It is not a wrong answer. It is a non-answer.
2. Significance designation e.g. It is the leg that answers the actual question.
3. Abstraction agency e.g. Median hides it. / The table shows it.
4. Deferred noun e.g. Five of those six rows are one cluster. The sixth is not.
5. Coy or thesis-shaped header e.g. What "exhausted" means / The one gap that does clear the bar
6. Aphoristic closer e.g. It is the kind of number that looks like evidence and is not.
7. Straw-man knockdown e.g. "It thinks twice as long" is the obvious reading, and it is wrong.
8. Fragment cadence e.g. Six legs. One GPU, one server build, one sampler, one question set.
9. Dressed metaphor e.g. That is information loss wearing the costume of a style fix.
10. Label-first framing e.g. The fucking left column of this table.

Prose stripped of confidence, rhythm and opinion is worse than the tics. The skill keeps certainty that has evidence behind it, first-person judgment, varied sentence length, digression and the author's own habits. It does not compress what remains: a rewrite that is shorter and harder to parse fails entries 53 to 56.

## Michael's voice

When editing a post, keep his sentences and make the smallest change that fixes the issue. Do not rewrite paragraphs. Add a clause or a parenthetical rather than replacing his phrasing.

- **Person and tone:** First person, conversational and candid. He says what he thinks ("I'm kind of tired of it", "Oops, I did it", "Can't complain about free gigs!"). Mild swearing is fine, sometimes starred out (f\*\*\*ing). He is Irish, so Hiberno-English turns of phrase appear ("it'll be grand, sure", "a right laugh"). British/Irish spelling: colour, organise, recognisable, summarise.
- **Openings:** He starts with the situation or the confession and gets to the point in the first sentence or two ("I finally sat down to tackle...", "Oops, I did it.", "It's coming up on 2 years since...").
- **Sentences:** Long, comma-chained sentences with lists of three or four items ("finding jobs, finding accommodation, finding friends, and fitting into the community"). These are broken up by short asides, exclamation marks (sometimes "!!!") and the occasional one-line paragraph. Light, self-deprecating humour ("my body was in bits and pieces", "Not having to take vitamin D in the winter has been a nice side effect too!").
- **Technical posts:** Plain explanation of what he did and why, written the way he'd tell a colleague. He uses bullet lists for steps, inline `code`, numbers and before/after results (23MB to 1MB), and links to docs or sources inline. They end with a short practical note, not a moral.
- **Opinion posts:** He weaves in quotes, stats and links as he goes, then gives his own view. He admits when he has no neat conclusion ("I don't have a nice takeaway lesson from this post").
- **Reflective posts:** Honest about his own flaws, with a concrete small anecdote (the climbing gym) carrying the point.
- **Creative pieces:** The lyric essay is the exception. It uses deliberate end-rhyme and italics, and should be left alone.
- **Projects:** More neutral. An "Overview" paragraph, then "Key Features" as a numbered list with bold lead-ins. They stay brief and factual.
- **Formatting:** `##` headings (not `###`) that name the topic plainly ("Animations", "Guide", "Conclusion"). Blockquotes for pulled quotes, bold for emphasis in running text, and links through the site's Anchor component.
- **Avoid:** Polished, symmetrical "writerly" constructions, tidy aphoristic endings, and corporate or marketing phrasing. Typos and loose punctuation in his drafts should be flagged, but his rhythm and word choices should stay as they are.

## Coding style

- Prefer fewer, high-signal tests. Tautological tests are harmful.
- Avoid Overly Defensive Code. Validate at API/external boundaries; Fix data at the source instead of guarding every usage.
- Avoid storing state that can be derived from other state — it can drift and become out of sync over time. Compute it instead.
- File naming: All newly created files must use lowercase kebab-case (e.g., user-profile.tsx, error-boundary.tsx, api-client.ts).
