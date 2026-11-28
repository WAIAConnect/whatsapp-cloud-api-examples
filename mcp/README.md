# WAIA Connect MCP for Claude, ChatGPT, Cursor and VS Code

The WAIA Connect MCP server (Model Context Protocol) gives your AI assistant access to your Connect account to **manage it**: it sees how your numbers are doing, explains what is failing, sets up webhooks and templates **with your confirmation**, and writes the integration code for you. **It never reads your messages.** Included in every plan and in the free trial.

Server address:

```
https://api.waiaconnect.com/mcp/admin
```

| Client | How |
|---|---|
| Claude | [`claude.md`](claude.md): Settings → Connectors → Add custom connector |
| ChatGPT | [`chatgpt.md`](chatgpt.md): Settings → Apps → developer mode → Create app (OAuth) |
| Cursor | Settings → Tools & MCP → New MCP Server, paste [`cursor-mcp.json`](cursor-mcp.json), then **Connect** |
| VS Code | "MCP: Open User Configuration", paste [`vscode-mcp.json`](vscode-mcp.json), then **Start** |

You sign in with Google (OAuth); no API key goes in these files. A reseller's end customers don't get access.

Docs: [MCP](https://waiaconnect.com/en/docs/mcp) · [Use Connect from your AI](https://waiaconnect.com/en/guides/use-connect-from-your-ai)
