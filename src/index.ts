import { BasePlugin, type PluginTool } from "@phantasy/agent/plugins";

export class GamesOmokPlugin extends BasePlugin {
  name = "games-omok";
  version = "2.0.0";
  description = "Omok/Gomoku game plugin for Phantasy companions.";

  protected displayName = "Games Omok";
  protected category = "games";
  protected tags = ["omok","gomoku","games","companion"];
  protected permissions = [];
  protected workspace = "character" as const;
  protected extensionKind = "behavior" as const;
  protected adminSurface =   {
    "tabId": "games-omok",
    "label": "Games Omok",
    "section": "character",
    "workspace": "character",
    "kind": "generic",
    "keywords": [
      "omok",
      "gomoku",
      "games",
      "companion"
    ]
  } as const;
  protected configSchema =   {
    "type": "object",
    "properties": {
      "enabled": {
        "type": "boolean",
        "default": true
      }
    }
  };

  getTools(): PluginTool[] {
    return [];
  }
}

export default GamesOmokPlugin;
