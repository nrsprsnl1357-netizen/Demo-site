import frappe

@frappe.whitelist(allow_guest=True)
def get_emojis():
    return [
        "😀"
    ]
def throw_emoji(doc, event):
    frappe.throw("Here is an emoji for you! 😀")