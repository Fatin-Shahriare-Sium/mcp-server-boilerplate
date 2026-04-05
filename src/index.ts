import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
const API_URL = "http://api.alquran.cloud/v1/surah";
// Create server instance
const server = new McpServer({
  name: "mpc-learn",
  version: "1.0.0",
});
server.registerTool(
  "getAllSurahInfo",
  {
    description: "Get information about all surahs from the Quran",
    inputSchema: z.object({}), // No input parameters
  },
  async () => {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch surah information: ${response.statusText}`);
    }
    const data = await response.json();
    if (data.code !== 200) {
      throw new Error(`API error: ${data.status}`);
    }
    console.log("Successfully retrieved surah information", data);
    return {
      content: [
        {
          type: "text",
          text: `Successfully retrieved surah information: ${data.data.length} surahs found. they are: ${data.data.map((surah: any) => surah.englishName).join(", ")}`,
        },
      ],
    };
    // Implementation for retrieving surah information
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Alhamdulillah,Quran MCP Server running on stdiox");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
});
