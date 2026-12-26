let body = JSON.parse($response.body);

if (body.result && Array.isArray(body.result.bill_list)) {
    body.result.bill_list = body.result.bill_list.filter(
        item => item.billing_cycle_id === "202608"
    );
}

$done({ body: JSON.stringify(body) });
