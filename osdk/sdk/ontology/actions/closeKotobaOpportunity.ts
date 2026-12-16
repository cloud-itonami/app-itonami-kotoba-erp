import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeKotobaOpportunity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    closedAt: {
      displayName: 'ClosedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isClosed: {
      displayName: 'IsClosed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    opportunityName: {
      displayName: 'OpportunityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    probabilityPercent: {
      displayName: 'ProbabilityPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Closes a sales opportunity by setting isClosed to true and recording the closedAt timestamp, mirroring the CRM close_opportunity use case.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly closedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isClosed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly opportunityName: ActionParam.PrimitiveType<'string'>;

    readonly probabilityPercent: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Closes a sales opportunity by setting isClosed to true and recording the closedAt timestamp, mirroring the CRM close_opportunity use case.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeKotobaOpportunity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeKotobaOpportunity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Closes a sales opportunity by setting isClosed to true and recording the closedAt timestamp, mirroring the CRM close_opportunity use case.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [closedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isClosed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} opportunityName
 * @param {ActionParam.PrimitiveType<"double">} probabilityPercent
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeKotobaOpportunity extends ActionDefinition<closeKotobaOpportunity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeKotobaOpportunity';
    description: 'Closes a sales opportunity by setting isClosed to true and recording the closedAt timestamp, mirroring the CRM close_opportunity use case.';
    displayName: 'Close Opportunity';
    modifiedEntities: {
      KotobaOpportunity: {
        created: true;
        modified: false;
      };
    };
    parameters: closeKotobaOpportunity.ParamsDefinition;
    rid: 'ri.action.close-kotoba-opportunity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-kotoba-opportunity';

    signatures: closeKotobaOpportunity.Signatures;
  };
  apiName: 'closeKotobaOpportunity';
  type: 'action';
  unsanitizedApiName: 'close-kotoba-opportunity';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeKotobaOpportunity: closeKotobaOpportunity = {
  apiName: 'closeKotobaOpportunity',
  type: 'action',
  unsanitizedApiName: 'close-kotoba-opportunity',
  osdkMetadata: $osdkMetadata,
};
