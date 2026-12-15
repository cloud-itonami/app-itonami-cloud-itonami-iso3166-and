import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyNrtTaxStanding {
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
    engagementFeeEur: {
      displayName: 'EngagementFeeEur';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    legalForm: {
      displayName: 'LegalForm';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nrtReference: {
      displayName: 'NrtReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    nrtVerified: {
      displayName: 'NrtVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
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
   * Verifies the entity's NRT standing against the Departament de Tributs i Fronteres per Llei 21/2014 Art. 26.2.b.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementFeeEur?: ActionParam.PrimitiveType<'double'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly legalForm: ActionParam.PrimitiveType<'string'>;

    readonly nrtReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly nrtVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies the entity's NRT standing against the Departament de Tributs i Fronteres per Llei 21/2014 Art. 26.2.b.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyNrtTaxStanding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyNrtTaxStanding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies the entity's NRT standing against the Departament de Tributs i Fronteres per Llei 21/2014 Art. 26.2.b.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [engagementFeeEur]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} legalForm
 * @param {ActionParam.PrimitiveType<"string">} [nrtReference]
 * @param {ActionParam.PrimitiveType<"boolean">} nrtVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyNrtTaxStanding extends ActionDefinition<verifyNrtTaxStanding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyNrtTaxStanding';
    description: "Verifies the entity's NRT standing against the Departament de Tributs i Fronteres per Llei 21/2014 Art. 26.2.b.";
    displayName: 'Verify NRT Tax Standing';
    modifiedEntities: {
      MercantileEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyNrtTaxStanding.ParamsDefinition;
    rid: 'ri.action.verify-nrt-tax-standing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-nrt-tax-standing';

    signatures: verifyNrtTaxStanding.Signatures;
  };
  apiName: 'verifyNrtTaxStanding';
  type: 'action';
  unsanitizedApiName: 'verify-nrt-tax-standing';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyNrtTaxStanding: verifyNrtTaxStanding = {
  apiName: 'verifyNrtTaxStanding',
  type: 'action',
  unsanitizedApiName: 'verify-nrt-tax-standing',
  osdkMetadata: $osdkMetadata,
};
