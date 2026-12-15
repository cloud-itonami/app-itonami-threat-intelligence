import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateSourceFeed {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    feedName: {
      displayName: 'FeedName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    feedUrl: {
      displayName: 'FeedUrl';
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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastPolled: {
      displayName: 'LastPolled';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reliabilityTier: {
      displayName: 'ReliabilityTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supportedIndicatorTypes: {
      displayName: 'SupportedIndicatorTypes';
      multiplicity: false;
      nullable: false;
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
   * Enables polling of a threat source feed to begin ingesting new indicators.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedName: ActionParam.PrimitiveType<'string'>;

    readonly feedUrl: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastPolled?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reliabilityTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly supportedIndicatorTypes: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables polling of a threat source feed to begin ingesting new indicators.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateSourceFeed.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateSourceFeed.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables polling of a threat source feed to begin ingesting new indicators.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} feedName
 * @param {ActionParam.PrimitiveType<"string">} feedUrl
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastPolled]
 * @param {ActionParam.PrimitiveType<"string">} [reliabilityTier]
 * @param {ActionParam.PrimitiveType<"string">} supportedIndicatorTypes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateSourceFeed extends ActionDefinition<activateSourceFeed.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateSourceFeed';
    description: 'Enables polling of a threat source feed to begin ingesting new indicators.';
    displayName: 'Activate Source Feed';
    modifiedEntities: {
      ThreatSourceFeed: {
        created: true;
        modified: false;
      };
    };
    parameters: activateSourceFeed.ParamsDefinition;
    rid: 'ri.action.activate-source-feed';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-source-feed';

    signatures: activateSourceFeed.Signatures;
  };
  apiName: 'activateSourceFeed';
  type: 'action';
  unsanitizedApiName: 'activate-source-feed';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateSourceFeed: activateSourceFeed = {
  apiName: 'activateSourceFeed',
  type: 'action',
  unsanitizedApiName: 'activate-source-feed',
  osdkMetadata: $osdkMetadata,
};
