type CardPayment = {
  method: "card";
  last4Digits: string;
};

type UpiPayment = {
  method: "upi";
  upiId: "string";
};

type Cash = {
  method: "cash";
};

type Payment = CardPayment | UpiPayment | Cash;

function paymentSummary(payment: Payment): string {
  if (payment.method === "card") {
    return `Card ending in ${payment.last4Digits}`;
  } else if (payment.method === "cash") {
    return `Paid in cash`;
  } else {
    return `UPI:${payment.upiId}`;
  }
}

type DeploymentEvent = {
  type: "deployment";
  service: string;
  version: string;
  deployedAt: string;
};

type RollbackEvent = {
  type: "rollback";
  service: string;
  toVersion: string;
  reason: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isDeploymentEvent(value: unknown): value is DeploymentEvent {
  if (!isRecord(value) || Array.isArray(value)) return false;

  return (
    value.type === "deployment" &&
    typeof value.service === "string" &&
    typeof value.version === "string" &&
    typeof value.deployedAt === "string"
  );
}

function isRollbackEvent(value: unknown): value is RollbackEvent {
  if (!isRecord(value) || Array.isArray(value)) return false;
  return (
    value.type === "rollback" &&
    typeof value.service === "string" &&
    typeof value.toVersion === "string" &&
    typeof value.reason === "string"
  );
}

function formatAuditLog(payload: unknown): string {
  if (isRollbackEvent(payload) === true) {
    return "Roll back <service> to <toversion> (<reason>)";
  } else if (isDeploymentEvent(payload) === true) {
    return "Deployed <service>@<version> at <deployedAt>";
  } else {
    return "Ignored unknown event ";
  }
}
