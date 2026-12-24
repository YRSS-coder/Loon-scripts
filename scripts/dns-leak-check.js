// Loon 版：generic 脚本（节点列表长按触发），结果以卡片展示
// DNS 自检面板脚本（Surge generic/Panel）
// 展示 Surge 当前 DNS 服务器、网络类型与出口 IP，判断 DNS 是否走预期路径。
// 外联域名：ip-api.com（查出口 IP 归属，与 Network Info Panel 同类）
let finished = false;
const title = (() => {
  try {
    const m = (typeof $argument==="object"&&$argument&&$argument.title) ? [null,encodeURIComponent($argument.title)] : String($argument || "").match(/(?:^|&)title=([^&]*)/);
    return m ? decodeURIComponent(m[1]) : "DNS 自检";
  } catch (e) { return "DNS 自检"; }
})();
const done = (content, alert) => {
  if (finished) return;
  finished = true;
  $done({ title, htmlMessage: "<p>" + content.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\n/g,"<br/>") + "</p>" });
};
setTimeout(() => done("检测超时，稍后再点一次", true), 12000);
try {
  const net = $network || {};
  const dns = (net.dns || []).join(", ") || "未知";
  const wifi = net.wifi && net.wifi.ssid ? `Wi-Fi ${net.wifi.ssid}` : "蜂窝";
  $httpClient.get({ url: "http://ip-api.com/json/?fields=status,country,countryCode,isp,query", timeout: 8000 }, (err, resp, data) => {
    try {
      if (err || !resp || resp.status !== 200 || !data) return done(`网络：${wifi}\nDNS：${dns}\n出口 IP 查询失败`, true);
      const j = JSON.parse(data);
      const cn = j.countryCode === "CN";
      done(`网络：${wifi}\nDNS：${dns}\n出口：${j.query} ${j.country || ""} ${j.isp || ""}` + (cn ? "\n⚠️ 出口在国内，检查分流" : "\n✅ 出口在海外"), cn);
    } catch (e) { done("检测失败：" + e.message, true); }
  });
} catch (e) { done("检测失败：" + e.message, true); }
