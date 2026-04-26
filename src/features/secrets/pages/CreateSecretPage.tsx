import { Alert, Button, Card, Col, Form, Input, Row, Space, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import type { CreateSecretRequest } from "../../../api/contracts";
import { PageHeader } from "../../../components/PageHeader";
import { useCreateSecretMutation } from "../hooks";
import { useCreateSecretSuccess } from "../create-secret-success-store";
import { ApiError } from "../../../api/client";

const NAME_PATTERN = /^[a-zA-Z0-9._-]+$/;

export function CreateSecretPage() {
  const [form] = Form.useForm<CreateSecretRequest>();
  const navigate = useNavigate();
  const mutation = useCreateSecretMutation();
  const { setData } = useCreateSecretSuccess();

  const apiError = mutation.error instanceof ApiError ? mutation.error : null;

  return (
    <div>
      <PageHeader
        title="创建密钥"
        description="提交真实 AK/SK 后，后端会加密保存凭证并返回一个仅展示一次的长效 token。"
      />

      <div className="create-grid">
        <Card className="hero-card">
          <Space orientation="vertical" size={20} style={{ width: "100%" }}>
            {apiError ? (
              <Alert
                type="error"
                showIcon
                title={apiError.status === 409 ? "密钥名称已存在" : "创建密钥失败"}
                description={apiError.message}
              />
            ) : null}

            <Form<CreateSecretRequest>
              layout="vertical"
              form={form}
              requiredMark="optional"
              onFinish={async (values) => {
                try {
                  const response = await mutation.mutateAsync(values);
                  setData(response);
                  navigate("/secrets/new/success");
                } catch {
                  // React Query stores the error state for the inline alert.
                }
              }}
            >
              <Row gutter={18}>
                <Col xs={24} md={12}>
                  <Form.Item
                    label="密钥名称"
                    name="name"
                    tooltip="建议按应用、环境或业务域命名，例如 billing.prod"
                    rules={[
                      { required: true, message: "请输入密钥名称" },
                      { max: 128, message: "名称不能超过 128 个字符" },
                      {
                        pattern: NAME_PATTERN,
                        message: "只能包含字母、数字、点、下划线和中划线",
                      },
                    ]}
                  >
                    <Input placeholder="例如 billing.prod" />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    label="描述"
                    name="description"
                    rules={[{ max: 512, message: "描述不能超过 512 个字符" }]}
                  >
                    <Input placeholder="描述该密钥的用途和归属" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                label="Access Key"
                name="accessKey"
                rules={[
                  { required: true, message: "请输入 Access Key" },
                  { max: 512, message: "Access Key 不能超过 512 个字符" },
                ]}
              >
                <Input.Password placeholder="输入真实 accessKey" visibilityToggle />
              </Form.Item>

              <Form.Item
                label="Secret Key"
                name="secretKey"
                rules={[
                  { required: true, message: "请输入 Secret Key" },
                  { max: 1024, message: "Secret Key 不能超过 1024 个字符" },
                ]}
              >
                <Input.Password placeholder="输入真实 secretKey" visibilityToggle />
              </Form.Item>

              <Space wrap>
                <Button type="primary" htmlType="submit" loading={mutation.isPending}>
                  创建并签发 token
                </Button>
                <Button htmlType="button" onClick={() => form.resetFields()}>
                  重置
                </Button>
              </Space>
            </Form>
          </Space>
        </Card>

        <Space orientation="vertical" size={18}>
          <Card className="side-note-card" title="安全提示">
            <div className="info-list">
              <div className="info-list-item">
                <Typography.Text strong>1.</Typography.Text>
                <Typography.Text>
                  创建成功后，token 只会在结果页以明文出现一次。离开、刷新或返回重进后都无法再次查看。
                </Typography.Text>
              </div>
              <div className="info-list-item">
                <Typography.Text strong>2.</Typography.Text>
                <Typography.Text>
                  列表页和详情页永远不会返回 token、AK、SK，请在创建当下完成安全保存。
                </Typography.Text>
              </div>
              <div className="info-list-item">
                <Typography.Text strong>3.</Typography.Text>
                <Typography.Text>
                  后续调用方需要通过 `name + token` 访问凭证解析接口，换取真实的 AK 和 SK。
                </Typography.Text>
              </div>
            </div>
          </Card>

          <Card className="side-note-card" title="命名建议">
            <Typography.Paragraph>
              建议使用“业务域.系统名.环境”或“团队-应用-环境”的稳定命名方式，避免后续多环境场景中难以检索。
            </Typography.Paragraph>
            <Space wrap>
              <Typography.Text code>billing.prod</Typography.Text>
              <Typography.Text code>risk-core_staging</Typography.Text>
              <Typography.Text code>payments.gateway-dev</Typography.Text>
            </Space>
          </Card>
        </Space>
      </div>
    </div>
  );
}
