# iRABu: Project Notes and Decisions

Last updated: 2026-12-17. Written by Claude from a conversation with the founder, William Frank Mahunda. Everything under "Decided" was said or chosen by William. Everything under "Suggestions" is a proposal and not a decision.

## Decided by the founder

- **Direction.** iRABu is now an education product, the "Duolingo for Education". The earlier idea, a platform where organizations build and deploy AI agents, is set aside because that market is crowded.
- **Why this one.** William lived through low-quality education himself, has taught young people (the Kajengwa Project in Zanzibar), and wants a clear niche with a better story.
- **Brands.** iRABu.com is the paid product for students, parents, and schools. iRABu.ngo is donor-funded and reaches kids who cannot pay. The long-term audience is everyone, not only one region.
- **First tracks.** Reasoning, mental math, and LeetCode-style coding. Reasoning first, then math.
- **Mental math.** William wants the math side built first for his friends who are preparing for quant-style interviews. He chose mental math as the first math format.
- **Coding track.** William wants it because he will use it daily himself.
- **Daily habit.** One question a day, with streaks, in the Duolingo style.
- **Scenarios.** Lessons should be full of real-life scenarios, because many people understand things better through a scenario.
- **Puzzle length.** A person should be able to commit to at least one month, so the content should cover at least three months. The first set is 90 daily reasoning puzzles.
- **Design.** Duolingo-like: a lesson path, short lessons, instant feedback, streaks, and animation.
- **Mascot.** Fikra, a raccoon. Fikra is a Swahili word for thought or idea. William picked a raccoon over a penguin.
- **Name.** Keep "iRABu" as the product name everywhere. This repo is called iRABu-learn only because of a naming conflict on GitHub.

## Open questions

- First age group. William has not chosen one. The first-test idea below assumed ages 12 to 15, which is only a suggestion.
- Who pays on the dot com side: parents, schools, or students.
- Whether to use agents inside the product later. For now, no separate agent platform.

## Suggestions (not decisions)

- Build a tiny test before a full platform: about 20 reasoning puzzles on a simple web page, tried by 10 to 20 students.
- Measure whether people come back and whether their reasoning improves. A better design is a baseline test, a follow-up with different but equivalent problems, and a delayed check, with an AI-free assessment.
- Start with one small audience and one format, then widen.
- Add coding practice only after reasoning and math have real users, because running and checking code is the hardest part to build.
- William wants this to be a company that could apply to Y Combinator. YC mostly funds evidence, so real users and results matter more than a large vision.

## Status of the content

The 90 puzzles in `daily-reasoning-puzzles.md` are a first draft written quickly. Days 2, 3, and 65 were corrected after review. The rest have not been independently checked. Test each puzzle with real people before shipping.

## Related repos and files

- Older iRABu work on GitHub: `William-franklyn/irabu.work` (the former agent-platform site). Do not use it to describe the current product.
- Pipes (the multi-agent workspace) holds the original briefs: file 6 (strategy draft) and file 7 (concept).
