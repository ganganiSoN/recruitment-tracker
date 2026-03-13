// src/types.ts

export interface Requirement {
  _id: string;
  title: string;
  type: "technical" | "non-technical";
  details: string;
  architectureFlow?: string;
  riskScore?: number;
  riskLevel?: "Safe" | "Warning" | "Critical";
}

export interface Job {
  _id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  description: string;
  status: "Active" | "Closed" | "Draft";
}
