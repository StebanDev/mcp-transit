# MCP Public Transit Intelligence

An **MCP (Model Context Protocol) server** that exposes real-time public transportation data as **structured, validated, and decision-oriented tools** for Large Language Models (LLMs).

This project demonstrates how to safely integrate external transit APIs with LLMs using MCP, focusing on:

- Tool discovery and registration
- Strong input validation
- Clear error semantics (not just HTTP 500s)
- Human-centric, decision-support outputs
- Separation of data access and reasoning

The goal is **not** to replace LLM reasoning, but to provide reliable, well-scoped context that LLMs can reason over.

---

## Why this project exists

LLMs are good at reasoning, but **bad at guessing real-world data**.

Public transportation is a perfect example:

- Arrival times change constantly
- APIs have rate limits and failure modes
- Data often includes uncertainty

This MCP server acts as a **trust boundary** between LLMs and real-world transit systems.

Instead of letting models scrape APIs or hallucinate, we:

- Expose explicit tools
- Enforce schemas
- Return structured data with uncertainty
- Let the model decide what to do next

---

## Architecture overview

LLM (Claude Desktop)
│
│ MCP (stdio)
▼
MCP Server (NestJS)
│
│ HTTP / SDK
▼
Public Transit APIs

### Key principles

- **MCP over HTTP APIs**: LLMs never call transit APIs directly
- **Tools, not endpoints**: Business meaning > REST semantics
- **Validation first**: Invalid inputs are rejected early
- **Errors are data**: Rate limits and failures are part of the contract

---

## Current tools

### `get_next_arrival`

Returns the next arrival time for a given bus and stop.

**Input**

```json
{
  "route": "506",
  "stop": "1234"
}
```

**Output**

```json
{
  "route": "506",
  "stop": "1234",
  "nextBusMinutes": 3,
  "followingBusMinutes": 12,
  "reliability": "high"
}
```

### `should_wait_for_bus`

Decides whether to wait for the bus or walk

**Input**

```json
{
  "route": "506",
  "stop": "1234",
  "maxWaitMinutes": 10
}
```

**Output**

```json
{
  "decision": "wait",
  "reason": "The bus arrives in 4 minutes",
  "confidence": 0.85
}
```

This tool intentionally includes uncertainty (reliability) so LLMs can reason instead of blindly trusting the data.

---

## Tech stack

- Node.js / TypeScript
- NestJS (modular architecture, DI)
- Model Context Protocol (MCP)
- Zod for schema validation
- StdioServerTransport for LLM integration

---

## Running locally

### Install dependencies

```bash
npm install
```

### Start the MCP server

```bash
npm run start
```

### Using with Claude Desktop

Example `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "public-transit": {
      "command": "node",
      "args": ["dist/mcp-server.js"]
    }
  }
}
```

After restarting Claude Desktop, the tools will be auto-discovered.

---

## Example prompts

- Should I wait for bus 506 at stop 1234?
- If the next bus arrives in more than 15 minutes, suggest an alternative.
- I have a meeting in 10 minutes. Is waiting for bus 506 a good idea?

These prompts intentionally mix human context with real-world data.

---

## Design philosophy

- LLMs make decisions
- MCP provides facts
- APIs provide signals, not truth

If you hard-code decisions in the backend, you limit the model.
If you provide raw APIs to the model, you create unsafe systems.

This project aims for the middle ground.

---

## Future ideas

- Multi-route comparisons
- Historical reliability scoring
- Support for additional mobility providers

---

## Disclaimer

This project may use mock or demo transit data depending on configuration.
It is intended for learning, experimentation, and architectural exploration, not production use.

---

## License

MIT
