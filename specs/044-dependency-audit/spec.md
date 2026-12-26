# E08 · spec

生产依赖通过安全审计且镜像可构建。

## 验收
按 CI 标准复审两份锁，执行质量检查和镜像构建，保留报告。

[文档目录](../../docs/README.md) · [上传前完整验证](../../docs/standards/PRE_PUSH_VERIFICATION.md)

前后端均使用 npm ci。执行 npm run verify 后检查两次生产依赖审计。云端质量门禁通过后才构建镜像，禁止推送镜像。
