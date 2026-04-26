import { Card, Col, Divider, List, Row, Space, Tag, Typography } from "antd";
import { ApiOutlined } from "@ant-design/icons";
import { PageHeader } from "../../../components/PageHeader";

const endpoints = [
  {
    method: "GET",
    path: "/api/v1/secrets",
    summary: "分页查询密钥列表",
    description: "首版前端依赖该接口展示真实列表，仅支持 page、size，并返回 tokenName、createdAt、totalElements、totalPages。",
  },
  {
    method: "POST",
    path: "/api/v1/secrets",
    summary: "创建密钥并签发 token",
    description: "成功后只返回一次 token 明文，后续列表和详情都不会再次显示。",
  },
  {
    method: "GET",
    path: "/api/v1/secrets/{name}",
    summary: "读取密钥元数据",
    description: "只返回名称、描述、状态、创建时间、更新时间，不返回任何敏感值。",
  },
  {
    method: "POST",
    path: "/api/v1/credentials/resolve",
    summary: "通过 name + token 解析 AK/SK",
    description: "错误场景统一返回泛化错误，避免泄露密钥存在性与 token 状态。",
  },
  {
    method: "GET",
    path: "/actuator/health",
    summary: "查看服务健康状态",
    description: "前端顶部状态栏会定期轮询该接口。",
  },
];

export function ApiDocsPage() {
  return (
    <div>
      <PageHeader
        title="接口说明"
        description="前端实现遵循项目内 OpenAPI 契约，列表页已按真实分页接口能力收敛。"
      />

      <div className="hero-grid">
        <Card className="hero-card">
          <Space orientation="vertical" size={18}>
            <Space align="start">
              <ApiOutlined style={{ fontSize: 22, color: "#0B63CE" }} />
              <div>
                <Typography.Title level={4} style={{ margin: 0 }}>
                  安全行为摘要
                </Typography.Title>
                <Typography.Paragraph style={{ marginBottom: 0 }}>
                  token 只在创建成功时出现一次，AK/SK 只通过解析接口按需换取，列表与详情页面不承担敏感值展示职责。
                </Typography.Paragraph>
              </div>
            </Space>
            <Divider style={{ margin: 0 }} />
            <List
              dataSource={[
                "首版无登录壳子，但已在布局中预留未来认证入口位。",
                "列表接口已写入项目文档，作为前后端联调的正式契约。",
                "凭证解析结果默认遮罩，需要用户主动 reveal 才显示明文。",
              ]}
              renderItem={(item) => <List.Item>{item}</List.Item>}
            />
          </Space>
        </Card>

        <Card className="hero-card" title="接口设计重点">
          <Row gutter={[14, 14]}>
            <Col span={24}>
              <Tag color="processing">列表接口</Tag>
              <Typography.Paragraph style={{ marginTop: 8, marginBottom: 0 }}>
                当前列表接口只返回 token 名称与创建时间，不提供服务端搜索和状态筛选。
              </Typography.Paragraph>
            </Col>
            <Col span={24}>
              <Tag color="warning">一次性 token</Tag>
              <Typography.Paragraph style={{ marginTop: 8, marginBottom: 0 }}>
                前端只保存在内存中，不写入 URL、本地存储或长期缓存。
              </Typography.Paragraph>
            </Col>
            <Col span={24}>
              <Tag color="success">泛化错误</Tag>
              <Typography.Paragraph style={{ marginTop: 8, marginBottom: 0 }}>
                凭证解析失败时统一返回“Invalid secret name or token”，避免额外泄露信息。
              </Typography.Paragraph>
            </Col>
          </Row>
        </Card>
      </div>

      <Space orientation="vertical" size={18} style={{ width: "100%", marginTop: 24 }}>
        {endpoints.map((endpoint) => (
          <Card key={endpoint.path} className="doc-endpoint-card">
            <Space orientation="vertical" size={10}>
              <Space wrap>
                <span className={`doc-endpoint-method ${endpoint.method.toLowerCase()}`}>
                  {endpoint.method}
                </span>
                <Typography.Text code>{endpoint.path}</Typography.Text>
              </Space>
              <Typography.Title level={4} style={{ margin: 0 }}>
                {endpoint.summary}
              </Typography.Title>
              <Typography.Paragraph style={{ marginBottom: 0 }}>
                {endpoint.description}
              </Typography.Paragraph>
            </Space>
          </Card>
        ))}
      </Space>
    </div>
  );
}
