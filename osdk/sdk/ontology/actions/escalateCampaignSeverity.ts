import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateCampaignSeverity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    campaignDescription: {
      displayName: 'CampaignDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    campaignName: {
      displayName: 'CampaignName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endedAt: {
      displayName: 'EndedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Raises the severity level of a threat campaign based on expanded scope or increased impact.
   */
  export interface Params {
    readonly campaignDescription: ActionParam.PrimitiveType<'string'>;

    readonly campaignName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Raises the severity level of a threat campaign based on expanded scope or increased impact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateCampaignSeverity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateCampaignSeverity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Raises the severity level of a threat campaign based on expanded scope or increased impact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} campaignDescription
 * @param {ActionParam.PrimitiveType<"string">} campaignName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [endedAt]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateCampaignSeverity extends ActionDefinition<escalateCampaignSeverity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateCampaignSeverity';
    description: 'Raises the severity level of a threat campaign based on expanded scope or increased impact.';
    displayName: 'Escalate Campaign Severity';
    modifiedEntities: {
      ThreatCampaign: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateCampaignSeverity.ParamsDefinition;
    rid: 'ri.action.escalate-campaign-severity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-campaign-severity';

    signatures: escalateCampaignSeverity.Signatures;
  };
  apiName: 'escalateCampaignSeverity';
  type: 'action';
  unsanitizedApiName: 'escalate-campaign-severity';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateCampaignSeverity: escalateCampaignSeverity = {
  apiName: 'escalateCampaignSeverity',
  type: 'action',
  unsanitizedApiName: 'escalate-campaign-severity',
  osdkMetadata: $osdkMetadata,
};
