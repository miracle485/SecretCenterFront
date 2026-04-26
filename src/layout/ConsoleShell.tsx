import {
  ApiOutlined,
  FileSearchOutlined,
  KeyOutlined,
  PlusCircleOutlined,
} from "@ant-design/icons";
import { Badge, Button, Grid, Layout, Space, Tag, Typography } from "antd";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { getApiDisplayUrl } from "../lib/env";
import { useHealthStatus } from "../features/health/useHealthStatus";
import { confirmGuardedNavigation, useLeaveGuard } from "../app/leave-guard";

const { Header, Sider, Content } = Layout;
const { useBreakpoint } = Grid;

const navItems = [
  {
    key: "/secrets",
    label: "密钥列表",
    icon: <KeyOutlined />,
    to: "/secrets",
  },
  {
    key: "/secrets/new",
    label: "创建密钥",
    icon: <PlusCircleOutlined />,
    to: "/secrets/new",
  },
  {
    key: "/credentials/resolve",
    label: "凭证解析",
    icon: <FileSearchOutlined />,
    to: "/credentials/resolve",
  },
  {
    key: "/docs/api",
    label: "接口说明",
    icon: <ApiOutlined />,
    to: "/docs/api",
  },
];

export function ConsoleShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const screens = useBreakpoint();
  const healthQuery = useHealthStatus();
  const { guard } = useLeaveGuard();

  const matched = navItems.find((item) => location.pathname.startsWith(item.key));
  const activeKey = matched?.key ?? "/secrets";

  const apiDisplayUrl = getApiDisplayUrl();
  const isCollapsed = !screens.lg;

  return (
    <Layout className="console-layout">
      <Sider
        breakpoint="lg"
        collapsedWidth={80}
        width={264}
        trigger={null}
        collapsed={isCollapsed}
        className="console-sider"
      >
        <div className="brand-panel" role="presentation" onClick={() => navigate("/secrets")}>
          <div className="brand-mark">SC</div>
          {!isCollapsed ? (
            <div>
              <Typography.Title level={4} className="brand-title">
                SecretCenter
              </Typography.Title>
              <Typography.Text className="brand-subtitle">
                密钥生命周期控制台
              </Typography.Text>
            </div>
          ) : null}
        </div>

        <nav className="console-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.key}
              to={item.to}
              className={`console-nav-item ${activeKey === item.key ? "is-active" : ""}`}
              onClick={(event) => {
                if (!guard || item.to === location.pathname) {
                  return;
                }

                event.preventDefault();
                confirmGuardedNavigation(guard, () => navigate(item.to));
              }}
            >
              <span className="console-nav-icon">{item.icon}</span>
              {!isCollapsed ? <span>{item.label}</span> : null}
            </NavLink>
          ))}
        </nav>
      </Sider>

      <Layout>
        <Header className="console-header">
          <div>
            <Typography.Text strong className="header-title">
              企业安全控制台
            </Typography.Text>
            <Typography.Text className="header-description">
              创建后仅一次返回明文 token，后续统一使用 token 解析 AK/SK
            </Typography.Text>
          </div>

          <Space wrap size={12}>
            <Tag className="header-tag" variant="filled">
              API {apiDisplayUrl}
            </Tag>
            <Badge
              status={
                healthQuery.isSuccess
                  ? "success"
                  : healthQuery.isError
                    ? "error"
                    : "processing"
              }
              text={
                healthQuery.isSuccess
                  ? `服务状态 ${healthQuery.data.status}`
                  : healthQuery.isError
                    ? "服务状态 异常"
                    : "检查服务中"
              }
            />
            <Button disabled>认证入口预留</Button>
          </Space>
        </Header>

        <Content className="console-content">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
