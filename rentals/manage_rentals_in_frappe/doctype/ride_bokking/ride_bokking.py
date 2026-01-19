from frappe.model.document import Document
import frappe

class RideBokking(Document):

    def validate(self):
        total_distance = 0

        for item in self.items:
            total_distance += item.distance or 0

        self.total = total_distance * self.rate
