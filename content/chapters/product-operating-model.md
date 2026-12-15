---
title: The product operating model as your shared context layer
deck: "The operating model is what produces your context. That context is the shared layer both humans and agents work from, so nobody invents and nobody assumes. Hallucination and assuming are the same thing."
order: 2
slug: product-operating-model
status: live
author: Sebastian Krumhausen
date: 2026-09-16
updated: 2026-12-15
---

## Start with the operating model, not the tool

Every team that has tried to bolt AI onto its existing process has hit the same wall. The tool arrives. The prompts get written. And nothing compounds, because there is no shared state for the agents to read from or write back into. The agents are smart and the team is not getting smarter.

The operating model comes first. The operating model is the way the team decides what to work on, who composes around it, what evidence closes it, and where the learning goes. When that is designed well, it produces a context layer: a typed, accumulating record of what the team has bet on, killed, and learned. That context layer is what both humans and agents work from. It is the thing that stops anyone, human or agent, from inventing a fact the team already knows or assuming a conclusion the team already tested.

Once the unit of committed choice is a first-class node, everything downstream changes. What follows is the mechanism.

## The 2026 moat pitch

Every AI product pitched in 2026 makes one of two moat claims. The first is the model: a specific fine-tuned foundation model that does the thing better than the general one. The second is the agent team: a set of specialist agents wired together into a workflow that competitors have not built yet.

Both are wrong.

The model is not a moat. The next Claude ships and the fine-tune is obsolete. The next open-weights release lands and yesterday's differentiation is a public commit.

The agent team is not a moat either. Someone with a weekend and a decent MCP layer can clone a "growth expert agent" or a "compliance reviewer agent" and get 80% of the value on their first pass.

If neither the model nor the agent team is a moat, what is?

## What actually accumulates

The moat is the typed accumulated context of a real product team over years.

Which bets they opened, which they killed, which shipped and which quietly rotted. Which hypotheses got invalidated by which pieces of evidence. Which loops ran autonomously and got promoted; which ones got demoted after regressing. Which close conditions were met; which were revised because the world moved. Which customer segments turned out to be actually different from adjacent ones. Which pricing conversations mapped to which offers.

That set of decisions and their evidence is the substrate. An agent cast on top of that substrate, pulling from the context layer, writing back into it, is dramatically more useful than the same agent cast on top of nothing. Not because the agent is smarter. Because the context is thicker.

A company using an AI-native operating model for three years has that context accumulating in a typed graph. A competitor cloning their UI on day one has zero. That is the moat. Not the interface. Not the agents. The context layer underneath.

## What "typed" means, and why it matters

The context layer is not a doc-graph. It is not a ticket-graph. It is not a general-purpose enterprise knowledge graph either. The differentiator is not that a graph exists; plenty of tools have graphs. The differentiator is what type of thing the graph stores as first-class primitives.

The load-bearing primitives are the unit-of-committed-work primitives: the bet, the insight, the close condition, the outcome. A bet is a unit of committed work with a testable close condition and an owner. An insight is an observation with evidence and a source. A close condition is the falsifiable claim that decides whether the bet was won or lost. An outcome is what the bet returned: accepted, rejected, revised, killed, still running.

A ticket system does not hold these. A Jira epic to story to subtask is a task-decomposition graph, not a bets-and-evidence graph. It stores who is doing what in what order, not the unit of committed choice. A doc tool is different, because the tool is not the limit. Pages that link to each other with no type on the link store prose, and prose is what you write once and nobody updates. The same tool with typed links and evidence attached can hold a work-graph.

Once the unit of committed choice is a first-class node, everything downstream changes. Agents pull from a specific bet's evidence, not from a corpus. Reviewers see which past bets an argument has already been made against. New hires read the context layer and understand not just what the team is doing, but what it chose not to do and why. The killed bets are as valuable as the shipped ones. Arguably more, because they are the evidence for pattern recognition.

## Agents on top of the context layer, not the context layer on top of agents

