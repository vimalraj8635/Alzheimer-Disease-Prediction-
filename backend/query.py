from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client['alzheimers_db']

predictions = list(db.predictions.find().sort("timestamp", -1))
users = {str(u['_id']): u for u in db.users.find()}

if not predictions:
    print("No predictions have been made yet in the database.")
else:
    print("-" * 80)
    print(f"{'User Name':<20} | {'Email':<30} | {'Image File':<15} | {'Result'}")
    print("-" * 80)
    for p in predictions:
        user_id = p.get('user_id')
        user = users.get(user_id, {})
        name = user.get('name', 'Unknown User')
        email = user.get('email', 'Unknown Email')
        filename = p.get('file_name', 'Unknown')
        result = p.get('positivity', 'Unknown')
        print(f"{name:<20} | {email:<30} | {filename:<15} | {result}")
    print("-" * 80)
