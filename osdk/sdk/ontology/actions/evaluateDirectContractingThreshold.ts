import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateDirectContractingThreshold {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractType: {
      displayName: 'ContractType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    draftedFlag: {
      displayName: 'DraftedFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    estimatedValueEur: {
      displayName: 'EstimatedValueEur';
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
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    urgencyFlag: {
      displayName: 'UrgencyFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Independently recomputes Llei 14/2022 Art. 30.1's EUR direct-contracting thresholds per contract type and urgency flag, flagging any mismatch.
   */
  export interface Params {
    readonly contractType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftedFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValueEur: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly submissionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Independently recomputes Llei 14/2022 Art. 30.1's EUR direct-contracting thresholds per contract type and urgency flag, flagging any mismatch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateDirectContractingThreshold.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateDirectContractingThreshold.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Independently recomputes Llei 14/2022 Art. 30.1's EUR direct-contracting thresholds per contract type and urgency flag, flagging any mismatch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contractType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [draftedFlag]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValueEur
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} urgencyFlag
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateDirectContractingThreshold extends ActionDefinition<evaluateDirectContractingThreshold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateDirectContractingThreshold';
    description: "Independently recomputes Llei 14/2022 Art. 30.1's EUR direct-contracting thresholds per contract type and urgency flag, flagging any mismatch.";
    displayName: 'Evaluate Direct-Contracting Threshold';
    modifiedEntities: {
      ProcurementContract: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateDirectContractingThreshold.ParamsDefinition;
    rid: 'ri.action.evaluate-direct-contracting-threshold';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-direct-contracting-threshold';

    signatures: evaluateDirectContractingThreshold.Signatures;
  };
  apiName: 'evaluateDirectContractingThreshold';
  type: 'action';
  unsanitizedApiName: 'evaluate-direct-contracting-threshold';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateDirectContractingThreshold: evaluateDirectContractingThreshold = {
  apiName: 'evaluateDirectContractingThreshold',
  type: 'action',
  unsanitizedApiName: 'evaluate-direct-contracting-threshold',
  osdkMetadata: $osdkMetadata,
};
