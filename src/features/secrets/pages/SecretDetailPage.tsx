import { Alert, Card, Descriptions, Result, Space, Spin, Timeline, Typography } from "antd";
import { useParams } from "react-router-dom";
import { PageHeader } from "../../../components/PageHeader";
import { StatusPill } from "../../../components/StatusPill";
import { useSecretMetadataQuery } from "../hooks";
import { formatDateTime, formatNullable } from "../../../lib/format";

export function SecretDetailPage() {
  const { name = "" } = useParams();
  const query = useSecretMetadataQuery(name);

  if (query.isLoading) {
    return (
      <Card className="hero-card">
        <Spin size="large" />
      </Card>
    );
  }

  if (query.isError) {
    return (
      <Card className="hero-card">
        <Result
          status="error"
          title="密钥详情加载失败"
          subTitle={query.error.message}
          extra={<Alert type="error" showIcon title="请检查密钥名称或后端服务状态" />}
        />
      </Card>
    );
  }

  const data = query.data;

  if (!data) {
    return (
      <Card className="hero-card">
        <Result status="warning" title="未找到密钥详情" subTitle="当前密钥暂无可展示的元数据。" />
      </Card>
    );
  }

  return (
    <div>
      <PageHeader
        title={data.name}
        description="这里只展示元数据与使用说明。token 明文、AK、SK 永远不会在详情页返回。"
      />

      <div className="detail-grid">
        <Card className="hero-card" title="元数据详情">
          <Descriptions column={1} bordered size="middle">
            <Descriptions.Item label="名称">{data.name}</Descriptions.Item>
            <Descriptions.Item label="描述">{formatNullable(data.description)}</Descriptions.Item>
            <Descriptions.Item label="状态">
              <StatusPill enabled={data.enabled} />
            </Descriptions.Item>
            <Descriptions.Item label="创建时间">
              {formatDateTime(data.createdAt)}
            </Descriptions.Item>
            <Descriptions.Item label="更新时间">
              {formatDateTime(data.updatedAt)}
            </Descriptions.Item>
          </Descriptions>
        </Card>

        <Space orientation="vertical" size={20}>
          <Card className="info-card" title="调用说明">
            <Timeline
              items={[
                {
                  children: "创建密钥时系统只在成功页返回一次 token 明文。",
                },
                {
                  children: "调用方需持有密钥名称与 token，才能访问凭证解析接口。",
                },
                {
                  children: "解析接口返回 AK/SK 后，本控制台不保留二次展示入口。",
                },
              ]}
            />
          </Card>

          <Card className="info-card" title="安全原则">
            <Space orientation="vertical" size={12}>
              <Typography.Text>
                列表页与详情页的目标是帮助你管理元数据，而不是成为敏感凭证浏览器。
              </Typography.Text>
              <Typography.Text>
                如果当前需要真实凭证，请转到“凭证解析”页面，使用 `name + token` 进行显式解析。
              </Typography.Text>
            </Space>
          </Card>
        </Space>
      </div>
    </div>
  );
}
