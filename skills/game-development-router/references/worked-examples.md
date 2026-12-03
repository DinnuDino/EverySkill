## Worked examples

| Request | Detected engine | Skills loaded (in order) |
|---------|-----------------|--------------------------|
| "add a double jump to my Godot player" | Godot (`project.godot`) | `godot-2d-movement` → `platformer` |
| "my jump feels laggy, add coyote time" (Phaser) | Phaser (`package.json`) | `phaser-arcade-physics` → `platformer` |
| "make an inventory for my Unity RPG" | Unity (`Assets/`+`ProjectSettings/`) | `unity-scriptableobjects` → `rpg` → `save-systems` |
| "my Rigidbody2D falls through the floor" | Unity | `unity-physics` (2D reference) → `physics-tuning` if it tunnels |
| "enemy should use EQS to find cover" | Unreal (`*.uproject`) | `unreal-behavior-trees` |
| "add an inventory to my proprietary C++ RPG" | existing custom engine | custom-engine reference → `rpg` + `save-systems`; bind data/UI to verified project APIs |
| "build a 2D puzzle in Go with Ebitengine" | Ebitengine (named; later `go.mod`) | `ebitengine-game` → `puzzle` |
| "add player movement to my Defold game" | Defold (`game.project`) | `defold-core` → `input-systems` |
| "exploiters spam my sword remote" | Roblox (`*.project.json` / place file) | `roblox-networking` → `roblox-luau` |
| "rebirths in my Roblox simulator take forever" | Roblox | `roblox-luau` → `roblox-simulator-economy` → `roblox-networking` |
| "procedural dungeon roguelike in Godot" | Godot | `godot-tilemap` → `procedural-gen` → `roguelike` |
| "run my GDScript tests in GitHub Actions" | Godot | `godot-gdscript-headless-testing` |
| "how do I design save slots with migration?" | (none) | `save-systems` only |
| "publish my game on itch with butler" | (any/none) | `itch-publish` only |
| "I want to make a game but don't know what to use" | unknown → ask, default Godot | router asks once; then e.g. `godot-nodes-scenes` |
| "my Unity game drops to 30 FPS, optimize it" | Unity | `performance-optimization` (profile first) → engine skill |
| "make a cohesive pixel-art player and enemy set" | (detected engine) | `create-game-assets` → relevant engine import/rendering skill |

