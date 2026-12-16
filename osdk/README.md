<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-threat-intelligence — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-threat-intelligence-v1`
- **Display Name**: Threat Intelligence IOC Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `threatIntelligenceIocRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `threatIntelligenceIocRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IndicatorOfCompromise` (PK: `entityId`) — A single IOC artifact (IP, domain, URL, file hash, email, or CVE) registered in the threat intelligence registry with confidence and TLP classification.
- `ThreatActor` (PK: `entityId`) — A known cybercrime actor or group tracked in the intelligence registry with attribution metadata.
- `ThreatCampaign` (PK: `entityId`) — A coordinated threat operation grouping multiple indicators and actors under a common objective.
- `ThreatSourceFeed` (PK: `entityId`) — A registered external intelligence feed that contributes indicators to the registry.
- `CollectionRun` (PK: `entityId`) — A single execution of a source feed collector, tracking ingestion metrics and outcomes.
- `VulnerabilityRecord` (PK: `entityId`) — A CVE or known vulnerability entry linked to indicators and campaigns for exploit tracking.
