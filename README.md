# Loon-scripts

Loon 插件仓库，由 Surge 模块（surge-scripts）转换而来。要求 Loon 3.5.1+。

## 安装

Loon → 配置 → 插件 → + → 填入插件 raw 链接：

`https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/<插件名>.plugin`

或用导入链接：`https://www.nsloon.com/openloon/import?plugin=<raw链接URL编码>`

## 插件

| 插件 | 功能 | 触发 |
|---|---|---|
| google-redirect | Google.cn 全服务重定向 .com | 自动（需 MITM） |
| nicegram-premium | Nicegram 会员字段改写（本地显示） | 自动（需 MITM） |
| spotify-premium | Spotify 会员配置/去广告/歌词补全翻译 | 自动（需 MITM） |
| dns-leak-check | DNS 服务器、网络、出口 IP 自检 | 节点列表长按节点 |
| sub-traffic | 多订阅流量监控+每日 09:00 低量告警，参数填 名称::链接 | 长按节点 / 定时 |
| media-ai-unlock | YouTube/Netflix/Disney+/ChatGPT/Claude/Gemini 解锁检测 | 长按节点 |
| ipcheck | 双源 IP 质检，检测站点统一走 PROXY | 长按节点 |

说明：Surge 面板类插件在 Loon 改为 generic 脚本（长按节点触发，结果卡片展示）；
sub-traffic 去掉了 Surge 专属的 mitce 本机累计消耗行；ipcheck 的远程规则集展开为插件内本地规则（129 条，PROXY）。

## 未转换（依赖 Surge 独有 API，Loon 无对应接口）

- ip-group-purity（IP 纯净度批检）：需枚举策略组节点逐个指定出口发请求
- tailscale-retry（Tailscale 重连）：需改 Surge [Tailscale] 配置段
- network-info（Network Info Panel）：深度依赖 Surge 环境信息
