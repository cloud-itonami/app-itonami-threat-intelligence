import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-threat-intelligence under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIndicatorOfCompromise = defineObject({
  apiName: "IndicatorOfCompromise",
  displayName: "IOC Indicator",
  pluralDisplayName: "IOC Indicators",
  description: "A single cybercrime-related indicator of compromise such as an IP address, domain, URL, file hash, email address, or CVE identifier.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indicatorType: str(),
    indicatorValue: str(),
    confidenceScore: dbl(),
    tlpClass: str(),
    firstSeen: ts(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThreatSourceFeed = defineObject({
  apiName: "ThreatSourceFeed",
  displayName: "Threat Source Feed",
  pluralDisplayName: "Threat Source Feeds",
  description: "A public threat intelligence feed from which indicators are collected, such as abuse.ch, AlienVault OTX, or MISP.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedName: str(),
    feedUrl: str(),
    supportedIndicatorTypes: str(),
    reliabilityTier: str(),
    lastPolled: ts(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThreatCampaign = defineObject({
  apiName: "ThreatCampaign",
  displayName: "Threat Campaign",
  pluralDisplayName: "Threat Campaigns",
  description: "A coordinated cybercrime campaign or operation that groups related indicators and actors under a common objective.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    campaignDescription: str(),
    severityLevel: str(),
    status: str(),
    startedAt: ts(),
    endedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThreatActor = defineObject({
  apiName: "ThreatActor",
  displayName: "Threat Actor",
  pluralDisplayName: "Threat Actors",
  description: "A known cybercrime actor, group, or entity associated with one or more campaigns and indicators.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorAlias: str(),
    actorType: str(),
    attributionConfidence: dbl(),
    knownTactics: str(),
    firstObserved: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVulnerabilityRecord = defineObject({
  apiName: "VulnerabilityRecord",
  displayName: "Vulnerability Record",
  pluralDisplayName: "Vulnerability Records",
  description: "A publicly disclosed vulnerability or CVE entry that may be exploited by threat actors and campaigns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cveId: str(),
    cvssScore: dbl(),
    severity: str(),
    affectedProducts: str(),
    disclosedAt: ts(),
    exploitAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionRun = defineObject({
  apiName: "CollectionRun",
  displayName: "Collection Run",
  pluralDisplayName: "Collection Runs",
  description: "A single execution of the indicator collector that ingests new indicators from one or more threat source feeds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    indicatorsIngested: int(),
    indicatorsUpdated: int(),
    indicatorsRetired: int(),
    runStatus: str(),
    durationSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceFeedProvidesIndicator = defineLink({
  apiName: "sourceFeedProvidesIndicator",
  one: {
    object: objThreatSourceFeed,
    metadata: {
      apiName: "indicators",
      displayName: "indicators",
      pluralDisplayName: "indicators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndicatorOfCompromise,
    metadata: {
      apiName: "sourceFeeds",
      displayName: "sourceFeeds",
      pluralDisplayName: "sourceFeeds",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignContainsIndicator = defineLink({
  apiName: "campaignContainsIndicator",
  one: {
    object: objThreatCampaign,
    metadata: {
      apiName: "indicators",
      displayName: "indicators",
      pluralDisplayName: "indicators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndicatorOfCompromise,
    metadata: {
      apiName: "campaigns",
      displayName: "campaigns",
      pluralDisplayName: "campaigns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorOperatesCampaign = defineLink({
  apiName: "actorOperatesCampaign",
  one: {
    object: objThreatActor,
    metadata: {
      apiName: "campaigns",
      displayName: "campaigns",
      pluralDisplayName: "campaigns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatCampaign,
    metadata: {
      apiName: "actors",
      displayName: "actors",
      pluralDisplayName: "actors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignExploitsVulnerability = defineLink({
  apiName: "campaignExploitsVulnerability",
  one: {
    object: objThreatCampaign,
    metadata: {
      apiName: "vulnerabilities",
      displayName: "vulnerabilities",
      pluralDisplayName: "vulnerabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVulnerabilityRecord,
    metadata: {
      apiName: "campaigns",
      displayName: "campaigns",
      pluralDisplayName: "campaigns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCollectionRunIngestedIndicator = defineLink({
  apiName: "collectionRunIngestedIndicator",
  one: {
    object: objCollectionRun,
    metadata: {
      apiName: "ingestedIndicators",
      displayName: "ingestedIndicators",
      pluralDisplayName: "ingestedIndicators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndicatorOfCompromise,
    metadata: {
      apiName: "collectionRuns",
      displayName: "collectionRuns",
      pluralDisplayName: "collectionRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterIndicator = defineCreateObjectAction({
  objectType: objIndicatorOfCompromise,
  apiName: "register-indicator",
  displayName: "Register Indicator",
  description: "Registers a new IOC indicator into the registry with confidence score and TLP classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indicatorType: reqStr(),
    indicatorValue: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetireIndicator = defineCreateObjectAction({
  objectType: objIndicatorOfCompromise,
  apiName: "retire-indicator",
  displayName: "Retire Indicator",
  description: "Marks an existing indicator as inactive when it is no longer considered relevant or has been superseded.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indicatorType: reqStr(),
    indicatorValue: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateConfidenceScore = defineCreateObjectAction({
  objectType: objIndicatorOfCompromise,
  apiName: "update-confidence-score",
  displayName: "Update Confidence Score",
  description: "Adjusts the confidence score of an indicator based on new corroborating evidence or contradicting intelligence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indicatorType: reqStr(),
    indicatorValue: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSourceFeed = defineCreateObjectAction({
  objectType: objThreatSourceFeed,
  apiName: "activate-source-feed",
  displayName: "Activate Source Feed",
  description: "Enables polling of a threat source feed to begin ingesting new indicators.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    feedName: reqStr(),
    feedUrl: reqStr(),
    supportedIndicatorTypes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateCampaignSeverity = defineCreateObjectAction({
  objectType: objThreatCampaign,
  apiName: "escalate-campaign-severity",
  displayName: "Escalate Campaign Severity",
  description: "Raises the severity level of a threat campaign based on expanded scope or increased impact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    campaignDescription: reqStr(),
    severityLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttributeActorToCampaign = defineCreateObjectAction({
  objectType: objThreatActor,
  apiName: "attribute-actor-to-campaign",
  displayName: "Attribute Actor to Campaign",
  description: "Links a threat actor to a specific campaign with an attribution confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorAlias: reqStr(),
    actorType: reqStr(),
    attributionConfidence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
