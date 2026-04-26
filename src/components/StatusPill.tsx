import { Tag } from "antd";

interface StatusPillProps {
  enabled: boolean;
}

export function StatusPill({ enabled }: StatusPillProps) {
  return (
    <Tag color={enabled ? "success" : "default"} variant="filled" className="status-pill">
      {enabled ? "已启用" : "已停用"}
    </Tag>
  );
}
