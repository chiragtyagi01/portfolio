import { writeFileSync, mkdirSync } from "node:fs";
import { getMapJSON } from "dotted-map";

const mapJsonString = getMapJSON({ height: 55, grid: "diagonal" });
mkdirSync("src/data", { recursive: true });
writeFileSync("src/data/world-map.json", mapJsonString, "utf-8");
console.log("Generated src/data/world-map.json");
