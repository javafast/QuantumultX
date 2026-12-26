let body = JSON.parse($response.body);

if (body.result && Array.isArray(body.result.charge_list)) {
    body.result.charge_list.forEach(item => {
        item.billing_cycle_id_max = "202608";
        item.billing_cycle_id_min = "202608";
        item.charge = 34214;
        item.total_charge = 34214;
    });
}

$done({ body: JSON.stringify(body) });
