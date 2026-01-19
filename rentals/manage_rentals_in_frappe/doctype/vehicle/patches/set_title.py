import frappe

def execute():
    if not frappe.db.table_exists("Vehicle"):
        return

    if not frappe.db.has_column("Vehicle", "title"):
        return

    vehicles = frappe.db.get_all(
        "Vehicle",
        fields=["name", "make", "model", "year"]
    )

    for v in vehicles:
        title = f"{v.make} {v.model}, {v.year}"
        frappe.db.set_value("Vehicle", v.name, "title", title)
