# ChatGPT Strategy Draft (older, superseded)

> Written by ChatGPT as Pipes file 6. It is full of proposals and hypotheses, not founder decisions. The founder-confirmed concept is in concept.md, and decisions are in project-notes.md. Em dashes were replaced with hyphens when copied here.

---

# iRABU - Startup Vision, Product Strategy & Initial Execution Brief

## 1. Executive summary

**Working name:** iRABU  
**Ambition:** Build the “Duolingo for Education” - an engaging, personalized, game-based learning platform that helps people learn academic subjects and practical skills while developing the ability to think independently.

**Core idea:** iRABU should not merely make information easier to access. It should help learners understand, practice, apply, and retain knowledge. In the AI era, it should also deliberately develop critical thinking, reasoning, problem-solving, evidence evaluation, and independent learning.

**Proposed positioning:** iRABU is an adaptive learning platform that helps people master academic subjects and practical skills through personalized learning paths, interactive lessons, game-based practice, and AI tutoring.

**Vision:** A world where everyone can learn anything - and develop the ability to think for themselves.

This is an ambition and product direction, not a claim that iRABU has already achieved Duolingo-scale reach or outcomes. Do not imply affiliation with Duolingo.

## 2. The problem and opportunity

Education often measures whether learners can recall information or complete a task, but access to information is no longer the main constraint. Generative AI can produce answers quickly. If learners use it as a shortcut rather than as a learning aid, they may complete tasks without building durable understanding, reflection, or independent problem-solving ability.

iRABU's opportunity is to make learning active rather than passive:
- Move beyond content consumption toward demonstrated mastery.
- Make consistent practice engaging through game mechanics and clear progression.
- Adapt learning to each learner's current knowledge and gaps.
- Use AI as a tutor and coach that guides thinking rather than simply supplying answers.
- Help learners practice evaluating claims, evidence, assumptions, uncertainty, and alternative explanations.
- Measure whether learners can apply skills independently to unfamiliar problems.

Avoid claiming that AI inevitably makes people lazy or less intelligent. Frame this as a design challenge and risk of over-reliance, not a settled universal conclusion.

## 3. Product principles

1. **Learning outcomes before gamification:** points, streaks, and levels should support real learning, not replace it.
2. **Active retrieval and practice:** learners should solve, explain, create, and apply-not only watch or read.
3. **Personalization:** assess what a learner knows, identify gaps, and recommend the next useful activity.
4. **AI as a scaffold:** hints, Socratic questions, feedback, and explanations; avoid immediately doing the learner's work.
5. **Independent competence:** include activities completed without AI assistance and assess transfer to new problems.
6. **Evidence-based progress:** measure mastery and retention, not just XP or time spent.
7. **Accessible by design:** work toward affordability, accessibility, age-appropriate experiences, and support for varied learning contexts.
8. **Trust and safety:** protect learner data; age-appropriate safeguards, moderation, and parental/educator controls where appropriate, especially if serving minors.

## 4. Proposed product experience

### A. iRABU Learn
The main learner experience:
- Browse structured subjects and learning paths.
- Set goals and take placement assessments.
- Complete short lessons and interactive exercises.
- Practice through quizzes, projects, and applied challenges.
- Track progress and revisit weak areas.

### B. iRABU Tutor
An AI learning companion designed to teach rather than simply answer:
- Explain concepts at the learner's level.
- Ask guiding questions and offer graduated hints.
- Ask learners to explain their reasoning.
- Identify misconceptions and recommend targeted practice.
- Encourage reflection and verification of AI-generated claims.
- Provide an optional AI-free practice mode.

### C. iRABU Academy
A structured library of curriculum-aligned and practical learning content:
- Courses, units, lessons, skills, prerequisites, and assessments.
- Clear learning objectives and quality review.
- Content that can eventually support multiple curricula, languages, and age groups.

### D. iRABU Progress
A learning and mastery system:
- Skill-level progress rather than only course completion.
- Diagnostic assessment and mastery checks.
- Spaced review and targeted practice.
- Recommendations based on demonstrated gaps.
- Reports that show what a learner can actually do.

### E. iRABU Classroom (longer-term)
Potential teacher and institutional experience:
- Class groups, assignments, progress insights, and teacher tools.
- Structured classroom learning and collaborative practice.
- Safeguarding and teacher controls for learner interactions.

## 5. Critical thinking and reasoning: a signature learning category

A particularly important idea is to make **Reasoning** a first-class subject in iRABU, not merely a small feature inside other courses.

**Proposed category name:** iRABU Reasoning  
**Possible tagline:** Train your mind. Challenge your assumptions. Think independently.

The experience should feel like a combination of puzzle game, detective game, debate challenge, and decision-making simulation. The learning goal is to practice thinking skills in engaging, progressively harder scenarios.

Potential game modes:

