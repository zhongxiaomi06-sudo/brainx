# E01 · spec

工作台正式同步必须明确指定来源，样例不得污染正式职位。

## 验收
模拟 HTTP 和 SQLite，覆盖缺省、错误来源、双向混入和预演。

## 操作与限制

[文档书](../../docs/README.md) · [前端审核](../../docs/frontend-reviews/README.md) · [验证规则](../../docs/standards/PRE_PUSH_VERIFICATION.md)

工作台调用必须传入 feishu。命令行通过 `npm run sync -- --source fixture --dry-run` 只读检查样例。写入样例仅允许显式选择非生产内存库。已有样例批次且读取行数大于零的数据库会拒绝新的正式职位写入。上线前应确认目标库来源，历史记录未清理。空批次不引入职位，保留同步状态记录。

## 2026-12-27 本地验证

- `node --test tests/{bridge,feedback-loop,framework,policy-1.1,sync-source,versioned-job-facts,visibility,mcp-write-guard}.test.mjs` 退出 0，74 项通过。内存与临时磁盘库、模拟飞书形状的数据、真实本地 HTTP 请求。未连接生产。
- 取所有调用 runSync 的测试和 mcp-write-guard，中文路径退出 1，448/449。原始 4902b9a 归档在中文目录复现 ranking-label-window 的 CLI 入口失败，英文目录原版 7/7，通过本次修改后的英文目录 449/449，退出 0。两处 CLI 使用 URL pathname 与本地路径直接比较，本轮未修改排名脚本。
- `npm run verify:quick` 退出 1，13/16。已有 brainx-api.ts 和 cockpit-radar-data.ts 行数例外到期，展示页等超长行例外到期，prd_extracted.txt 行尾空格。前端 ESLint、类型与适配测试通过。未运行推送前整套检查，暂不可 push。
