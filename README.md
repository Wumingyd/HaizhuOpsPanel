# HaizhuOpsPanel

面向独立开发者、技术团队与企业的可视化服务器运维及 AI 应用部署平台。对外落地页使用 Next.js、React 与 Tailwind CSS 构建；后端通过 SSH 提供多主机资产、站点证书、数据库、容器、任务、备份、安全审计与应用市场能力。

## 技术栈

- Next.js 15（App Router）
- React 19
- Tailwind CSS 4
- Lucide React
- 原有 Express / SSH / WebSocket 运维后端保留在 `server/`

## 本地开发

```bash
npm install
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)。

## 生产构建

```bash
npm run build
npm start
```

## 质量检查

```bash
npm run lint
npm run build
```

## 项目结构

```text
├─ app/                     # Next.js 页面、元信息与全局设计样式
├─ components/              # 落地页组件与交互式产品演示
├─ design-system/haizhuopspanel/ # ui-ux-pro-max 生成的企业设计系统
├─ legacy-public/           # 升级前的原生面板前端，完整保留
├─ server/                  # 原 Express API、SSH 与 WebSocket 后端
├─ postcss.config.mjs       # Tailwind CSS PostCSS 配置
└─ package.json
```

## 设计与体验

- 专业、简洁的深绿运维视觉，使用语义化状态色而非纯装饰色
- 响应式适配 375px、768px、1024px 与大屏桌面
- 移动端导航和可切换的产品工作流演示
- 44px 以上触控目标、清晰键盘焦点、合理标题层级
- 支持 `prefers-reduced-motion`，避免不必要的动态效果
- 静态预渲染首页，保持较小的客户端负载

## 企业运维能力

- 多主机资产指纹与异常服务巡检
- Nginx、Apache、Caddy 站点及 SSL 证书到期盘点
- MySQL、PostgreSQL、Redis、MongoDB 实例发现
- Docker 容器、镜像、网络与 Compose 应用管理
- Cron、系统 Cron 与 systemd Timers 统一任务总览
- 备份新鲜度巡检与变更前配置快照
- SSH、账户、sudo、防火墙、端口与失败登录安全基线
- SSH 公钥指纹和文件权限审计
- 登录、主机变更、应用部署与运维操作 JSONL 审计记录

## 新增 AI 应用模板

应用市场新增 DeerFlow 2.0、Wegent、InsForge、OpenAgent、RuFlo 与 CLASP，并保留原有 Open WebUI、Ollama、RAGFlow、LobeChat、New API 等模板。新增项目均使用项目官方公开的 Docker、Compose 或安装脚本路径。

调研依据见 [产品与功能调研](docs/product-research.md)。

## 原运维面板

升级前的前端已移动至 `legacy-public/`，后端实现仍保留在 `server/`。如需继续运行旧面板，可执行：

```bash
npm run start:legacy
```

旧服务已改为从 `legacy-public/` 加载静态资源，因此与新的 Next.js 落地页可以并行维护。

## License

MIT