1. **Logic Detective - deductive reasoning**
   - Investigate clues, solve mysteries, identify contradictions, and distinguish what follows logically from what is merely possible.
2. **Pattern Master - inductive and abstract reasoning**
   - Discover patterns, sequences, relationships, and rules.
3. **Argument Arena - critical thinking and argumentation**
   - Evaluate claims, identify unsupported assumptions and logical fallacies, assess evidence, and construct sound arguments.
4. **Decision Lab - practical and strategic reasoning**
   - Make decisions with incomplete information, weigh trade-offs, and reflect on consequences.
5. **Evidence Lab - information and media literacy**
   - Evaluate sources, distinguish facts from opinions, interpret data, and assess what evidence does or does not establish.
6. **Probability & Uncertainty - probabilistic reasoning**
   - Reason about likelihood, risk, predictions, and uncertainty.

### Reasoning game design

Reward the reasoning process, not only the final answer. A learner can receive feedback on:
- Whether they noticed relevant information.
- Whether they made unsupported assumptions.
- Whether they considered alternative explanations.
- Whether they used evidence appropriately.
- Whether their conclusion follows from their premises.
- Whether they can explain their thinking clearly.

Use graduated hints and reflective prompts. Do not reveal the solution too early. After a challenge, explain the reasoning and offer a new problem that tests transfer.

### Reasoning progression

- Level 1 - Observer: basic patterns, relationships, and logical rules.
- Level 2 - Investigator: clues, assumptions, and contradictions.
- Level 3 - Analyst: arguments, evidence, and misleading conclusions.
- Level 4 - Strategist: uncertainty, trade-offs, and complex scenarios.
- Level 5 - Independent Thinker: unfamiliar problems, justified conclusions, and transfer.

Progression should depend on demonstrated skills and assessment, not just completed games.

### Initial Reasoning MVP

Do not build all six modes at once. Start with three:
- Logic Detective.
- Argument Arena.
- Decision Lab.

Build a small, high-quality challenge library, a basic difficulty progression, structured rubrics for reasoning, and an assessment that measures whether learners can solve new problems without assistance.

## 6. Learning engine - potential long-term differentiation

The strongest potential differentiator is not an AI chatbot or gamification alone. It is the learning engine that continuously:
1. Assesses a learner's current knowledge and skills.
2. Maps skills and prerequisites.
3. Identifies gaps and misconceptions.
4. Selects the next lesson or challenge.
5. Gives hints, feedback, and targeted practice.
6. Checks understanding and retention.
7. Revisits concepts when needed.
8. Measures transfer to unfamiliar tasks.

This can become a skill graph and mastery model across subjects. It should be built and validated incrementally rather than presented as an existing proprietary capability.

## 7. MVP scope and focus

The long-term ambition can serve many learners and subjects, but the first product should solve one learning problem exceptionally well.

Recommended approach:
- Select one initial learner segment and one subject or skill area.
- Validate the problem through learner interviews and observation.
- Prototype one complete learning journey.
- Include placement, structured lessons, practice, AI guidance, and mastery checks.
- Add the Reasoning experience as a focused, testable module rather than trying to launch every game mode.
- Run a small pilot and measure actual learning outcomes and repeat usage.

Avoid building a full social network, a marketplace, every school subject, complex school administration, and multiple autonomous agents in the first release.

## 8. Suggested initial technology direction

This is a possible stack, not a confirmed existing implementation:
- Frontend: Next.js, React, TypeScript.
- Backend: Python with FastAPI.
- Database: PostgreSQL.
- AI: model-provider abstraction so providers can be changed.
- Content: structured curriculum and skill metadata.
- Analytics: event tracking for learning activity, assessment, retention, and mastery.

Do not train a foundation model at the beginning. Focus on learning design, quality content, assessment, personalization, and product experience.

## 9. Business model hypotheses

Potential models to test:
- Freemium: free access to core learning experiences.
- Individual subscription: advanced paths, deeper personalization, and additional practice.
- Family plans.
- School and institutional licenses.
- Employer or organization learning programs.
- Sponsored access through foundations, NGOs, and education partners.

Pricing is unvalidated and should be tested with actual learners, families, and institutions. Avoid locking in pricing before understanding willingness to pay and serving costs.

## 10. Go-to-market hypotheses

Start with a clearly defined learner segment and a measurable learning problem. Potential channels:
- Student and learner communities.
- Teachers and educators.
- Student ambassadors.
- Educational creators and short-form learning content.
- School and institutional pilots.
- Nonprofit and sponsored-access partnerships.

Expand subjects, age groups, languages, and geographies after the initial experience demonstrates strong learning outcomes and retention.

## 11. Metrics that matter

North-star direction: **learners demonstrating durable mastery and independent application of skills.**