Agents are the interface. They are the thing you talk to, the thing that generates first drafts, the thing that runs the [loops](/run-it-as-loops-not-projects/). But they are cast on top of the context layer, not the other way around.

This is the inversion of the RAG-only school, which treats the model plus retrieval as the whole system. Retrieval-augmented generation from an unstructured corpus is fine for question-answering; it is insufficient for accumulated decision-making, because there is no typed schema to reason over. A vector search over three years of docs returns the docs closest to your query, not the bets closest to your problem. Those are different queries with different answers.

The pragmatic middle path, bolt an agent-memory SDK onto whatever work-graph you already have, inherits the shape of the graph it bolts onto. If the graph underneath is doc-shaped or ticket-shaped, the agent memory ends up doc-shaped or ticket-shaped. The unit of committed work still is not first-class. The moat still is not the moat.

## Set it up: one graph

You need one place where you save and link what you learn. A graph, a repository, a set of linked pages. It can be Notion or something like it. The tool matters less than two things. Strategic context, insights and opportunities sit together in it. And every link says what it is.

A typed link says what it is. This insight supports that opportunity. This opportunity was reviewed against that strategic context. A link that only says "related" is how a graph turns back into a pile of pages.

Start with insights. An insight is an observation with a source: a customer said this, a call showed that, a competitor did this. Some are noise: one person mentioned it once, or it points away from where you are going. Throw noise out, and write down that you did, so nobody finds it again and wonders.

What is left is signal. Signal is an insight that holds up, usually because sources that do not know each other point the same way. Many mentions alone do not make signal.

Group the signal into themes, and the themes into opportunities. An opportunity is a customer problem worth solving. It is not a feature. Keep few of them on purpose. If you hold a long list, you are not choosing.

Then review each opportunity against your strategic context. Any opportunity can be argued for, and your strategic context is what you argue against.

Because it all sits in one graph, every opportunity traces back to the evidence behind it, and forward to the bet it became.

In this chapter the context layer is the whole graph: everything the team has bet on, killed and learned. Strategic context is the part of it that is your written strategy, and it is the yardstick.

## The framework: four steps

1. **Strategic context.** Your written strategy. Your vision, who you serve and how much each type of customer counts, the beliefs you depend on, what is in focus now. It answers: what matters to us? Only a person changes it.
2. **Insights.** Sourced observations about customers and the market. Noise is discarded, signal is kept and grouped. It answers: what are we hearing?
3. **Opportunities.** Customer problems, grouped from signal, kept few, reviewed against the strategic context. It answers: what is worth solving?
4. **Bets.** A shaped commitment with a time box, one owner and a close condition. It answers: what do we commit to?

Strategic context is the yardstick for the other three. Each step feeds the next, and bets send what they learn back into the insights and the strategic context.

Agents can do the reading and the grouping. A person decides what the strategy is, and a person decides which opportunity becomes a bet.

In our own setup an opportunity is a bet in its earliest status, so steps three and four are one object at two points in time. As a way of thinking, keep them apart. Decide what is worth solving before you decide what to commit to.

## Run it every week

Let the reading run all the time, and review once a week. Look at what changed: which insights turned into signal, which opportunities still hold up against your strategic context, and whether one deserves a bet with an owner.

Inside Maskin we call a loop like this a flow. The rest of this site says loop.

## From insight to outcome

The primitives assemble into a shape any team that has run continuous discovery will recognise, but the ownership moves.

Business context lives in the wiki the operating model produces: a living record of what the team has bet on, killed, and learned, read by every human and every agent before they answer. Not a page written once and left to rot. Not a pile of pages with untyped links either. The wiki is what the accumulated evidence looks like when every item has a type and every link says what it is, rather than prose someone has to remember to update.

Observations enter as insights. An insight is a typed observation with evidence attached: a customer said this, the funnel did this, the win-loss log said that. Insights accumulate. When enough of them cluster on the same shape of problem, the operating model has an opportunity.

