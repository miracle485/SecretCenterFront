import { Alert, Button, Card, Form, Input, Result, Space } from "antd";
import { SafetyOutlined } from "@ant-design/icons";
import { PageHeader } from "../../../components/PageHeader";
import { SensitiveValueField } from "../../../components/SensitiveValueField";
import { useResolveCredentialsMutation } from "../hooks";
import { ApiError } from "../../../api/client";

interface ResolveFormValues {
  name: string;
  token: string;
}

const NAME_PATTERN = /^[a-zA-Z0-9._-]+$/;

export function CredentialResolvePage() {
  const [form] = Form.useForm<ResolveFormValues>();
  const mutation = useResolveCredentialsMutation();
  const apiError = mutation.error instanceof ApiError ? mutation.error : null;

  return (
    <div>
      <PageHeader
        title="凭证解析"
        description="使用密钥名称与 token 解析真实 AK/SK。成功结果默认遮罩展示，需由用户主动 reveal。"
      />

      <div className="resolve-grid">
        <Card className="hero-card" title="输入 name + token">
          <Space orientation="vertical" size={18} style={{ width: "100%" }}>
            <Alert
              type="info"
              showIcon
              title="调用说明"
              description="如果名称不存在、token 错误或密钥已停用，服务会返回统一的泛化错误，不暴露额外细节。"
            />

            <Form<ResolveFormValues>
              layout="vertical"
              form={form}
              requiredMark="optional"
              onFinish={async (values) => {
                try {
                  await mutation.mutateAsync(values);
                } catch {
                  // React Query stores the error state for the inline result.
                }
              }}
            >
              <Form.Item
                label="密钥名称"
                name="name"
                rules={[
                  { required: true, message: "请输入密钥名称" },
                  {
                    pattern: NAME_PATTERN,
                    message: "名称格式不合法，只能包含字母、数字、点、下划线和中划线",
                  },
                ]}
              >
                <Input placeholder="例如 demo-app" />
              </Form.Item>

              <Form.Item
                label="Token"
                name="token"
                rules={[{ required: true, message: "请输入创建时保存的 token" }]}
              >
                <Input.TextArea placeholder="请输入只在创建成功时出现过一次的 token" rows={4} />
              </Form.Item>

              <Space wrap>
                <Button type="primary" htmlType="submit" loading={mutation.isPending}>
                  解析真实凭证
                </Button>
                <Button onClick={() => form.resetFields()}>清空输入</Button>
              </Space>
            </Form>
          </Space>
        </Card>

        <Card className="result-card" title="解析结果">
          {apiError ? (
            <Result
              status="error"
              title="解析失败"
              subTitle={
                apiError.status === 404 ? "Invalid secret name or token" : apiError.message
              }
              extra={
                <Alert
                  type="error"
                  showIcon
                  title="系统返回的是统一错误文案"
                  description="这符合接口设计：即使名称错误、token 错误或密钥被停用，也不会暴露更细粒度原因。"
                />
              }
            />
          ) : null}

          {!apiError && mutation.isSuccess ? (
            <Space orientation="vertical" size={16} style={{ width: "100%" }}>
              <Alert
                type="success"
                showIcon
                title="凭证解析成功"
                description="AK 与 SK 默认已遮罩，请按需显示和复制，不要在浏览器中长期停留。"
              />
              <SensitiveValueField label="Access Key" value={mutation.data.accessKey} />
              <SensitiveValueField label="Secret Key" value={mutation.data.secretKey} />
            </Space>
          ) : null}

          {!apiError && !mutation.isSuccess ? (
            <Result
              icon={<SafetyOutlined />}
              title="等待解析"
              subTitle="提交密钥名称与 token 后，右侧会在成功时展示受控 reveal 的 AK/SK。"
            />
          ) : null}
        </Card>
      </div>
    </div>
  );
}
