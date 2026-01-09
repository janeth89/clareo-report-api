import { DueDiligenceStatusEnum } from "../enum/status.enum.js";
import { DueDiligenceUrgencyEnum } from "../enum/urgency.enum.js";

export interface DueDiligenceAnalysis {
  claimValue?: string;
  court?: string;
  createdAt?: string;
  defendant?: string;
  documental?: Documental;
  finalRecommendation?: FinalRecommendation;
  financial?: Financial;
  id?: string;
  juridical?: Juridical;
  mainIssue?: string;
  plaintiff?: string;
  processNumber?: string;
  processType?: string;
  progress?: number;
  rejectionReason?: string;
  risk?: Risk;
  score?: number;
  scoreAvailable?: boolean;
  status?: DueDiligenceStatusEnum;
  summary?: string;
  triage?: Triage;
  urgency?: DueDiligenceUrgencyEnum;
}

export interface Triage {
  status?: string;
  justification?: string;
}

export interface Documental {
  status?: string;
  details?: DocumentDetails;
}

export interface DocumentDetails {
  [documentName: string]: string;
}

export interface Juridical {
  successProbability?: string,
  legalOpinion?: string;
}

export interface Financial {
  updatedValue?: string;
  recommendedDiscount?: string;
  purchaseValue?: string;
  financialProjection?: string;
}

export interface Risk {
  riskMatrix?: RiskMatrix[];
  riskOpinion?: string;
}

export interface RiskMatrix {
  type?: string;
  description?: string;
  probability?: string;
  impact?: string;
  mitigation?: string;
}

export interface FinalRecommendation {
  viabilityScore?: number;
  recommendation?: string;
  executiveSummary?: string;
}