The opportunity is not its own object. It is a bet before it is a bet: the earliest state a bet takes, when the problem is named and the evidence is still being weighed. Giving opportunity its own artefact would fork it from the thing it becomes, so the team ends up maintaining a discovery document and a delivery document for one call. Instead the bet opens as the opportunity and graduates to shape when it earns it. Same object, earlier status. A whiteboard photographed at an offsite is still replaced, but by a bet, not a brief.

The team ranks bets against other bets, argues with them, weighs them against the evidence strength attached to them, promotes or parks them. The opportunity does not get its own ranking ritual; it is a bet the team has not yet committed resources to.

When an opportunity earns the right to shape, the team enumerates candidate solutions. Not one. Multiple. Each one a sketch with an approach and a cost, sitting side by side so the chosen solution ships against its rejected alternatives, not against a blank page. The chosen candidate becomes the shape of the bet.

Then real work commits. Here the operating model earns its keep: the tasks the bet decomposes into go, primarily, to specialist agents. Humans do not manage a Jira board of subtasks. They own the definition and the review: the opportunity at the front, the outcome at the end. Task management, the ceremony that ate the last era's PM week, has no place in this loop because there is no scarce human specialist to synchronise. Agents pick up tasks, escalate when they need direction, and file outcomes back into the graph.

Every outcome, won or lost, writes back into the wiki as evidence the next opportunity inherits. Not on a schedule. Not because a quarter ended. Continuously, by construction.

## What this rules out

- **The ticket-graph.** Epics, stories, subtasks. Coordination overhead in graph form. Fine for tracking who is doing what; wrong for accumulating what the team has learned.
- **The untyped doc-graph.** Pages linked by backlinks and tags, with no type on the link and no evidence attached. Fine for reference material. Wrong for decisions with evidence.
- **The general-purpose enterprise knowledge graph.** Powerful, but shaped for arbitrary reasoning over arbitrary domains. The work-graph needs less abstraction and more opinion about what a bet is and what an outcome is.
- **RAG over unstructured corpora as the whole system.** Useful for retrieval; insufficient as the substrate for committed choice.
- **"Agents as the product."** If the agent is the thing the customer buys, the customer's evidence goes into the agent's context window and vanishes when the session ends. Nothing compounds. No moat forms.

## On a Monday

You open a bet. The context layer already knows the last four bets in the same neighbourhood: which ones shipped, which ones died, what killed them. The agent drafts an argument for why this one is different; it cites the previous evidence and flags what is actually novel. You either accept the frame or rewrite it, but you are not starting from a blank page.

You close a bet. Won or lost, the outcome writes back into the context layer with its evidence. Six months later, when someone opens an adjacent bet, the context layer surfaces this one automatically. The learning compounds without anyone having to remember.

That is what the moat feels like from the inside. Not a feature. Not a screen. A slow accumulation of typed context that makes every next decision cheaper, and every next hallucination less likely.

**Artifact:** the context map.

---

## References

- **Building on.** Ted Nelson's Xanadu (1965). Douglas Engelbart, Augmenting Human Intellect (1962). Semantic Web (RDF, OWL, SPARQL). Palantir Foundry Ontology. Neo4j and Cypher. Zachman Enterprise Architecture (1987).
- **Inverting.** The RAG-only school: retrieval-augmented generation from unstructured corpora treats the model plus retrieval as the whole system; this chapter inverts by asserting the typed work-graph is the substrate and the model is the interface.
- **Rejecting outright.** The ticket-graph (Jira epic to story to subtask). The untyped doc-graph (wiki trees, backlinks and tags with no types). "The AI is the moat" positioning.
- **Adjacent reading.** Foundation Capital, Context Graphs (Dec 2025). Modern Relay, Branchable Operational Graph (May 2026). Forrester, Build Meaning Before Machines (Evelson, Jun 2026). Ravi Mehta on multiplayer AI and shared team-level context.
- **Load-bearing to the rest of the site.** [Ch5](/two-moments/) uses the context layer as the state autonomous loops read from and write back into. [Ch6](/run-it-as-loops-not-projects/) uses it as the shared substrate that keeps human direction and agent detection coherent over time.
