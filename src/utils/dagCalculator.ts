import { RoadmapNode, RoadmapEdge } from "../types";

/**
 * Checks for cycles and invalid node ids in the DAG.
 * Returns information about validation state.
 */
export interface DagValidationResult {
  isValid: boolean;
  errors: string[];
  totalNodes: number;
  totalEdges: number;
  hasCycles: boolean;
}

export function validateDag(nodes: RoadmapNode[], edges: RoadmapEdge[], levels: string[][]): DagValidationResult {
  const errors: string[] = [];
  const nodeIds = new Set(nodes.map(n => n.id));
  
  // 1. Verify all edges refer to existing nodes
  edges.forEach(([from, to], index) => {
    if (!nodeIds.has(from)) {
      errors.push(`Связь #${index + 1} ссылается на неизвестного родителя ID "${from}"`);
    }
    if (!nodeIds.has(to)) {
      errors.push(`Связь #${index + 1} ссылается на неизвестного потомка ID "${to}"`);
    }
  });

  // 2. Cycle detection using DFS
  const adjList = new Map<string, string[]>();
  nodes.forEach(n => adjList.set(n.id, []));
  edges.forEach(([from, to]) => {
    if (adjList.has(from)) {
      adjList.get(from)!.push(to);
    }
  });

  const visited = new Set<string>();
  const recStack = new Set<string>();
  let hasCycles = false;

  function dfs(nodeId: string): boolean {
    visited.add(nodeId);
    recStack.add(nodeId);

    const neighbors = adjList.get(nodeId) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) return true;
      } else if (recStack.has(neighbor)) {
        hasCycles = true;
        errors.push(`Обнаружен цикл в графе между узлами "${nodeId}" -> "${neighbor}"`);
        return true;
      }
    }

    recStack.delete(nodeId);
    return false;
  }

  nodes.forEach(node => {
    if (!visited.has(node.id)) {
      dfs(node.id);
    }
  });

  // 3. Level index sequence checking
  const levelByNodeId = new Map<string, number>();
  levels.forEach((level, index) => {
    level.forEach(id => {
      levelByNodeId.set(id, index);
    });
  });

  edges.forEach(([from, to]) => {
    const fromLevel = levelByNodeId.get(from);
    const toLevel = levelByNodeId.get(to);
    if (fromLevel !== undefined && toLevel !== undefined && fromLevel >= toLevel) {
      errors.push(
        `Нарушение уровней: родительский этап #${from} находится на уровне ${fromLevel + 1}, а дочерний этап #${to} на уровне ${toLevel + 1}`
      );
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
    totalNodes: nodes.length,
    totalEdges: edges.length,
    hasCycles
  };
}

/**
 * Given a node, finds all of its direct parents.
 */
export function getParents(nodeId: string, edges: RoadmapEdge[]): string[] {
  return edges.filter(([_, to]) => to === nodeId).map(([from]) => from);
}

/**
 * Given a node, finds all of its direct children.
 */
export function getChildren(nodeId: string, edges: RoadmapEdge[]): string[] {
  return edges.filter(([from]) => from === nodeId).map(([_, to]) => to);
}

/**
 * Recursively find all descendants of a node.
 * Useful when checking what will be un-completed if a parent is uncheck-marked.
 */
export function getAllDescendants(nodeId: string, edges: RoadmapEdge[]): Set<string> {
  const descendants = new Set<string>();
  const queue = [nodeId];
  
  while (queue.length > 0) {
    const current = queue.shift()!;
    const children = getChildren(current, edges);
    children.forEach(child => {
      if (!descendants.has(child)) {
        descendants.add(child);
        queue.push(child);
      }
    });
  }
  
  return descendants;
}
