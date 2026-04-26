import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Descriptions,
  Empty,
  Result,
  Space,
  Typography,
} from "antd";
import { useNavigate } from "react-router-dom";
import { CheckCircleOutlined, SafetyCertificateOutlined } from "@ant-design/icons";
import { confirmGuardedNavigation, useLeaveGuard } from "../../../app/leave-guard";
import { PageHeader } from "../../../components/PageHeader";
import { CopyButton } from "../../../components/CopyButton";
import { useCreateSecretSuccess } from "../create-secret-success-store";
import { formatDateTime } from "../../../lib/format";
import { useNavigationPrompt } from "../../../hooks/useNavigationPrompt";

const leaveGuardTitle = "Token 尚未确认保存";
const leaveGuardDescription =
  "这个 token 只会展示一次。继续离开后，后续返回该页面将无法再次查看明文 token。";

export function CreateSecretSuccessPage() {
  const navigate = useNavigate();
  const { data, clearData } = useCreateSecretSuccess();
  const { setGuard } = useLeaveGuard();
  const [confirmedSaved, setConfirmedSaved] = useState(false);

  const guardEnabled = Boolean(data && !confirmedSaved);

  useNavigationPrompt(guardEnabled);

  useEffect(() => {
    if (guardEnabled) {
      setGuard({
        title: leaveGuardTitle,
        description: leaveGuardDescription,
      });
      return () => setGuard(null);
    }

    setGuard(null);
    return () => setGuard(null);
  }, [guardEnabled, setGuard]);

  useEffect(() => () => clearData(), [clearData]);

  if (!data) {
    return (
      <Card className="hero-card">
        <Result
          status="warning"
          title="Token 已失效且不可恢复"
          subTitle="当前页面没有可读取的一次性 token。请重新创建密钥，并在成功页立即完成安全保存。"
          extra={
            <Space wrap>
              <Button type="primary" onClick={() => navigate("/secrets/new")}>
                重新创建密钥
              </Button>
              <Button onClick={() => navigate("/secrets")}>
                返回密钥列表
              </Button>
            </Space>
          }
        />
      </Card>
    );
  }

  return (
    <div>
      <PageHeader
        title="创建成功"
        description="token 明文只在当前页面展示一次。请确认已经以安全方式保存，再离开本页。"
      />

      <Space orientation="vertical" size={20} style={{ width: "100%" }}>
        <Card className="hero-card">
          <Result
            status="success"
            icon={<CheckCircleOutlined />}
            title="密钥已创建，token 已签发"
            subTitle="后续所有获取 AK/SK 的动作都必须依赖这个 token。"
          />

          <Alert
            type="warning"
            showIcon
            title="请在离开前立即保存"
            description="离开、刷新、直接访问或后退重进本页后，系统都不会再次显示 token 明文。"
            style={{ marginBottom: 20 }}
          />

          <div className="success-token-panel">
            <Space orientation="vertical" size={18} style={{ width: "100%", padding: 20 }}>
              <Typography.Text strong>一次性 token</Typography.Text>
              <Typography.Text code className="token-code">
                {data.token}
              </Typography.Text>
              <Space wrap>
                <CopyButton type="primary" value={data.token} successMessage="Token 已复制">
                  复制 token
                </CopyButton>
                <Button
                  icon={<SafetyCertificateOutlined />}
                  onClick={() => setConfirmedSaved(true)}
                  type={confirmedSaved ? "default" : "primary"}
                  ghost={!confirmedSaved}
                >
                  {confirmedSaved ? "已确认安全保存" : "我已安全保存"}
                </Button>
                <Button
                  onClick={() => {
                    if (guardEnabled) {
                      confirmGuardedNavigation(
                        {
                          title: leaveGuardTitle,
                          description: leaveGuardDescription,
                        },
                        () => navigate("/credentials/resolve"),
                      );
                      return;
                    }

                    navigate("/credentials/resolve");
                  }}
                >
                  前往凭证解析
                </Button>
              </Space>
            </Space>
          </div>
        </Card>

        <div className="detail-grid">
          <Card className="info-card" title="签发信息">
            <Descriptions column={1} bordered size="small">
              <Descriptions.Item label="密钥名称">{data.name}</Descriptions.Item>
              <Descriptions.Item label="启用状态">
                {data.enabled ? "已启用" : "已停用"}
              </Descriptions.Item>
              <Descriptions.Item label="创建时间">
                {formatDateTime(data.createdAt)}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          <Card className="info-card" title="后续使用方式">
            <Space orientation="vertical" size={14}>
              <Typography.Text>
                1. 保存 `name + token`，不要尝试回到列表页找回 token。
              </Typography.Text>
              <Typography.Text>
                2. 调用 `/api/v1/credentials/resolve`，通过 `name + token` 获取真实 AK/SK。
              </Typography.Text>
              <Typography.Text>
                3. 解析成功后，AK/SK 只用于下游业务消费，不在本控制台长期缓存。
              </Typography.Text>
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="出于安全考虑，首版不提供 token 下载文件能力。"
              />
            </Space>
          </Card>
        </div>
      </Space>
    </div>
  );
}
