import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProcurementContract = defineObject({
  apiName: "ProcurementContract",
  displayName: "Procurement Contract",
  pluralDisplayName: "Procurement Contracts",
  description: "A public-sector procurement contract governed by Llei 14/2022 del 12 de maig, de contractació pública, including direct-contracting threshold classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractType: str(),
    estimatedValueEur: dbl(),
    urgencyFlag: bool(),
    submissionDate: ts(),
    draftedFlag: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMercantileEntity = defineObject({
  apiName: "MercantileEntity",
  displayName: "Mercantile Entity",
  pluralDisplayName: "Mercantile Entitys",
  description: "A company or entity registered in the Registre de Societats Mercantils under Reglament del 20 de febrer del 2008 and Llei 20/2007.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalForm: str(),
    registrationDate: ts(),
    nrtVerified: bool(),
    nrtReference: str(),
    engagementFeeEur: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernorCheck = defineObject({
  apiName: "ComplianceGovernorCheck",
  displayName: "Compliance Governor Check",
  pluralDisplayName: "Compliance Governor Checks",
  description: "A single check within the seven-check Market-Entry Compliance Governor pipeline, each independently recomputing or validating a regulatory condition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    passed: bool(),
    flaggedAt: ts(),
    severity: str(),
    evidenceHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only entry in the audit ledger recording state transitions and decisions within the langgraph-clj StateGraph operation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationPhase: str(),
    decisionOutcome: str(),
    recordedAt: ts(),
    immutable: bool(),
    ledgerSequence: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A specific legal provision from Andorra's statute catalog (schema/statute.edn) that governs a compliance check or market-entry requirement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalInstrument: str(),
    articleNumber: str(),
    provisionText: str(),
    effectiveDate: ts(),
    appliesToPhase: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFact = defineObject({
  apiName: "CultureFact",
  displayName: "Culture Fact",
  pluralDisplayName: "Culture Facts",
  description: "A cultural or contextual fact from the culture-tx.edn catalog used by the market-entry LLM advisor for jurisdiction-aware reasoning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factCategory: str(),
    factText: str(),
    sourceAuthority: str(),
    verified: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcurementContractHasGovernorCheck = defineLink({
  apiName: "procurementContractHasGovernorCheck",
  one: {
    object: objProcurementContract,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "procurementContract",
      displayName: "procurementContract",
      pluralDisplayName: "procurementContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMercantileEntitySubjectToGovernorCheck = defineLink({
  apiName: "mercantileEntitySubjectToGovernorCheck",
  one: {
    object: objMercantileEntity,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "mercantileEntity",
      displayName: "mercantileEntity",
      pluralDisplayName: "mercantileEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceGovernorCheckCitesStatuteProvision = defineLink({
  apiName: "complianceGovernorCheckCitesStatuteProvision",
  one: {
    object: objComplianceGovernorCheck,
    metadata: {
      apiName: "citedProvisions",
      displayName: "citedProvisions",
      pluralDisplayName: "citedProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "governingCheck",
      displayName: "governingCheck",
      pluralDisplayName: "governingCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementContractProducedAuditLedgerEntry = defineLink({
  apiName: "procurementContractProducedAuditLedgerEntry",
  one: {
    object: objProcurementContract,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "procurementContract",
      displayName: "procurementContract",
      pluralDisplayName: "procurementContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatuteProvisionInformsCultureFact = defineLink({
  apiName: "statuteProvisionInformsCultureFact",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "informedFacts",
      displayName: "informedFacts",
      pluralDisplayName: "informedFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureFact,
    metadata: {
      apiName: "sourceProvision",
      displayName: "sourceProvision",
      pluralDisplayName: "sourceProvision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEvaluateDirectContractingThreshold = defineCreateObjectAction({
  objectType: objProcurementContract,
  apiName: "evaluate-direct-contracting-threshold",
  displayName: "Evaluate Direct-Contracting Threshold",
  description: "Independently recomputes Llei 14/2022 Art. 30.1's EUR direct-contracting thresholds per contract type and urgency flag, flagging any mismatch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractType: reqStr(),
    estimatedValueEur: reqDbl(),
    urgencyFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyNrtTaxStanding = defineCreateObjectAction({
  objectType: objMercantileEntity,
  apiName: "verify-nrt-tax-standing",
  displayName: "Verify NRT Tax Standing",
  description: "Verifies the entity's NRT standing against the Departament de Tributs i Fronteres per Llei 21/2014 Art. 26.2.b.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalForm: reqStr(),
    registrationDate: reqTs(),
    nrtVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends a new immutable entry to the append-only audit ledger recording a state transition or decision outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationPhase: reqStr(),
    decisionOutcome: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunComplianceGovernorPipeline = defineCreateObjectAction({
  objectType: objComplianceGovernorCheck,
  apiName: "run-compliance-governor-pipeline",
  displayName: "Run Compliance Governor Pipeline",
  description: "Executes the full seven-check Market-Entry Compliance Governor pipeline against a procurement contract and its associated mercantile entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    passed: reqBool(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMercantileEntity = defineCreateObjectAction({
  objectType: objMercantileEntity,
  apiName: "register-mercantile-entity",
  displayName: "Register Mercantile Entity",
  description: "Registers a new mercantile entity in the ontology with initial NRT verification status pending.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalForm: reqStr(),
    registrationDate: reqTs(),
    nrtVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
