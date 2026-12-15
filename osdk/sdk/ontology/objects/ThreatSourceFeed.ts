import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IndicatorOfCompromise } from './IndicatorOfCompromise.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ThreatSourceFeed {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'feedName'
    | 'feedUrl'
    | 'governanceStatus'
    | 'isEnabled'
    | 'lastPolled'
    | 'reliabilityTier'
    | 'supportedIndicatorTypes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly indicators: IndicatorOfCompromise.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeedName'
     */
    readonly feedName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeedUrl'
     */
    readonly feedUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEnabled'
     */
    readonly isEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastPolled'
     */
    readonly lastPolled: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReliabilityTier'
     */
    readonly reliabilityTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupportedIndicatorTypes'
     */
    readonly supportedIndicatorTypes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ThreatSourceFeed, ThreatSourceFeed.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThreatSourceFeed.Props = keyof ThreatSourceFeed.Props,
  > = $Osdk.Instance<ThreatSourceFeed, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ThreatSourceFeed.Props = keyof ThreatSourceFeed.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ThreatSourceFeed extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ThreatSourceFeed';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ThreatSourceFeed.ObjectSet;
    props: ThreatSourceFeed.Props;
    linksType: ThreatSourceFeed.Links;
    strictProps: ThreatSourceFeed.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ThreatSourceFeed';
    description: 'A public threat intelligence feed from which indicators are collected, such as abuse.ch, AlienVault OTX, or MISP.';
    displayName: 'Threat Source Feed';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      indicators: $ObjectMetadata.Link<IndicatorOfCompromise, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeedName'
       */
      feedName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeedUrl'
       */
      feedUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEnabled'
       */
      isEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastPolled'
       */
      lastPolled: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReliabilityTier'
       */
      reliabilityTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupportedIndicatorTypes'
       */
      supportedIndicatorTypes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ThreatSourceFeed';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ThreatSourceFeed = {
  type: 'object',
  apiName: 'ThreatSourceFeed',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ThreatSourceFeed',
  },
} satisfies ThreatSourceFeed & { internalDoNotUseMetadata: { rid: string } } as ThreatSourceFeed;
