export interface StatCard {
  title: string;
  value: string | number;
  subtitle: string;
  icon: string;
  color: string;
  trend?: string;
  trendUp?: boolean;
}