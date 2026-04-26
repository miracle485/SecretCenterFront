import { useState } from "react";
import { Alert, Button, Card, Empty, Space, Table, Typography } from "antd";
import { Link } from "react-router-dom";
import type { ColumnsType } from "antd/es/table";
import { ReloadOutlined } from "@ant-design/icons";
import { PageHeader } from "../../../components/PageHeader";
import { StatCard } from "../../../components/StatCard";
import type { SecretListItem } from "../../../api/contracts";
import { useSecretListQuery } from "../hooks";
import { formatDateTime } from "../../../lib/format";

const PAGE_SIZE = 10;

const columns: ColumnsType<SecretListItem> = [
  {
    title: "Token 名称",
    dataIndex: "name",
    key: "name",
    width: 220,
    render: (value: string) => (
      <Link to={`/secrets/${encodeURIComponent(value)}`}>
        <Typography.Text strong>{value}</Typography.Text>
      </Link>
    ),
  },
  {
    title: "创建时间",
    dataIndex: "createdAt",
    key: "createdAt",
    width: 180,
    render: (value: string) => formatDateTime(value),
  },
  {
    title: "操作",
    key: "actions",
    width: 130,
    render: (_, record) => (
      <Space size={8}>
        <Button size="small">
          <Link to={`/secrets/${encodeURIComponent(record.name)}`}>查看详情</Link>
        </Button>
      </Space>
    ),
  },
];

export function SecretListPage() {
  const [page, setPage] = useState(1);
  const query = useSecretListQuery({ page, size: PAGE_SIZE });

  const items = query.data?.items ?? [];
  const stats = {
    total: query.data?.total ?? 0,
    currentPageCount: items.length,
    totalPages: query.data?.totalPages ?? 0,
  };

  return (
    <div>
      <PageHeader
        title="密钥列表"
        description="列表当前只返回 token 名称与创建时间。更多元数据请进入详情页查看，列表不会返回 token 明文、AK 或 SK。"
        extra={
          <Button type="primary">
            <Link to="/secrets/new">创建密钥</Link>
          </Button>
        }
      />

      <div className="metric-grid">
        <StatCard title="总条目" value={stats.total} hint="按后端分页接口返回的总记录数" />
        <StatCard title="当前页条目数" value={stats.currentPageCount} hint="当前表格页实际渲染的 token 数量" />
        <StatCard title="总页数" value={stats.totalPages} hint="后端返回的总页数，前端分页为 1-based 展示" />
      </div>

      <Card className="hero-card">
        <Space orientation="vertical" size={20} style={{ width: "100%" }}>
          <Space wrap>
            <Button icon={<ReloadOutlined />} onClick={() => void query.refetch()}>
              刷新
            </Button>
          </Space>

          {query.isError ? (
            <Alert
              type="error"
              showIcon
              title="加载密钥列表失败"
              description={query.error.message}
            />
          ) : null}

          <div className="table-shell">
            <Table<SecretListItem>
              rowKey="name"
              loading={query.isLoading || query.isFetching}
              columns={columns}
              dataSource={query.data?.items ?? []}
              locale={{
                emptyText: query.isLoading ? "加载中..." : <Empty description="暂无密钥数据" />,
              }}
              scroll={{ x: 980 }}
              pagination={{
                current: page,
                pageSize: PAGE_SIZE,
                total: query.data?.total ?? 0,
                showSizeChanger: false,
                onChange: (nextPage) => setPage(nextPage),
              }}
            />
          </div>
        </Space>
      </Card>
    </div>
  );
}
