import { RoadmapNode, RoadmapEdge } from "../types";
import { getParents, getChildren } from "./dagCalculator";

/**
 * Escapes a text string for CSV compatibility (RFC 4180).
 * Wraps in quotes and escapes internal quotes.
 */
function escapeCsv(val: string): string {
  if (!val) return '""';
  const clean = val.replace(/"/g, '""');
  if (clean.includes(",") || clean.includes("\n") || clean.includes("\r") || clean.includes('"')) {
    return `"${clean}"`;
  }
  return `"${clean}"`;
}

/**
 * Resolves the assignee email based on stage responsibility and the user's mapped emails.
 */
export function resolveAssignee(responsibleStr: string, roleEmailMap: Record<string, string>): string {
  if (!responsibleStr) return "";
  const roles = responsibleStr.split(",").map(r => r.trim().toLowerCase());
  
  for (const role of roles) {
    // Try to find matching key in map
    for (const [key, email] of Object.entries(roleEmailMap)) {
      if (email.trim() && (role.includes(key.toLowerCase()) || key.toLowerCase().includes(role))) {
        return email.trim();
      }
    }
  }
  return "";
}

/**
 * Side label conversion in pure Russian words for consistency
 */
export function getSideTitleRussian(side: string): string {
  switch (side) {
    case "К": return "компания";
    case "В": return "вуз";
    case "ВК": default: return "совместно";
  }
}

/**
 * Generates the full multi-line Jira description for a stage
 */
export function generateJiraDescription(node: RoadmapNode, edges: RoadmapEdge[]): string {
  const parents = getParents(node.id, edges);
  const children = getChildren(node.id, edges);
  
  return `ОПИСАНИЕ ЭТАПА:
${node.description || "Описание не указано в исходном роадмапе."}

ХАРАКТЕРИСТИКИ:
- Длительность: ${node.duration}
- Ответственные: ${node.responsible}
- Сторона выполнения: ${getSideTitleRussian(node.side).toUpperCase()}

ДАННЫЕ:
- 📥 Входные ресурсы: ${node.input}
- 📤 Выходной результат: ${node.output}

DAG СВЯЗИ:
- Требуется завершить до старта: ${parents.length > 0 ? parents.map(id => `#${id}`).join(", ") : "Нет (стартовый)"}
- Разблокирует после завершения: ${children.length > 0 ? children.map(id => `#${id}`).join(", ") : "Нет (финальный)"}`;
}

/**
 * Exports the entire 18-step DAG roadmap as a downloadable Jira CSV file.
 */
export function triggerRoadmapCsvDownload(
  nodes: RoadmapNode[],
  edges: RoadmapEdge[],
  projectKey: string,
  epicName: string,
  roleEmailMap: Record<string, string>
) {
  const headers = [
    "Summary",
    "Issue Type",
    "Description",
    "Assignee",
    "Labels",
    "Epic Link",
    "Duration",
    "Responsible Side",
    "Input Data",
    "Output Data",
    "Blocks",
    "Depends On",
    "Roadmap Step ID"
  ];

  const csvRows: string[] = [headers.join(",")];

  nodes.forEach(node => {
    const parents = getParents(node.id, edges);
    const children = getChildren(node.id, edges);
    
    const summary = `#${node.id} ${node.title}`;
    const issueType = "Task";
    const description = generateJiraDescription(node, edges);
    const assignee = resolveAssignee(node.responsible, roleEmailMap);
    
    // Labels array
    const sideLabel = node.side === "К" ? "side-company" : node.side === "В" ? "side-university" : "side-joint";
    const labels = `roadmap-dpo,${sideLabel},step-${node.id}`;
    
    const blocksText = children.map(id => `#${id}`).join("; ");
    const dependsOnText = parents.map(id => `#${id}`).join("; ");

    const row = [
      escapeCsv(summary),
      escapeCsv(issueType),
      escapeCsv(description),
      escapeCsv(assignee),
      escapeCsv(labels),
      escapeCsv(epicName),
      escapeCsv(node.duration),
      escapeCsv(getSideTitleRussian(node.side)),
      escapeCsv(node.input),
      escapeCsv(node.output),
      escapeCsv(blocksText),
      escapeCsv(dependsOnText),
      escapeCsv(node.id)
    ];

    csvRows.push(row.join(","));
  });

  const csvString = csvRows.join("\n");
  const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${projectKey}_roadmap_launch_dpo.csv`);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Downloads a single task issue as a CSV file.
 */
export function triggerSingleTaskCsvDownload(
  node: RoadmapNode,
  edges: RoadmapEdge[],
  projectKey: string,
  epicName: string,
  roleEmailMap: Record<string, string>
) {
  const headers = [
    "Summary",
    "Issue Type",
    "Description",
    "Assignee",
    "Labels",
    "Epic Link",
    "Duration",
    "Responsible Side",
    "Input Data",
    "Output Data",
    "Blocks",
    "Depends On",
    "Roadmap Step ID"
  ];

  const csvRows: string[] = [headers.join(",")];

  const parents = getParents(node.id, edges);
  const children = getChildren(node.id, edges);
  
  const summary = `#${node.id} ${node.title}`;
  const issueType = "Task";
  const description = generateJiraDescription(node, edges);
  const assignee = resolveAssignee(node.responsible, roleEmailMap);
  
  const sideLabel = node.side === "К" ? "side-company" : node.side === "В" ? "side-university" : "side-joint";
  const labels = `roadmap-dpo,${sideLabel},step-${node.id}`;
  
  const blocksText = children.map(id => `#${id}`).join("; ");
  const dependsOnText = parents.map(id => `#${id}`).join("; ");

  const row = [
    escapeCsv(summary),
    escapeCsv(issueType),
    escapeCsv(description),
    escapeCsv(assignee),
    escapeCsv(labels),
    escapeCsv(epicName),
    escapeCsv(node.duration),
    escapeCsv(getSideTitleRussian(node.side)),
    escapeCsv(node.input),
    escapeCsv(node.output),
    escapeCsv(blocksText),
    escapeCsv(dependsOnText),
    escapeCsv(node.id)
  ];

  csvRows.push(row.join(","));

  const csvString = csvRows.join("\n");
  const blob = new Blob([new Uint8Array([0xEF, 0xBB, 0xBF]), csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${projectKey}_task_step_${node.id}.csv`);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
