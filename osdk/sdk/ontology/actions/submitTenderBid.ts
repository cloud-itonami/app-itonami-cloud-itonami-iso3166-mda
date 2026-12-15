import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitTenderBid {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    budgetValueMoldovanLei: {
      displayName: 'BudgetValueMoldovanLei';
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
    deadlineDate: {
      displayName: 'DeadlineDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isElectronic: {
      displayName: 'IsElectronic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenderId: {
      displayName: 'TenderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tenderTitle: {
      displayName: 'TenderTitle';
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
   * Record a bid submission by an operator for a specific public-procurement tender.
   */
  export interface Params {
    readonly budgetValueMoldovanLei: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isElectronic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenderId: ActionParam.PrimitiveType<'string'>;

    readonly tenderTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a bid submission by an operator for a specific public-procurement tender.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitTenderBid.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitTenderBid.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a bid submission by an operator for a specific public-procurement tender.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} budgetValueMoldovanLei
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deadlineDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isElectronic]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"string">} tenderId
 * @param {ActionParam.PrimitiveType<"string">} tenderTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitTenderBid extends ActionDefinition<submitTenderBid.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitTenderBid';
    description: 'Record a bid submission by an operator for a specific public-procurement tender.';
    displayName: 'Submit Tender Bid';
    modifiedEntities: {
      ProcurementTender: {
        created: true;
        modified: false;
      };
    };
    parameters: submitTenderBid.ParamsDefinition;
    rid: 'ri.action.submit-tender-bid';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-tender-bid';

    signatures: submitTenderBid.Signatures;
  };
  apiName: 'submitTenderBid';
  type: 'action';
  unsanitizedApiName: 'submit-tender-bid';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitTenderBid: submitTenderBid = {
  apiName: 'submitTenderBid',
  type: 'action',
  unsanitizedApiName: 'submit-tender-bid',
  osdkMetadata: $osdkMetadata,
};
