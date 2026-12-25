import pymongo

client = pymongo.MongoClient("mongodb://127.0.0.1:27017/")
items = client["market"]["items"]
items.delete_many({})      # start with no documents

items.insert_many([
    {"_id": "M1", "Kind": "guitar", "Price": 80, "Strings": 6,
     "Seller": {"Name": "Mr Lee", "Stall": 12}},
    {"_id": "M2", "Kind": "plant", "Price": 12, "Light": "sun",
     "Seller": {"Name": "Mr Lee", "Stall": 12}},
    {"_id": "M3", "Kind": "teapot", "Price": 25, "Cups": 4,
     "Seller": {"Name": "Mdm Goh", "Stall": 7}},
])

print(items.find_one({"_id": "M1"}))
for item in items.find({"Price": {"$lt": 30}}).sort("Price", 1):
    print(item["Kind"], item["Price"])

result = items.update_many({"Seller.Name": "Mr Lee"},
                           {"$set": {"Seller.Stall": 20}})
print(result.modified_count, "documents changed")
print(items.count_documents({"Light": {"$exists": True}}))

items.delete_one({"_id": "M3"})
print(items.count_documents({}))
client.close()
