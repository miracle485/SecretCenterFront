import { useState } from "react";
import { Button, Card, Space, Typography } from "antd";
import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { CopyButton } from "./CopyButton";

interface SensitiveValueFieldProps {
  label: string;
  value: string;
}

export function SensitiveValueField({ label, value }: SensitiveValueFieldProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <Card className="sensitive-field-card" size="small">
      <Space orientation="vertical" size={10} style={{ width: "100%" }}>
        <Space align="center" style={{ justifyContent: "space-between", width: "100%" }}>
          <Typography.Text strong>{label}</Typography.Text>
          <Space>
            <Button
              icon={revealed ? <EyeInvisibleOutlined /> : <EyeOutlined />}
              onClick={() => setRevealed((current) => !current)}
            >
              {revealed ? "隐藏" : "显示"}
            </Button>
            <CopyButton value={value}>复制</CopyButton>
          </Space>
        </Space>
        <Typography.Text code className="sensitive-field-value">
          {revealed ? value : "••••••••••••••••••••••••••"}
        </Typography.Text>
      </Space>
    </Card>
  );
}
