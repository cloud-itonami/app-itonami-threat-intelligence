import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIndicatorOfCompromise = defineObject({
  apiName: "IndicatorOfCompromise",
  displayName: "Indicator of Compromise",
  pluralDisplayName: "Indicator of Compromises",
  description: "A single IOC artifact (IP, domain, URL, file hash, email, or CVE) registered in the threat intelligence registry with confidence and TLP classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indicatorType: str(),
    indicatorValue: str(),
    confidenceScore: dbl(),
    tlpClass: str(),
    sourceFeedId: str(),
    firstSeen: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThreatActor = defineObject({
  apiName: "ThreatActor",
  displayName: "Threat Actor",
  pluralDisplayName: "Threat Actors",
  description: "A known cybercrime actor or group tracked in the intelligence registry with attribution metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorAliases: str(),
    attributionConfidence: dbl(),
    firstObserved: ts(),
    lastActivity: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThreatCampaign = defineObject({
  apiName: "ThreatCampaign",
  displayName: "Threat Campaign",
  pluralDisplayName: "Threat Campaigns",
  description: "A coordinated threat operation grouping multiple indicators and actors under a common objective.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignName: str(),
    severityLevel: str(),
    objective: str(),
    startedAt: ts(),
    lastUpdated: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThreatSourceFeed = defineObject({
  apiName: "ThreatSourceFeed",
  displayName: "Threat Source Feed",
  pluralDisplayName: "Threat Source Feeds",
  description: "A registered external intelligence feed that contributes indicators to the registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    feedName: str(),
    feedUrl: str(),
    supportedIndicatorTypes: str(),
    lastCollectionRun: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCollectionRun = defineObject({
  apiName: "CollectionRun",
  displayName: "Collection Run",
  pluralDisplayName: "Collection Runs",
  description: "A single execution of a source feed collector, tracking ingestion metrics and outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    indicatorsCollected: int(),
    indicatorsNew: int(),
    indicatorsDeduplicated: int(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVulnerabilityRecord = defineObject({
  apiName: "VulnerabilityRecord",
  displayName: "Vulnerability Record",
  pluralDisplayName: "Vulnerability Records",
  description: "A CVE or known vulnerability entry linked to indicators and campaigns for exploit tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cveId: str(),
    severityScore: dbl(),
    description: str(),
    publishedAt: ts(),
    exploitedInCampaign: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIndicatorAttributedToActor = defineLink({
  apiName: "indicatorAttributedToActor",
  one: {
    object: objIndicatorOfCompromise,
    metadata: {
      apiName: "indicators",
      displayName: "indicators",
      pluralDisplayName: "indicators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatActor,
    metadata: {
      apiName: "attributedActor",
      displayName: "attributedActor",
      pluralDisplayName: "attributedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIndicatorPartOfCampaign = defineLink({
  apiName: "indicatorPartOfCampaign",
  one: {
    object: objIndicatorOfCompromise,
    metadata: {
      apiName: "indicatorsViaIndicatorPartOfCampaign",
      displayName: "indicatorsViaIndicatorPartOfCampaign",
      pluralDisplayName: "indicatorsViaIndicatorPartOfCampaign",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatCampaign,
    metadata: {
      apiName: "parentCampaign",
      displayName: "parentCampaign",
      pluralDisplayName: "parentCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceFeedProducedIndicator = defineLink({
  apiName: "sourceFeedProducedIndicator",
  one: {
    object: objThreatSourceFeed,
    metadata: {
      apiName: "producedIndicators",
      displayName: "producedIndicators",
      pluralDisplayName: "producedIndicators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndicatorOfCompromise,
    metadata: {
      apiName: "sourceFeed",
      displayName: "sourceFeed",
      pluralDisplayName: "sourceFeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCollectionRunForFeed = defineLink({
  apiName: "collectionRunForFeed",
  one: {
    object: objCollectionRun,
    metadata: {
      apiName: "collectionRuns",
      displayName: "collectionRuns",
      pluralDisplayName: "collectionRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatSourceFeed,
    metadata: {
      apiName: "sourceFeed",
      displayName: "sourceFeed",
      pluralDisplayName: "sourceFeed",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVulnerabilityExploitedInCampaign = defineLink({
  apiName: "vulnerabilityExploitedInCampaign",
  one: {
    object: objVulnerabilityRecord,
    metadata: {
      apiName: "vulnerabilities",
      displayName: "vulnerabilities",
      pluralDisplayName: "vulnerabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThreatCampaign,
    metadata: {
      apiName: "exploitingCampaign",
      displayName: "exploitingCampaign",
      pluralDisplayName: "exploitingCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "threatIntelligenceIocRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "threatIntelligenceIocRegistryGovernedRecords",
      displayName: "threatIntelligenceIocRegistryGovernedRecords",
      pluralDisplayName: "threatIntelligenceIocRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndicatorOfCompromise,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "threatIntelligenceIocRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "threatIntelligenceIocRegistryDomainItems",
      displayName: "threatIntelligenceIocRegistryDomainItems",
      pluralDisplayName: "threatIntelligenceIocRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndicatorOfCompromise,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterIndicator = defineCreateObjectAction({
  objectType: objIndicatorOfCompromise,
  apiName: "register-indicator",
  displayName: "Register Indicator",
  description: "Create a new IOC record in the registry with confidence score, TLP classification, and source feed attribution.",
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
  description: "Mark an indicator as inactive and record the retirement timestamp, removing it from active query results.",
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
  description: "Revise the confidence score on an existing indicator based on new analyst assessment or corroborating evidence.",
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
  description: "Enable a source feed for automated collection, setting its active flag and egress posture.",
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

export const actionAttributeActorToCampaign = defineCreateObjectAction({
  objectType: objThreatCampaign,
  apiName: "attribute-actor-to-campaign",
  displayName: "Attribute Actor to Campaign",
  description: "Link a threat actor to a campaign with attribution confidence, establishing the actor-campaign relationship.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    severityLevel: reqStr(),
    objective: reqStr(),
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
  description: "Raise the severity level of an active campaign based on expanded scope or confirmed impact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignName: reqStr(),
    severityLevel: reqStr(),
    objective: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
