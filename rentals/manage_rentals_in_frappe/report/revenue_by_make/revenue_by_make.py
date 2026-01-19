import frappe

def execute(filters=None):
    columns = get_columns()
    data = get_data()

    chart = {
        "data": {
            "labels": [d.make for d in data],
            "datasets": [
                {
                    "name": "Total Revenue",
                    "values": [d.total_revenue for d in data],
                }
            ],
        },
        "type": "bar"
    }

    return columns, data, "Here is the revenue by vehicle make", chart


def get_columns():
    return [
        {
            "label": "Make",
            "fieldname": "make",
            "fieldtype": "Data",
            "width": 200,
        },
        {
            "label": "Total Revenue",
            "fieldname": "total_revenue",
            "fieldtype": "Currency",
            "width": 150,
        },
    ]


def get_data():
    return frappe.db.sql(
        """
        SELECT
            v.make AS make,
            SUM(rb.total) AS total_revenue
        FROM `tabRide Bokking` rb
        LEFT JOIN `tabVehicle` v ON v.name = rb.vehicle
        GROUP BY v.make
        """,
        as_dict=True,
    )
