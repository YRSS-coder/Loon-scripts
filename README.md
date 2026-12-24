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

## 第三方托管插件（2026-12-25 审计后托管，先审后更新）

原第三方插件全部改为本仓托管：更新时先审计 diff 再推送，不再跟随作者 main 分支自动更新。审计明细见 loon-audit/audit.md（本地）。

| 插件 | 功能 | 来源 | 审计结论 |
|---|---|---|---|
| adblock-all | 广告拦截合并版：重写 1695 + 脚本行 51，纯规则移至 rules/adblock.list 远程规则集 3160 条 | fmz200 合集 + Keli + BlockAdvertisers + HTTPDNS + 15 单项去广告 | 规则/重写合并去重；blockAds 约 100 个外部脚本舍弃，12 个单项脚本抓回审计后托管于 scripts/ |
| dualsubs-youtube | YouTube 双语字幕/歌词 v1.6.0 | DualSubs | 脚本包下载托管；翻译走 Google/Microsoft/DeepL 接口 |
| tiktok | TikTok 域名走 PROXY | Semporia/TikTok-Unlock | 纯规则，安全 |
| quicksearch | Safari 命令式快捷搜索 | Kelee/莫离 | 纯重写无脚本 |
| general-enhanced | skip-proxy/real-ip/MITM 排除 | Kelee/VirgilClyne | 无脚本 |
| dns-enhanced | Host 映射与域名分流解析 | Kelee/VirgilClyne | 无脚本，抽查无异常指向 |

### 广告合并说明

- 合并源：blockAds(fmz200)、Remove_ads_by_keli、BlockAdvertisers、HTTPDNS.Block、菜鸟/哔哩哔哩/微博/高德/网易云/小红书/阿里云盘/顺丰/滴滴/淘宝/百度网盘/百度搜索/Keep/拼多多/YouTube 单项去广告。
- 脚本型净化：仅保留 12 个已审计托管脚本（哔哩哔哩/微博/网易云/小红书/阿里云盘/淘宝/百度搜索/拼多多/YouTube）；blockAds 合集内约 100 个多作者外部脚本全部舍弃，对应 App 的脚本净化失效，规则/重写拦截不受影响。
- kelee.one 的 4 条 jq_file 重写因抓取被拦舍弃（高德 2 条、哔哩哔哩 2 条）。
- MITM 主机名合并 1016 个，真机观察耗电与兼容。
- 已删除不托管：Kelee Spotify（与自研重复）、节点检测工具（与自研重复）、Sub-Store/Script-Hub/远程资源转换器/订阅合集（工具型，作用与风险见审计表）。

## 目录
- `plugins/` 14 个插件；`scripts/` 托管脚本；`icons/` 插件图标 14 + `icons/groups/` 策略组图标 7；`rules/adblock.list` 广告远程规则集（3160 条，去重去冗余）。
- MITM 名单不含银行/支付/政务域名与宽泛通配（如 *.com.cn）。
