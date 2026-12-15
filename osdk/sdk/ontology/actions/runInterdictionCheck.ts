import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runInterdictionCheck {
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorVersion: {
      displayName: 'GovernorVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    interdictionListSource: {
      displayName: 'InterdictionListSource';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEnforcing: {
      displayName: 'IsEnforcing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAuditTimestamp: {
      displayName: 'LastAuditTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Trigger an independent recomputation of interdiction-list membership for the target operator against Legea nr. 131/2015.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly governorVersion: ActionParam.PrimitiveType<'string'>;

    readonly interdictionListSource: ActionParam.PrimitiveType<'string'>;

    readonly isEnforcing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAuditTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger an independent recomputation of interdiction-list membership for the target operator against Legea nr. 131/2015.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runInterdictionCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runInterdictionCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger an independent recomputation of interdiction-list membership for the target operator against Legea nr. 131/2015.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"string">} governorVersion
 * @param {ActionParam.PrimitiveType<"string">} interdictionListSource
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforcing]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastAuditTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runInterdictionCheck extends ActionDefinition<runInterdictionCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runInterdictionCheck';
    description: 'Trigger an independent recomputation of interdiction-list membership for the target operator against Legea nr. 131/2015.';
    displayName: 'Run Interdiction-List Check';
    modifiedEntities: {
      ComplianceGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: runInterdictionCheck.ParamsDefinition;
    rid: 'ri.action.run-interdiction-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-interdiction-check';

    signatures: runInterdictionCheck.Signatures;
  };
  apiName: 'runInterdictionCheck';
  type: 'action';
  unsanitizedApiName: 'run-interdiction-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const runInterdictionCheck: runInterdictionCheck = {
  apiName: 'runInterdictionCheck',
  type: 'action',
  unsanitizedApiName: 'run-interdiction-check',
  osdkMetadata: $osdkMetadata,
};
