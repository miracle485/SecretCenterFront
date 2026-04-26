import type { ReactNode } from "react";
import { Card, Space, Typography } from "antd";

interface StatCardProps {
  title: string;
  value: ReactNode;
  hint: string;
}

export function StatCard({ title, value, hint }: StatCardProps) {
  return (
    <Card className="stat-card">
      <Space orientation="vertical" size={6}>
        <Typography.Text className="stat-card-label">{title}</Typography.Text>
        <Typography.Title level={3} className="stat-card-value">
          {value}
        </Typography.Title>
        <Typography.Text className="stat-card-hint">{hint}</Typography.Text>
      </Space>
    </Card>
  );
}
