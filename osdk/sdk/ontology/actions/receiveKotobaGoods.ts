import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace receiveKotobaGoods {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    movementType: {
      displayName: 'MovementType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantityReceived: {
      displayName: 'QuantityReceived';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    receiptDate: {
      displayName: 'ReceiptDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    receiptNumber: {
      displayName: 'ReceiptNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Records a goods receipt in the MM module, updating material item quantities and confirming inventory movement, mirroring the MM receive_goods use case.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly movementType?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityReceived: ActionParam.PrimitiveType<'integer'>;

    readonly receiptDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly receiptNumber: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a goods receipt in the MM module, updating material item quantities and confirming inventory movement, mirroring the MM receive_goods use case.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: receiveKotobaGoods.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<receiveKotobaGoods.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a goods receipt in the MM module, updating material item quantities and confirming inventory movement, mirroring the MM receive_goods use case.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [movementType]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} quantityReceived
 * @param {ActionParam.PrimitiveType<"timestamp">} receiptDate
 * @param {ActionParam.PrimitiveType<"string">} receiptNumber
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface receiveKotobaGoods extends ActionDefinition<receiveKotobaGoods.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'receiveKotobaGoods';
    description: 'Records a goods receipt in the MM module, updating material item quantities and confirming inventory movement, mirroring the MM receive_goods use case.';
    displayName: 'Receive Goods';
    modifiedEntities: {
      KotobaGoodsReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: receiveKotobaGoods.ParamsDefinition;
    rid: 'ri.action.receive-kotoba-goods';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'receive-kotoba-goods';

    signatures: receiveKotobaGoods.Signatures;
  };
  apiName: 'receiveKotobaGoods';
  type: 'action';
  unsanitizedApiName: 'receive-kotoba-goods';
  osdkMetadata: typeof $osdkMetadata;
}

export const receiveKotobaGoods: receiveKotobaGoods = {
  apiName: 'receiveKotobaGoods',
  type: 'action',
  unsanitizedApiName: 'receive-kotoba-goods',
  osdkMetadata: $osdkMetadata,
};
