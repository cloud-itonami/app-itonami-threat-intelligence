import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attributeActorToCampaign {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorAlias: {
      displayName: 'ActorAlias';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorType: {
      displayName: 'ActorType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attributionConfidence: {
      displayName: 'AttributionConfidence';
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
    firstObserved: {
      displayName: 'FirstObserved';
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
    knownTactics: {
      displayName: 'KnownTactics';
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
   * Links a threat actor to a specific campaign with an attribution confidence score.
   */
  export interface Params {
    readonly actorAlias: ActionParam.PrimitiveType<'string'>;

    readonly actorType: ActionParam.PrimitiveType<'string'>;

    readonly attributionConfidence: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstObserved?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly knownTactics?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Links a threat actor to a specific campaign with an attribution confidence score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attributeActorToCampaign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attributeActorToCampaign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Links a threat actor to a specific campaign with an attribution confidence score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorAlias
 * @param {ActionParam.PrimitiveType<"string">} actorType
 * @param {ActionParam.PrimitiveType<"double">} attributionConfidence
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [firstObserved]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [knownTactics]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attributeActorToCampaign extends ActionDefinition<attributeActorToCampaign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attributeActorToCampaign';
    description: 'Links a threat actor to a specific campaign with an attribution confidence score.';
    displayName: 'Attribute Actor to Campaign';
    modifiedEntities: {
      ThreatActor: {
        created: true;
        modified: false;
      };
    };
    parameters: attributeActorToCampaign.ParamsDefinition;
    rid: 'ri.action.attribute-actor-to-campaign';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attribute-actor-to-campaign';

    signatures: attributeActorToCampaign.Signatures;
  };
  apiName: 'attributeActorToCampaign';
  type: 'action';
  unsanitizedApiName: 'attribute-actor-to-campaign';
  osdkMetadata: typeof $osdkMetadata;
}

export const attributeActorToCampaign: attributeActorToCampaign = {
  apiName: 'attributeActorToCampaign',
  type: 'action',
  unsanitizedApiName: 'attribute-actor-to-campaign',
  osdkMetadata: $osdkMetadata,
};
