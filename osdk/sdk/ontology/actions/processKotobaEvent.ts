import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace processKotobaEvent {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isBalanced: {
      displayName: 'IsBalanced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    journalNumber: {
      displayName: 'JournalNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postingDate: {
      displayName: 'PostingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalCreditAmount: {
      displayName: 'TotalCreditAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    totalDebitAmount: {
      displayName: 'TotalDebitAmount';
      multiplicity: false;
      nullable: false;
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
   * Routes a domain event through the StateGraph to trigger downstream module processing.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBalanced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly journalNumber: ActionParam.PrimitiveType<'string'>;

    readonly postingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalCreditAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly totalDebitAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Routes a domain event through the StateGraph to trigger downstream module processing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: processKotobaEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<processKotobaEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Routes a domain event through the StateGraph to trigger downstream module processing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBalanced]
 * @param {ActionParam.PrimitiveType<"string">} journalNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} postingDate
 * @param {ActionParam.PrimitiveType<"double">} [totalCreditAmount]
 * @param {ActionParam.PrimitiveType<"double">} totalDebitAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface processKotobaEvent extends ActionDefinition<processKotobaEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'processKotobaEvent';
    description: 'Routes a domain event through the StateGraph to trigger downstream module processing.';
    displayName: 'Process Kotoba Event';
    modifiedEntities: {
      KotobaJournalEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: processKotobaEvent.ParamsDefinition;
    rid: 'ri.action.process-kotoba-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'process-kotoba-event';

    signatures: processKotobaEvent.Signatures;
  };
  apiName: 'processKotobaEvent';
  type: 'action';
  unsanitizedApiName: 'process-kotoba-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const processKotobaEvent: processKotobaEvent = {
  apiName: 'processKotobaEvent',
  type: 'action',
  unsanitizedApiName: 'process-kotoba-event',
  osdkMetadata: $osdkMetadata,
};
