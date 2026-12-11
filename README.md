# AI Engineer

My notes, experiments, and projects from learning AI engineering.

I'm following the [AI Engineer Roadmap](site/roadmap/ai-engineer-roadmap.pdf) (by @backendlore): **160 concepts across 8 areas, learned in order**, with one project to build at the end of each area.

## Repository layout

I learn and practise on my Mac, and read on my iPad and phone. The `site/` folder is published as a read-only website; everything else stays here.

```
ai-engineer/
├── README.md        roadmap tracker (this file)
├── site/            read-only site, published to GitHub Pages
│   ├── index.html     dashboard: progress, latest lessons, reference
│   ├── lessons/       one folder per area (01-backend … 08-deployment)
│   ├── reference/     cheat sheets and glossary
│   ├── assets/        shared dark-mode styles and quiz widget
│   └── roadmap/       the roadmap PDF
├── learning/        the /teach skill's memory: mission, resources, learning records
├── projects/        the 8 "Build" projects, one folder each
└── playground/      small experiments, grouped by area
```

**Workflow:** run `/teach` on the Mac → practise in `projects/` or `playground/` → tick concepts below → merge `dev` into `main` and push → the site updates.

## How I'm using this roadmap

1. **Go in order.** Each area builds on the one before it. Agents need RAG, RAG needs LLM basics, and all of it needs a backend.
2. **Start with the ★ items.** The first three in every area unlock the rest, so learn them before moving down the list.
3. **Build before moving on.** Every area ends with one project. If I can build it, I've learned the area.
4. **Don't wait to finish.** I don't need all 160 to start building. Areas 1 to 3 are enough for a real project.
5. **Revisit with real problems.** Come back to this list when something breaks. That's when the concepts stick.

## Progress

