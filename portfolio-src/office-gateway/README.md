# My Company — event gateway candidate
Scoped candidate for the existing portfolio Work project, not a second production service.

- Public GET returns a frozen, curated seven-public-release evidence snapshot; never claims agent presence. Public URLs are the only evidence links.
- Private GET/POST fail closed unless separate reader and per-department writer tokens are configured by an authorized host. Schema accepts only fixed enums, timestamps, UUID and monotonic sequence. Extra fields denied with generic error. TTL expiration => UNKNOWN, including no events on process restart.
- No native event adapter has been connected. Authenticated synthetic local tests do not establish that actual agents are currently executing. Event source authenticity, token provisioning/rotation, rate limits, payload limits, durable ordering/replay protection, workload isolation, deployment, browser client integration and independent load tests remain required before production. Existing public portfolio must not expose private API secrets or events.
- Use only a redacted public historical snapshot in the portfolio release. Private live UI should be on an authenticated origin using a server-side adapter; actual Codex hooks/Agents SDK or LangGraph custom events must emit allowlisted metadata without prompts, paths or traces.
- Test: python test_gateway.py. Dependencies observed: Python 3.12.16; FastAPI 0.141.1; Pydantic 2.13.4; HTTPX 0.28.1. Not packaged for production.
