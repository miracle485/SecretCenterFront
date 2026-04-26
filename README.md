# SecretCenter Front

SecretCenter 的前端管理控制台，覆盖首版密钥管理的四条核心路径：

- 密钥列表
- 创建密钥
- 创建成功后的 token 一次性展示
- 凭证解析

## Quick Start

```bash
npm install
npm run dev
```

默认开发地址以 Vite 控制台输出为准，开发环境会通过 Vite 代理转发到本地后端。

如果需要显式指定后端地址，可在根目录创建 `.env.local`：

```bash
VITE_API_BASE_URL=http://localhost:8080
```

## Routes

- `/secrets`：密钥列表
- `/secrets/new`：创建密钥
- `/secrets/new/success`：创建成功结果页，仅依赖内存中的一次性 token
- `/secrets/:name`：密钥详情
- `/credentials/resolve`：凭证解析
- `/docs/api`：接口说明

## Scripts

- `npm run dev`：启动开发服务器
- `npm run build`：执行 TypeScript 构建和 Vite 打包
- `npm run preview`：以本机 `9091` 端口预览 `dist` 静态产物
- `npm run lint`：运行 ESLint
- `npm run test`：运行 Vitest
- `npm run generate:types`：根据 [docs/openapi.yaml](docs/openapi.yaml) 生成前端类型

## Security Notes

- token 只在创建成功页显示一次，并且只保存在内存中。
- 刷新、直接访问或离开后返回成功页，都会进入 token 已失效的结果态。
- 列表页当前只展示 token 名称与创建时间，详情页不会返回或展示 token、AK、SK。
- 凭证解析成功后的 AK/SK 默认遮罩，需手动 reveal 才会显示。

## Backend Contract

项目中的 [openapi.yaml](docs/openapi.yaml) 是前后端联调契约。公开仓库中只保留不可用示例值，真实环境地址和凭据请放在本地 `.env.local` 或部署平台配置中。

- `GET /api/v1/secrets`
- `POST /api/v1/secrets`
- `GET /api/v1/secrets/{name}`
- `POST /api/v1/credentials/resolve`
- `GET /actuator/health`

当前列表接口行为：

- 仅支持 `page`、`size`
- `page` 为后端 0-based 分页，前端内部已适配为 1-based 展示
- 每条列表项只返回 `tokenName` 与 `createdAt`
- 总数与页数通过 `totalElements`、`totalPages` 返回
