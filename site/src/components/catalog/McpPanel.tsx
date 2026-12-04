import catalog from "../../data/catalog.json";
import type { Catalog } from "../../data/types";
import { ExternalIcon } from "../Icons";
import { PanelStatus } from "./CatalogUI";

const data = catalog as Catalog;
const local = data.mcpServers.filter((server) => server.type === "local").length;
const remote = data.mcpServers.filter((server) => server.type === "remote").length;

export function McpPanel() {
  return (
    <div className="mcp-panel">
      <div className="mcp-summary">
        <div>
          <span>Registered by the installer</span>
          <p>
            Local processes and remote endpoints are translated into each host's own MCP format.
            Optional servers can be left out.
          </p>
        </div>
        <div className="mcp-summary-counts">
          <span>
            <b>{local}</b> local
          </span>
          <span>
            <b>{remote}</b> remote
          </span>
        </div>
      </div>

      <div className="catalog-scroll mcp-grid">
        {data.mcpServers.map((server) => (
          <article className="mcp-card" key={server.name}>
            <div className="mcp-card-top">
              <span className={`type-badge type-${server.type}`}>{server.type}</span>
              {server.optional && <span className="optional-badge">optional</span>}
            </div>
            <h3>{server.title}</h3>
            <code>{server.name}</code>
            {server.type === "remote" && server.detail ? (
              <a className="mcp-detail" href={server.detail} target="_blank" rel="noreferrer">
                {server.detail}
                <ExternalIcon />
              </a>
            ) : (
              <p className="mcp-detail">{server.detail}</p>
            )}
            {server.notes && <p className="mcp-note">{server.notes}</p>}
          </article>
        ))}
      </div>

      <PanelStatus left={`${data.stats.mcp} servers in the manifest`} right="mcp/servers.json" />
    </div>
  );
}
