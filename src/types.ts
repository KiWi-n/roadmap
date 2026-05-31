export type RoadmapSide = "К" | "В" | "ВК";

export type RoadmapStatus = "blocked" | "available" | "in_progress" | "done";

export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  duration: string;
  responsible: string;
  side: RoadmapSide;
  icon: string;
  input: string;
  output: string;
}

export type RoadmapEdge = [string, string]; // [fromId, toId]

export interface RoadmapData {
  nodes: RoadmapNode[];
  edges: RoadmapEdge[];
  levels: string[][];
}

export type FeedbackFlowId = "all" | "flow-2024" | "flow-2025-2026";

export type FeedbackRecord = {
  timestamp: string;
  course: string;
  source: string;
  expectations: string;
  practicalValueScore: number;
  usefulTopics: string;
  leastInterestingTopics: string;
  contentSuggestions: string;
  teachingMethodsScore: number | null;
  teachingMethodsComment: string;
  scheduleComment: string;
  conditionsComment: string;
  processImprovement: string;
  overallSatisfaction: string;
  wouldRecommend: string;
  additionalComment: string;
};

