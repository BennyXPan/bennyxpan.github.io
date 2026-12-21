export interface Requirement {
  id: string;
  title: string;
  quote: string;
  jtbd: string;
  who: string;
  reach: number;
  impact: number;
  confidence: number;
  effort: number;
  rice_score: number;
  kano_type: 'basic' | 'performance' | 'excitement' | 'indifferent';
}
export interface ReviewResult {
  overall_score: number;
  fact_score: number;
  coverage_score: number;
  citation_score: number;
  strengths: string[];
  issues: string[];
  verdict: "accept" | "revise" | "reject";
  iteration: number;
}
