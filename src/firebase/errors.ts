export type SecurityRuleContext = {
    path: string;
    operation: 'get' | 'list' | 'create' | 'update' | 'delete';
    requestResourceData?: any;
};

export class FirestorePermissionError extends Error {
  public context: SecurityRuleContext;

  constructor(context: SecurityRuleContext) {
    const message = `Firestore operation '${context.operation}' on path '${context.path}' was denied by security rules.`;
    super(message);
    this.name = 'FirestorePermissionError';
    this.context = context;
  }

  public toString(): string {
    return JSON.stringify({
        message: this.message,
        context: this.context
    }, null, 2);
  }
}
