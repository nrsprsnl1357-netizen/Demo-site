// Copyright (c) 2026, NRS and contributors
// For license information, please see license.txt

frappe.ui.form.on("Ride Order", {
    refresh(frm) {
        console.log("on refresh...");

        // Clear previous buttons
        frm.clear_custom_buttons();

        // Only in Draft and when status exists
        if (frm.doc.docstatus === 0 && frm.doc.status) {

            // ACCEPT (inside Actions)
            if (frm.doc.status !== "Accepted") {
                frm.add_custom_button(__('Accept'), () => {
                    frappe.confirm(
                        'Are you sure you want to ACCEPT this ride?',
                        () => {
                            frm.set_value('status', 'Accepted');
                            frm.save();
                        }
                    );
                }, __('Actions'));
            }

            // REJECT (inside Actions)
            if (frm.doc.status !== "Rejected") {
                frm.add_custom_button(__('Reject'), () => {
                    frappe.confirm(
                        'Are you sure you want to REJECT this ride?',
                        () => {
                            frm.set_value('status', 'Rejected');
                            frm.save();
                        }
                    );
                }, __('Actions'));
            }
        }
    }
});