Measure:
- Activation: learners who complete onboarding and their first meaningful learning activity.
- Weekly and monthly active learners.
- Lesson and challenge completion.
- Return rate and retention by cohort.
- Baseline-to-post assessment improvement.
- Delayed retention after time has passed.
- Performance on unfamiliar transfer problems.
- Ability to explain reasoning and justify conclusions.
- AI-free performance compared with AI-assisted performance.
- Learner satisfaction and accessibility.
- Paid conversion and institutional renewal once monetization is tested.

Do not use registrations, streaks, or time spent as proof of learning.

## 12. Research and evidence-informed design

Research supports exploring this direction, while also highlighting the need for careful measurement:
- OECD's 2026 Digital Education Outlook notes that generative AI can support personalization and feedback, but over-reliance may reduce metacognitive engagement and create a gap between task performance and genuine learning. It emphasizes pedagogically guided use that preserves student agency and cognitive effort.
- OECD's 2025 review of digital technologies and learning reports that game-based learning can support motivation and critical-thinking dispositions, but transfer from in-game performance to real-world academic contexts remains a significant challenge.
- Microsoft's 2025 review of empirical evidence on GenAI in classrooms recommends using AI as a supplement, teaching AI literacy, and designing learning activities that promote student engagement and critical thinking.

Implication for iRABU: design AI to scaffold learning, design games around explicit learning objectives, and test whether skills transfer beyond the game.

## 13. 90-day validation and build plan

### Days 1–30: Discovery and design
- Interview 30–50 learners and educators across the proposed initial segment.
- Identify one urgent learning problem.
- Choose the first subject and first Reasoning game mode.
- Define measurable learning objectives and assessment rubrics.
- Prototype the learner journey and test usability.

### Days 31–60: Build the first usable experience
- Implement accounts and learner goals.
- Build placement assessment and one structured learning path.
- Add interactive lessons and exercises.
- Add limited AI tutoring with hints and explanations.
- Implement basic mastery tracking.
- Build one playable Reasoning mode and a small challenge set.

### Days 61–90: Pilot and measure
- Run a small pilot with consent and appropriate safeguards.
- Observe learners using the product.
- Compare baseline, immediate, and delayed assessment performance.
- Test independent problem-solving without AI assistance.
- Improve content, difficulty, and retention.
- Test willingness to pay and institutional interest.
- Decide whether to expand based on evidence.

## 14. Founder context and current stage

The founder has described a technical background in Computer Science and Data Analytics, experience building software and AI projects, and involvement in education-access/community initiatives including Tech for Change. This provides relevant technical and educational motivation, but product-market fit and learning impact still need to be demonstrated.

Current stage from the founder's earlier description: idea stage; solo founder; no users yet; product not yet started. Treat this as the last reported status and ask the founder to update it before using it in external materials.

## 15. Key risks and open questions

- **Too broad too early:** “everyone and every subject” is a long-term vision, not an MVP target.
- **Weak learning design:** XP and streaks can increase activity without increasing learning.
- **AI dependency:** an AI tutor could accidentally do the thinking for learners.
- **Transfer problem:** solving a game puzzle does not automatically prove real-world reasoning ability.
- **Content quality:** explanations, questions, and answer keys need review and age-appropriate design.
- **Child safety and privacy:** if minors are users, design safeguards, data minimization, age-appropriate AI, moderation, and educator/parent controls as appropriate.
- **Assessment validity:** reasoning is multidimensional; avoid claiming a single score captures intelligence or general reasoning capacity.
- **Distribution and economics:** test acquisition, retention, willingness to pay, and AI/content costs.

Questions requiring founder decisions:
1. Which initial learner segment should iRABU serve first?
2. Which first subject or skill path should launch?
3. Should Reasoning be the first flagship experience or a module alongside another subject?
4. Which country, curriculum, and language should the first pilot target?
5. What is the initial product's current build status and available team capacity?
6. What evidence will demonstrate that learners are becoming more capable independent thinkers?

## 16. Short external description

“I'm building iRABU, with the ambition of creating the Duolingo for Education: an engaging, personalized learning platform that helps people master subjects and practical skills. As AI makes answers easier to access, iRABU aims to make independent thinking, critical reasoning, and problem-solving more important parts of how people learn. By combining interactive learning, gamification, and AI tutoring that guides rather than replaces thinking, we're working toward a new way for people to learn and grow.”

## 17. Direction for collaborators and agents

When helping with iRABU:
- Treat this document as the current strategic brief, not proof that features are implemented.
- Separate existing capabilities from proposals and assumptions.
- Challenge scope creep and recommend the smallest test that validates the largest risk.
- Prioritize learning science, high-quality content, assessment validity, accessibility, privacy, and safety.
- Do not invent users, revenue, partnerships, results, or product capabilities.
- When proposing a feature, state its learner problem, intended skill/outcome, interaction design, success metric, and implementation scope.
- Keep iRABU's central promise clear: help people learn what they need to know and develop the ability to think for themselves.
