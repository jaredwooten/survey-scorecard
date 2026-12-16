# Task: retire the scorecard spreadsheet

## Background

The Quality Analytics team builds a monthly unit scorecard in `docs/scorecard.xlsx`. It has outgrown a
spreadsheet, and we want to retire it. The app in this repo already lets you browse and add survey
responses, but it has no scorecard.

## What we'd like

Build the **Scorecard** page (`/scorecard.html`). For each unit and month, it should show what the
spreadsheet's Scorecard tab shows today:

- Number of responses (N)
- Top-box % for each of the five questions
- Composite score
- 3-month rolling composite
- Band

The analysts describe the measures like this:

- **Top-box %**: share of answered responses that scored 5.
- **Composite**: weighted average of the five top-box percentages.
- **3-month rolling**: the unit's composite averaged over the current and previous two months.
- **Band**: Excellent 85 and above, Good 75 to 84.9, Fair 65 to 74.9, Needs Attention below 65.

## How this session works

- This is a working session, not a test with a right answer. **Nobody is expected to finish.** We care more
  about how you approach the problem than about how much you get done.
- Use whatever tools you normally use, including AI assistants. Please think out loud as you go.
- Your interviewer is the stakeholder from the quality team. Ask them questions the way you would ask a
  colleague.
- Anything else in the repo is fair game to fix or improve if you think it should be, but use your
  judgment about priorities.
- Near the end, we'll ask you to walk us through where things stand and what you would do next.
