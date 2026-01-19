// Copyright (c) 2026, NRS and contributors
// For license information, please see license.txt

function update_total_amount(frm) {
    let total_distance = 0;

    (frm.doc.items || []).forEach(item => {
        total_distance += flt(item.distance);
    });

    console.log("Recalculated Total Distance:", total_distance);

    // total = distance * rate (same as python)
    let rate = flt(frm.doc.rate);
    let total = total_distance * rate;

    frm.set_value('total', total);
}

frappe.ui.form.on("Ride Bokking", {
    refresh(frm) {
        update_total_amount(frm);
    },

    rate(frm) {
        update_total_amount(frm);
    }
});

frappe.ui.form.on("Ride Booking Item", {
    distance(frm, cdt, cdn) {
        let row = locals[cdt][cdn];
        console.log("Row Name:", row.name);
        console.log("Distance:", row.distance);
        console.log("Full Row Object:", row);

        update_total_amount(frm);
    }
});
