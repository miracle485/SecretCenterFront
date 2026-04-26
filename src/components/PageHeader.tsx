import type { ReactNode } from "react";
import { Space, Typography } from "antd";

interface PageHeaderProps {
  title: string;
  description: string;
  extra?: ReactNode;
}

export function PageHeader({ title, description, extra }: PageHeaderProps) {
  return (
    <div className="page-header">
      <Space orientation="vertical" size={2}>
        <Typography.Title level={2} className="page-title">
          {title}
        </Typography.Title>
        <Typography.Paragraph className="page-description">
          {description}
        </Typography.Paragraph>
      </Space>
      {extra ? <div className="page-header-extra">{extra}</div> : null}
    </div>
  );
}
