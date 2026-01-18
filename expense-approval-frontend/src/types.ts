export interface TaskSummary {
  id: string;
  name: string;
  assignee?: string | null;
  processInstanceId: string;
  createdAt: string;
  variables: Record<string, unknown>;
}

export interface ExpenseRequest {
  id: string;
  employeeId: string;
  amount: number;
  description: string;
  receiptDate: string;
  status: string;
}
