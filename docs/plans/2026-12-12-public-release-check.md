# 改为公开前检查

- 日期：2026-12-12（Asia/Shanghai）
- 对应方案：[himate-prototype skill 方案](2026-12-12-himate-prototype-skill.md) 第 8 节第 5 步
- 范围：458 个跟踪文件、全部 17 个提交，以及本轮尚未提交的新文件。只读检查，未改任何文件，也未改仓库可见性。

## 未发现问题

- 跟踪文件和全部历史中没有本机路径（`/Users/…`、`/home/…`）。
- 全部历史中没有 GitHub / Figma / API token、云访问密钥或私钥。
- 跟踪文件中没有邮箱和手机号；没有 Figma 临时下载链接或带签名的临时链接。
- 本机配置 `.workbuddy/`、`*.genie`、`.env*`、`.ued-tmp/` 均被 `.gitignore` 忽略。

## 处理结果

维护者决定：P1 删除、P2 替换 key、P3 / P4 保留原样（大图压缩为 WebP）、P5 改为 noreply；采用原仓库改写历史，2026-12-17 实施，见 [ADR 0015](../decisions/0015-history-rewrite-before-public.md)。改写后全部历史中 UED 文档、Figma key、个人邮箱、被替换 PNG、本机路径均为 0。仍需在改为公开前联系 GitHub 支持清除旧提交缓存。

## 当时的检查项

| 编号 | 内容 | 位置 | 说明 | 我的建议 |
| --- | --- | --- | --- | --- |
| P1 | 企业内部 UED 原始文档（730 行，含修订记录与修订人姓名） | `docs/reference/UED-员工智能工作台V1.0.md`，自首个提交起在历史中 | 只删工作区文件不够，历史提交仍可读 | 确认能否公开；不能公开时见下方「处理方式」 |
| P2 | Figma 文件 key 与节点链接 | UED 文档（16 处）、HEAD 的 `docs/DESIGN.md`、归档 `docs/archive/2026-12-restructure/DESIGN.md`；skill 中只有文件 key 与节点号 | 能否打开取决于 Figma 文件自身的权限，链接本身会暴露文件 key | 确认 Figma 文件权限；需要隐藏时把 key 从 skill 与归档中去掉 |
| P3 | 真实企业名称与资讯标题、品牌图片 | 两端 `home-data.ts`（如「海信与东帝汶战略签约」）、首页轮播 Hisense 宣传图、报表名称 | 示例内容使用了真实企业新闻和品牌素材 | 确认可公开；否则替换为虚构示例 |
| P4 | Figma 导出素材的使用授权 | `apps/desktop-web/public/`（35MB）、`apps/mobile/public/`（18MB），最大单图 9.4MB | 设计素材是否允许公开分发需要确认 | 确认授权；同时可考虑压缩大图 |
| P5 | 提交作者信息 | 17 个提交的作者为 `yangshuo4 <41365009+ysredcity@users.noreply.github.com>` | 公开后作者姓名和邮箱随历史一起公开 | 确认可接受；否则改用 GitHub noreply 邮箱 |

## 处理方式（如 P1–P5 有不能公开的项）

1. **新建公开仓库，只放清理后的当前快照（推荐）**：私有仓库保留完整历史，公开仓库从一个干净提交开始。不改写现有历史，风险最小。
2. **改写现有仓库历史**（如 `git filter-repo`）后再改为公开：会改变全部提交哈希，所有协作者需要重新克隆，属于不可逆操作。

两种方式都由你执行或明确授权后再做。skill 的「版本：」与仓库地址需随最终的公开仓库更新。
