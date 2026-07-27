# 本地补丁记录

> 记录 fork 相对上游 (kittors/codeProxy) 的本地修改。
> 上游更新后 rebase main 到 upstream/main，并更新"基于上游"列。

## 补丁清单

| 补丁 | 用途 | 关键文件 | 基于上游 | 状态 |
|------|------|----------|----------|------|
| api-keys-filters | API Keys 多列筛选 + 请求日志 CSV 导出 | `pages/api-keys/ApiKeysPage.tsx`, `pages/api-keys/components/ApiKeysFilters.tsx`, `pages/request-logs/RequestLogsPage.tsx`, `pages/request-logs/exportSummaryCsv.ts`, `packages/i18n/src/locales/en.json`, `packages/i18n/src/locales/zh-CN.json` | v0.4.20 (d7c371ea) | ✅ |

## 补丁详情

### api-keys-filters

**Commit:** `20b2397d` feat: API Keys 多列筛选与请求日志 CSV 导出

- 新增 `ApiKeysFilters` 组件，支持名称/密钥/渠道分组三列多选筛选
- 筛选结果与编辑/删除/禁用等操作通过 index mapping 映射到原始行
- 新增请求日志 CSV 导出按钮与导出工具（含公式注入防护）
- 导出 CSV 移除 API Key 列，避免敏感信息泄露
- 更新 en/zh-CN 国际化词条

**改动统计:** 6 files, +366 -11

---

## 上游同步流程

```bash
# 1. 拉取上游最新
git fetch upstream

# 2. rebase 到上游
git rebase upstream/main
# 如有冲突，解决后 git rebase --continue

# 3. 更新本文件中的"基于上游"列

# 4. 推送到 fork
git push origin main --force-with-lease
```

## 新增补丁

直接在 main 上开发提交，然后在本文件添加一条记录即可。
