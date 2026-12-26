/**
 * Quantumult X — period_bill 响应体过滤：只显示 8 月账单
 *
 * 重写规则（[rewrite_local]）：
 *   ^https?:\/\/flyingdutchman\.4009515151\.com\/nf\/v2\/bill\/period_bill - script-response-body keep_aug_response.js
 *
 * 真实返回结构：
 *   { "code":200, "message":"",
 *     "result": { "bill_list":[ { "billing_cycle_id":"202607", ... },
 *                                { "billing_cycle_id":"202608", ... }, ... ],
 *                 "total_pages":1 } }
 *
 * 逻辑：逐条 if 判断 billing_cycle_id，不是目标账期的直接剔除，
 *       剩下的交给小程序显示 → 页面就只剩 8 月。
 */

const TARGET = "202608";   // ← 目标账期：8 月。改月份只改这一行
console.log('进来了')
try {
  const body = JSON.parse($response.body);

  // 只有当返回体里确实有 bill_list 时才处理
  if (body && body.result && Array.isArray(body.result.bill_list)) {

    const list = body.result.bill_list;
    const keep = [];

    for (const item of list) {
      // if：账期等于 8 月 → 保留
      if (item && item.billing_cycle_id === TARGET) {
        keep.push(item);
      }
      // else：其它月份 → 不保留，页面就不会显示
    }

    // 一条都没匹配上时不动原数据，避免小程序拿到空列表直接报错
    if (keep.length > 0) {
      body.result.bill_list = keep;
      console.log("keep_aug: " + TARGET + " 账单已保留，" + list.length + " 条 → " + keep.length + " 条");
      $done({ body: JSON.stringify(body) });
    } else {
      console.log("keep_aug: 未找到 " + TARGET + " 账单，原样返回");
      $done({ body: $response.body });
    }

  } else {
    console.log("keep_aug: 返回体结构不符，原样返回");
    $done({ body: $response.body });
  }

} catch (e) {
  console.log("keep_aug: 处理失败，原样返回 " + e);
  $done({ body: $response.body });
}
