import { BasePlugin, PluginManifest, PluginTool } from "@phantasy/core";

export class UgamesUomokPlugin extends BasePlugin {
  readonly name = "games-omok";
  readonly version = "1.0.0";

  getManifest(): PluginManifest {
    return {
      name: this.name,
      version: this.version,
      description: "games-omok plugin for Phantasy",
      author: "Phantasy",
      license: "BUSL-1.1",
      repository: "https://github.com/phantasy-bot/plugin-games-omok",
    };
  }

  getTools(): PluginTool[] {
    return [];
  }

  async initialize(): Promise<void> {
    console.log("[UgamesUomokPlugin] Initialized");
  }
}

export default UgamesUomokPlugin;
