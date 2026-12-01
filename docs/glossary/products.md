# Products

Item master and pricing catalog. Depends on nothing; feeds inventory.

## Language

**Item**:
Sellable/stockable SKU (`products_item`) with UoM, tax, supplier/customer codes.
_Avoid_: Product (generic), stock entry

**Variant**:
Attribute-differentiated child of an item (e.g. size, batch class).
_Avoid_: Alternative item, barcode

**Price List**:
Named price book resolving item prices per context.
_Avoid_: Price (single value), pricelist setting
