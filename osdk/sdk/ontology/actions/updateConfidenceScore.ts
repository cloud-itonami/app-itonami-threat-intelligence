import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateConfidenceScore {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    firstSeen: {
      displayName: 'FirstSeen';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    indicatorType: {
      displayName: 'IndicatorType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    indicatorValue: {
      displayName: 'IndicatorValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceFeedId: {
      displayName: 'SourceFeedId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tlpClass: {
      displayName: 'TlpClass';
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
   * Revise the confidence score on an existing indicator based on new analyst assessment or corroborating evidence.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstSeen?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indicatorType: ActionParam.PrimitiveType<'string'>;

    readonly indicatorValue: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceFeedId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tlpClass?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revise the confidence score on an existing indicator based on new analyst assessment or corroborating evidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateConfidenceScore.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateConfidenceScore.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revise the confidence score on an existing indicator based on new analyst assessment or corroborating evidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [firstSeen]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} indicatorType
 * @param {ActionParam.PrimitiveType<"string">} indicatorValue
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceFeedId]
 * @param {ActionParam.PrimitiveType<"string">} [tlpClass]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateConfidenceScore extends ActionDefinition<updateConfidenceScore.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateConfidenceScore';
    description: 'Revise the confidence score on an existing indicator based on new analyst assessment or corroborating evidence.';
    displayName: 'Update Confidence Score';
    modifiedEntities: {
      IndicatorOfCompromise: {
        created: true;
        modified: false;
      };
    };
    parameters: updateConfidenceScore.ParamsDefinition;
    rid: 'ri.action.update-confidence-score';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-confidence-score';

    signatures: updateConfidenceScore.Signatures;
  };
  apiName: 'updateConfidenceScore';
  type: 'action';
  unsanitizedApiName: 'update-confidence-score';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateConfidenceScore: updateConfidenceScore = {
  apiName: 'updateConfidenceScore',
  type: 'action',
  unsanitizedApiName: 'update-confidence-score',
  osdkMetadata: $osdkMetadata,
};
