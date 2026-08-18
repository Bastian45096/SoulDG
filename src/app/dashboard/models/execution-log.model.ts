export interface ExecutionLog {
  id: number;
  processName: string;
  status: 'Completed' | 'Running' | 'Failed' | 'Pending';
  duration: string;
  timestamp: string;
  user: string;
}