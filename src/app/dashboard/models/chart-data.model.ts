export interface ChartDataPoint {
  label: string;
  value: number;
  percentage: number;
}

export interface ProcessStatus {
  label: string;
  count: number;
  percent: number;
  color: string;
}

export interface QuickAction {
  label: string;
  icon: string;
}