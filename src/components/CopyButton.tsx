import { Button, App } from "antd";
import type { ButtonProps } from "antd";
import { CopyOutlined } from "@ant-design/icons";
import { copyText } from "../lib/clipboard";

interface CopyButtonProps extends Omit<ButtonProps, "onClick"> {
  value: string;
  successMessage?: string;
}

export function CopyButton({
  value,
  successMessage = "复制成功",
  children,
  ...buttonProps
}: CopyButtonProps) {
  const { message } = App.useApp();

  return (
    <Button
      icon={<CopyOutlined />}
      onClick={async () => {
        await copyText(value);
        void message.success(successMessage);
      }}
      {...buttonProps}
    >
      {children ?? "复制"}
    </Button>
  );
}
