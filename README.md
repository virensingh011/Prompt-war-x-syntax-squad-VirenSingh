# Agent Trio: AI Event Planner

A web app where three AI agents plan an event together and try to break each other's work. You enter the event type, date, budget and number of guests. You get a schedule, a budget split and a checklist that has already been attacked and fixed.

Built for the PromptWars x Syntax Squad challenge "The Agent Trio".

## The three agents

| Agent | Job | How it works |
|---|---|---|
| Mastermind | Breaks the task into steps and assigns them | Sets the strategy and 3 priorities |
| Workhorse | Completes each step | Drafts schedule, budget split and checklist, then fixes what is sent back |
| Devil's Advocate | Checks for mistakes and risks, sends work back | Code checks plus a model critique, up to 3 rounds |

```
Brief -> Mastermind -> Workhorse (draft) -> Devil's Advocate
                            ^                     |
                            |---- fix issues -----|   (up to 3 rounds)
                                                  v
                         Approved plan + stress test + risks
```

## What makes it different

1. **Stress test.** After approval, the plan is attacked with 5 what-if scenarios: guests +20%, budget -10%, caterer cancels (replacement costs 25% more), event runs 45 minutes over, and the date moves to 3 days from now. Each scenario shows pass or fail and a ready fallback.
2. **See what the review changed.** A panel lists what the Devil's Advocate caught, what Workhorse fixed, and which budget lines moved between Draft 1 and the final plan.
3. **Live re-check.** Edit any budget amount or start time. The Devil's Advocate re-checks immediately and the stress test re-runs.
4. **Works with no setup.** Built-in agents run in the browser. Optionally connect a real LLM through the included Cloudflare Worker. If the AI call fails, the app falls back to the built-in agents.
5. **Ready to use.** Print, copy as text, or add the schedule to your calendar (.ics).

## Run it

Open `index.html` in a browser. No build step, no API key.

### Optional: real LLM agents

1. `npm i -g wrangler`, then in this folder: `wrangler deploy worker.js --name agent-trio --compatibility-date 2026-01-01`
2. `wrangler secret put ANTHROPIC_API_KEY`
3. Paste the Worker URL into "Connect your own AI" in the app.

### Deploy

It is one static folder. Drag it into Netlify Drop, or push it to GitHub Pages or Cloudflare Pages.

## Prompts

All three agent prompts are in [PROMPTS.md](PROMPTS.md) and are also shown inside the app under "How the agents are prompted".

## Honest limitations

- The built-in agents use templates for 4 event types (college fest, workshop, birthday, corporate). Real LLM mode handles any event.
- Prices and per-guest minimums are rough Indian averages, not live quotes.
- Plans are not saved between visits. Use Print or Copy.
