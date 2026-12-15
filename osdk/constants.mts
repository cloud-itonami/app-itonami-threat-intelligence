export const REPO_FULL_NAME = "cloud-itonami/app-itonami-threat-intelligence" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-threat-intelligence-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cybercrimeiocregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiThreatIntelligence" as const;
export const ONTOLOGY_DISPLAY_NAME = "Threat Intelligence IOC Registry" as const;
export const ONTOLOGY_SUMMARY = "A registry of cybercrime-related indicators of compromise (IOCs) with per-indicator confidence scoring, TLP sharing classification, and source-feed provenance tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cybercrime-ioc-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndicatorOfCompromise": "entityId",
  "ThreatSourceFeed": "entityId",
  "ThreatCampaign": "entityId",
  "ThreatActor": "entityId",
  "VulnerabilityRecord": "entityId",
  "CollectionRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-indicator": {
    "objectType": "IndicatorOfCompromise",
    "primaryKey": "entityId"
  },
  "retire-indicator": {
    "objectType": "IndicatorOfCompromise",
    "primaryKey": "entityId"
  },
  "update-confidence-score": {
    "objectType": "IndicatorOfCompromise",
    "primaryKey": "entityId"
  },
  "activate-source-feed": {
    "objectType": "ThreatSourceFeed",
    "primaryKey": "entityId"
  },
  "escalate-campaign-severity": {
    "objectType": "ThreatCampaign",
    "primaryKey": "entityId"
  },
  "attribute-actor-to-campaign": {
    "objectType": "ThreatActor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