| # | Area | Concepts | Project | Status |
|---|------|:--------:|---------|:------:|
| 01 | [Backend](#01-backend) | 0 / 20 | URL shortener + rate limiter + job queue | ⬜ |
| 02 | [LLM](#02-llm) | 0 / 20 | Streaming CLI chatbot with a token counter | ⬜ |
| 03 | [RAG](#03-rag) | 0 / 20 | Chat with your PDFs, with citations | ⬜ |
| 04 | [AI Agents](#04-ai-agents) | 0 / 20 | Agent that books a meeting via a calendar tool | ⬜ |
| 05 | [Evals](#05-evals) | 0 / 20 | 50-question eval set for your RAG app | ⬜ |
| 06 | [AI System Design](#06-ai-system-design) | 0 / 20 | Mini LLM gateway: router + cache + fallback | ⬜ |
| 07 | [AI Security](#07-ai-security) | 0 / 20 | Break your own agent, then guard it | ⬜ |
| 08 | [Deployment](#08-deployment) | 0 / 20 | Serve an open model, measure cost per 1K requests | ⬜ |

---

## 01. Backend

- [ ] ★ **HTTP & REST**: methods, status codes, resources: the language of APIs
- [ ] ★ **API design**: clear endpoints, versioning, pagination, error formats
- [ ] ★ **Auth: JWT / OAuth**: who the user is, and what they're allowed to do
- [ ] **Postgres**: the default database: tables, joins, constraints
- [ ] **Indexes**: make reads fast without scanning the whole table
- [ ] **Transactions**: all-or-nothing writes; isolation levels
- [ ] **Redis caching**: keep hot data in memory; handle invalidation
- [ ] **Rate limiting**: cap requests per user (token bucket, sliding window)
- [ ] **Message queues**: hand work to other services without waiting
- [ ] **Background jobs**: run slow work outside the request
- [ ] **Webhooks**: let other systems call you when something happens
- [ ] **Idempotency**: the same request twice gives the same result
- [ ] **Retries & backoff**: retry failures without hammering the server
- [ ] **Timeouts**: never wait forever on a dependency
- [ ] **WebSockets / SSE**: push data to the client live: the basis of streaming
- [ ] **Docker**: package your app so it runs the same everywhere
- [ ] **CI / CD**: test and deploy automatically on every change
- [ ] **Logging**: structured logs you can actually search
- [ ] **Metrics & alerts**: know it's broken before users tell you
- [ ] **Load balancing**: spread traffic across many servers

> **🛠 Build:** URL shortener + rate limiter + job queue
>
> **Done when:** I can build and deploy an API that survives retries and traffic spikes.

## 02. LLM

- [ ] ★ **Tokenization**: text becomes tokens; you pay and fit by tokens
- [ ] ★ **Transformers**: the architecture behind every modern LLM
- [ ] ★ **Self-attention**: how each token looks at every other token
- [ ] **Context window**: max tokens the model can see at once
- [ ] **KV cache**: reuses past attention work so generation is fast
- [ ] **Temperature & top-p**: control how random or focused the output is
- [ ] **System prompts**: hidden instructions that set role and rules
- [ ] **Few-shot prompting**: show examples so the model copies the pattern
- [ ] **Structured outputs**: force valid JSON that matches a schema
- [ ] **Function calling**: the model asks your code to run a function
- [ ] **Reasoning models**: models that think step by step before answering
- [ ] **Prompt caching**: reuse a long repeated prompt prefix: cheaper and faster
- [ ] **Token pricing**: input vs output token cost; estimate your bill
- [ ] **Hallucinations**: confident wrong answers, and why they happen
- [ ] **Multimodal input**: images, audio and PDFs as input
- [ ] **Streaming**: send tokens as they're generated
- [ ] **Fine-tune vs prompt**: when to change the model vs change the input
- [ ] **LoRA**: fine-tune cheaply by training small adapter weights
- [ ] **Quantization**: smaller numbers per weight: less memory, faster
- [ ] **Distillation**: train a small model to copy a big one

> **🛠 Build:** Streaming CLI chatbot with a token counter
>
> **Done when:** I can explain what happens between my prompt and the answer.

## 03. RAG

- [ ] ★ **Embeddings**: text as vectors, so similar meaning sits close
- [ ] ★ **Cosine similarity**: how close two vectors point
- [ ] ★ **Chunking**: split documents into pieces that retrieve well
- [ ] **Vector databases**: store vectors; find nearest neighbours fast
- [ ] **pgvector**: vector search inside Postgres
- [ ] **HNSW index**: graph index for fast approximate search
- [ ] **Metadata filters**: search only the right team, date or document
- [ ] **BM25**: classic keyword search; still strong
- [ ] **Hybrid search**: keyword + vector results combined
- [ ] **Reranking**: a second model reorders the top results
- [ ] **Query rewriting**: fix vague questions before searching
- [ ] **HyDE**: search with a fake answer instead of the question
- [ ] **Contextual retrieval**: add document context to each chunk before embedding
- [ ] **Parent-child chunks**: match small chunks, return their bigger parent
- [ ] **Document parsing**: tables, PDFs and scans into clean text
- [ ] **Citations**: show the source for every claim
- [ ] **GraphRAG**: retrieve over a graph of entities and links
- [ ] **Agentic RAG**: the agent decides what to search, and how many times
- [ ] **Recall@k**: did the right chunk appear in the top k?
- [ ] **MRR & nDCG**: how high the right result is ranked

> **🛠 Build:** Chat with your PDFs, with citations
>
> **Done when:** My bot answers from my documents and shows where it found it.

## 04. AI Agents

- [ ] ★ **Tool calling**: the model picks a tool and fills its arguments
- [ ] ★ **Agent loop**: think, act, observe, repeat until done
- [ ] ★ **ReAct**: interleave reasoning and actions
- [ ] **Planning**: break a goal into steps before acting
- [ ] **Reflection**: the agent reviews and fixes its own output
- [ ] **Short-term memory**: the conversation and scratchpad of this task
- [ ] **Long-term memory**: facts saved across sessions
- [ ] **MCP servers**: expose tools and data through the open MCP standard
- [ ] **MCP clients**: apps that connect to MCP servers
- [ ] **Context engineering**: decide exactly what goes into the context window
- [ ] **Context compaction**: summarise history to stay within limits
- [ ] **Multi-agent handoffs**: pass the task to a specialist agent
- [ ] **Orchestrator-worker**: one agent plans, others execute in parallel
- [ ] **State & checkpoints**: save progress; resume after failure
- [ ] **Human in the loop**: pause for approval before risky actions
- [ ] **Stop conditions**: max steps, budget, or a done signal
- [ ] **Error recovery**: handle tool failures without spiralling
- [ ] **Agent frameworks**: LangGraph, OpenAI Agents SDK, etc.
- [ ] **A2A protocol**: a standard for agents talking to other agents
- [ ] **Computer use**: agents that click and type in real UIs

> **🛠 Build:** Agent that books a meeting via a calendar tool
>
> **Done when:** My agent uses tools, keeps state, and stops at the right time.

## 05. Evals

- [ ] ★ **Golden datasets**: fixed questions with known good answers
- [ ] ★ **Error analysis**: read failures, group them, fix the top group
- [ ] ★ **LLM as a judge**: a model grades outputs against a rubric
- [ ] **Pairwise comparison**: which of two answers is better?
- [ ] **Rubric scoring**: score on clear criteria, not vibes
- [ ] **Faithfulness**: is the answer supported by the retrieved context?
- [ ] **Answer relevance**: does it actually answer the question?
- [ ] **Context precision**: how much of the retrieved text was useful
- [ ] **Context recall**: did retrieval find everything needed?
- [ ] **Tool-call accuracy**: right tool, right arguments
- [ ] **Trajectory evals**: judge the agent's whole path, not just the end
- [ ] **Regression suites**: old bugs must stay fixed
- [ ] **Evals in CI**: block a deploy when scores drop
- [ ] **Online evals**: score real production traffic
- [ ] **A/B tests**: compare versions on real users
- [ ] **User feedback**: thumbs, edits and retries as signals
- [ ] **Tracing**: see every step of a request
- [ ] **Prompt versioning**: track which prompt produced which result
- [ ] **Cost & latency evals**: quality per rupee and per second
- [ ] **Red-team evals**: attack your own system on purpose

> **🛠 Build:** 50-question eval set for your RAG app
>
> **Done when:** I can prove a change made my AI better, not just different.

## 06. AI System Design

- [ ] ★ **Model routing**: easy questions to small models, hard ones to big
- [ ] ★ **Fallbacks**: switch provider or model when one fails
- [ ] ★ **Semantic caching**: reuse answers for similar questions
- [ ] **Prefix caching**: reuse computation for shared prompt starts
- [ ] **Token budgets**: cap tokens per request, user and tenant
- [ ] **Streaming responses**: lower perceived latency
- [ ] **Time to first token**: the latency users actually feel
- [ ] **Throughput vs latency**: serve more users vs answer faster
- [ ] **LLM gateway**: one layer for keys, routing, limits and logs
- [ ] **Provider rate limits**: handle 429s: queue, retry, spread load
- [ ] **Batch inference**: cheaper offline processing in bulk
- [ ] **Async pipelines**: long AI jobs via queues, not open requests
- [ ] **Multi-tenancy**: isolate data and limits per customer
- [ ] **RAG vs fine-tuning**: knowledge goes in RAG, behaviour in fine-tuning
- [ ] **Context management**: what to keep, summarise or drop
- [ ] **Queue-based agents**: agents as workers pulling tasks
- [ ] **Idempotent tools**: safe to retry tool calls
- [ ] **Observability**: traces, logs and metrics for every call
- [ ] **Cost per request**: know what one answer costs you
- [ ] **Cost optimization**: cache, route, trim prompts, batch

> **🛠 Build:** Mini LLM gateway: router + cache + fallback
>
> **Done when:** I can design an AI feature for millions of users and explain the trade-offs.

## 07. AI Security

- [ ] ★ **Prompt injection**: user text that overrides your instructions
- [ ] ★ **Indirect injection**: attacks hidden in web pages, emails, docs
- [ ] ★ **Jailbreaks**: tricks to bypass safety rules
- [ ] **OWASP LLM Top 10**: the standard list of LLM app risks
- [ ] **Input guardrails**: classify and block bad input
- [ ] **Output validation**: check output before it is used or shown
- [ ] **PII redaction**: mask personal data in prompts and logs
- [ ] **Data leakage**: secrets or private data showing up in answers
- [ ] **Least-privilege tools**: give the agent the minimum access
- [ ] **Tool sandboxing**: run code and tools in isolation
- [ ] **Secrets management**: keys never in prompts or code
- [ ] **Agent authorization**: the agent acts with the user's permissions
- [ ] **Human approval**: a human confirms writes and payments
- [ ] **RAG access control**: users retrieve only documents they can see
- [ ] **MCP server trust**: vet third-party tools before connecting
- [ ] **Data poisoning**: bad data planted in training or retrieval
- [ ] **Content moderation**: filter harmful content
- [ ] **Audit logs**: who did what, when, via which tool
- [ ] **Abuse rate limits**: stop scraping and cost attacks
- [ ] **Red teaming**: structured attacks before launch

> **🛠 Build:** Break your own agent, then guard it
>
> **Done when:** I can name how my AI gets attacked and the layer that stops each one.

## 08. Deployment

- [ ] ★ **API vs self-hosting**: pay per token, or run your own GPUs
- [ ] ★ **vLLM**: popular open-source LLM serving engine
- [ ] ★ **Continuous batching**: add new requests to running batches
- [ ] **PagedAttention**: manages KV cache memory in pages (vLLM)
- [ ] **INT8 / 4-bit quant**: run bigger models on smaller GPUs
- [ ] **Local models (GGUF)**: run models on laptops (llama.cpp, Ollama)
- [ ] **GPU memory**: weights + KV cache decide what fits
- [ ] **GPU vs API cost**: break-even depends on volume
- [ ] **Autoscaling**: add or remove GPUs with load
- [ ] **Cold starts**: model load time when scaling from zero
- [ ] **Serverless inference**: pay per second, no idle GPUs
- [ ] **Speculative decoding**: a small model drafts, the big one verifies
- [ ] **Model versioning**: know which model served which answer
- [ ] **Canary releases**: ship a new model to a few users first
- [ ] **Shadow traffic**: test a new model on real traffic silently
- [ ] **Drift monitoring**: notice when quality or inputs change
- [ ] **Latency SLOs**: targets like p95 time to first token
- [ ] **Multi-region**: serve close to users; survive outages
- [ ] **Fallback providers**: a second provider ready to take traffic
- [ ] **Cost dashboards**: spend per feature, team and user

> **🛠 Build:** Serve an open model, measure cost per 1K requests
>
> **Done when:** I can choose API vs self-host with real numbers.
