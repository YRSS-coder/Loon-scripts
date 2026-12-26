# Loon-scripts

Pinned, audited Loon plugins for personal use. Upstream updates are
reviewed (diff audit) before being synced here — nothing auto-updates
into this repo. Requires Loon 3.5.1+.

## Plugins

Install in Loon via 配置 → 插件 → + → paste the raw URL.
Delete any existing plugin with the same name first.
Most plugins need MITM: generate and trust your own CA in Loon first
（配置 → 证书）, then enable MITM.

### 自建插件（self-written, converted from surge-scripts）

| Plugin | Install URL |
|---|---|
| Google全服务重定向 | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/google-redirect.plugin` |
| Nicegram Premium | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/nicegram-premium.plugin` |
| Spotify Premium | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/spotify-premium.plugin` |
| DNS 自检 | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/dns-leak-check.plugin` |
| 订阅流量 | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/sub-traffic.plugin` |
| 流媒体与 AI 解锁检测 | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/media-ai-unlock.plugin` |
| IP 质检 | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/ipcheck.plugin` |

Notes: panel-type plugins run as generic scripts in Loon — long-press a
node in the node list to trigger, results show as a card. 订阅流量
parameters take `名称::链接` (up to 4 subscriptions), plus a daily
09:00 low-traffic alert. IP 质检 routes check sites via PROXY.

### 第三方插件（audited pinned copies）

| Plugin | Install URL |
|---|---|
| 广告拦截合并版 | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/adblock-all.plugin` |
| 番茄小说去广告 | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/fanqie-novel.plugin` |
| YouTube 双语字幕 DualSubs | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/dualsubs-youtube.plugin` |
| TikTok 解锁（域名走 PROXY） | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/tiktok.plugin` |
| Safari 快捷搜索 | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/quicksearch.plugin` |
| 通用增强（skip-proxy/real-ip/MITM 排除） | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/general-enhanced.plugin` |
| DNS 增强（Host 映射与分流解析） | `https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/plugins/dns-enhanced.plugin` |

广告拦截合并版只含重写与脚本净化，纯拦截规则在下方远程规则集里，
两个要一起装才完整。MITM 名单已剔除银行/支付/政务域名与宽泛通配
（如 *.com.cn），这些 App 的开屏广告可能保留，属安全取舍。

## 远程规则集

Loon → 配置 → 规则 → 远程规则 → + → 填入链接，策略选 REJECT：

`https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/rules/adblock.list`

约 3080 条广告拦截规则（合并 AWAvenue，去重去冗余），与广告拦截合并版插件配套。

国内域名直连集（策略选 DIRECT）：

`https://raw.githubusercontent.com/YRSS-coder/Loon-scripts/main/rules/china-loon.list`

约 3700 条国内域名（blackmatrix7 China 托管版，审计后同步），放在 FINAL 前，
避免国内 App 域名落兜底走代理。
注意 Loon 本地规则优先于远程规则：本地若有 google 等关键词走代理的
规则，Google 广告域名会被本地规则先命中，需要在本地规则顶部补
googlesyndication / googleadservices / google-analytics /
googletagmanager 的 REJECT 规则。

## Layout

- `plugins/` — .plugin files, script paths point at this repo
- `scripts/` — pinned script copies (paths are stable; do not rename,
  installed plugins reference them)
- `icons/` — plugin icons; `icons/groups/` — policy group icons
- `rules/adblock.list` — ad-blocking remote rule set（合并 AWAvenue，去重去冗余约 3080 条）
- `rules/china-loon.list` — China 国内域名直连集（blackmatrix7 China 托管版，约 3700 条）

## Sources

| Plugin | Upstream |
|---|---|
| adblock-all | fmz200 合集 + Keli + BlockAdvertisers + HTTPDNS + 15 单项去广告（合并去重，外部脚本舍弃，12 个单项脚本审计后托管） |
| fanqie-novel | zqzess（纯规则+重写） |
| dualsubs-youtube | DualSubs v1.6.0（翻译走 Google/Microsoft/DeepL 接口） |
| tiktok | Semporia/TikTok-Unlock |
| quicksearch | Kelee/莫离 |
| general-enhanced, dns-enhanced | Kelee/VirgilClyne |
| 自建 7 个 | converted from [surge-scripts](https://github.com/YRSS-coder/surge-scripts) |

All third-party plugins belong to their original authors; this repo
only mirrors audited snapshots.
