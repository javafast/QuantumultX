/**
 * Quantumult X — 请求改写：让后端只返回 8 月账单
 *
 * 重写规则（[rewrite_local]）：
 *   ^https?:\/\/flyingdutchman\.4009515151\.com\/nf\/v2\/bill\/period_bill - script-request-body keep_aug_request.js
 *
 * 思路：把 bill_start_month / bill_end_month 都改成 202608，
 *      后端直接只返回 8 月账单，比过滤响应体更干净（不会有残留的 total / 分页信息）。
 */

const TARGET = "202608";   // ← 目标账期：8 月。改月份只改这一行

try {
  const body = JSON.parse($request.body);
  body.bill_start_month = TARGET;
  body.bill_end_month = TARGET;
  console.log("keep_aug: 请求账期已改为 " + TARGET + " ~ " + TARGET);
  $done({ body: JSON.stringify(body) });
} catch (e) {
  console.log("keep_aug: 请求体解析失败，原样放行 " + e);
  $done({});
}
