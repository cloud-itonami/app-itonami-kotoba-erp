import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateKotobaBilling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    billingDate: {
      displayName: 'BillingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    billingNumber: {
      displayName: 'BillingNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isPostedToFi: {
      displayName: 'IsPostedToFi';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    netAmount: {
      displayName: 'NetAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    postedAt: {
      displayName: 'PostedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taxAmount: {
      displayName: 'TaxAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Generates a billing document from a sales order, computing net and tax amounts, mirroring the SD billing use case.
   */
  export interface Params {
    readonly billingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly billingNumber: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPostedToFi?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly netAmount: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly postedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly taxAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates a billing document from a sales order, computing net and tax amounts, mirroring the SD billing use case.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateKotobaBilling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateKotobaBilling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates a billing document from a sales order, computing net and tax amounts, mirroring the SD billing use case.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} billingDate
 * @param {ActionParam.PrimitiveType<"string">} billingNumber
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPostedToFi]
 * @param {ActionParam.PrimitiveType<"double">} netAmount
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [postedAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [taxAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateKotobaBilling extends ActionDefinition<generateKotobaBilling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateKotobaBilling';
    description: 'Generates a billing document from a sales order, computing net and tax amounts, mirroring the SD billing use case.';
    displayName: 'Generate Billing';
    modifiedEntities: {
      KotobaBillingDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: generateKotobaBilling.ParamsDefinition;
    rid: 'ri.action.generate-kotoba-billing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-kotoba-billing';

    signatures: generateKotobaBilling.Signatures;
  };
  apiName: 'generateKotobaBilling';
  type: 'action';
  unsanitizedApiName: 'generate-kotoba-billing';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateKotobaBilling: generateKotobaBilling = {
  apiName: 'generateKotobaBilling',
  type: 'action',
  unsanitizedApiName: 'generate-kotoba-billing',
  osdkMetadata: $osdkMetadata,
};
