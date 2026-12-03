## 4. Official vendor tools

Some engine vendors ship their own agent skills or editor connections. When the session
**already has** one of these, split the work:

| Vendor tool in the session | Signals |
|----------------------------|---------|
| Unity's official skills or Unity agent plugin | skill names such as `unity-cli`, `unity-pipeline`, `create-2d-physics`, `initialize-ai-navigation`, or a `unity:` prefix |
| Roblox Studio agent plugin or Studio MCP | a `roblox-get-started` skill, Studio tools such as `list_roblox_studios` or `execute_luau`, a Studio `skill` tool |
| Epic's Unreal plugin | an `unreal-mcp` skill or Unreal editor tools |
| OpenAI's `game-studio` plugin | skills such as `game-studio`, `phaser-2d-game`, `three-webgl-game`, `react-three-fiber-game` |

- **Theirs:** live-editor actions — create or change scenes and assets, run, play-test,
  profile, capture — and topics we do not cover (for example Unity UI Toolkit, URP, IAP and
  Gaming Services; Roblox profiling and live configs; React Three Fiber).
- **Ours:** the verified patterns, version traps, ownership rules and the checks each skill ends
  with. Run our checks through their editor connection when it can.
- For browser games, do not load both `game-studio` and our web skills for the same subtask.
- **Never install** a vendor plugin, skill or MCP server for the user. If one would help, say what
  it is and let the user decide. Without one, use our skills alone and say which checks could
  not run.

