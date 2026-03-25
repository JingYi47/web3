from flask import Flask, request, jsonify
import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)


# RECOMMEND THEO USER

@app.route("/recommend-user", methods=["POST"])
def recommend_user():
    data = request.json

    products = data["products"]
    behaviors = data["behaviors"]
    user_id = data["userId"]

    df_products = pd.DataFrame(products)
    df_behaviors = pd.DataFrame(behaviors)

    if df_behaviors.empty:
        return jsonify([])

    # tạo ma trận user-product
    matrix = df_behaviors.pivot_table(
        index="user",
        columns="product",
        values="score",
        fill_value=0
    )

    if user_id not in matrix.index:
        return jsonify([])

    similarity = cosine_similarity(matrix)
    sim_df = pd.DataFrame(similarity, index=matrix.index, columns=matrix.index)

    # tìm user giống nhất
    similar_users = sim_df[user_id].sort_values(ascending=False)[1:3]

    recommended_products = []

    for sim_user in similar_users.index:
        products_user = df_behaviors[df_behaviors["user"] == sim_user]["product"]

        for p in products_user:
            if p not in recommended_products:
                recommended_products.append(p)

    # map lại product
    result = df_products[df_products["_id"].isin(recommended_products)]

    return jsonify(result.to_dict(orient="records")[:6])


#CHATBOX XỊN HƠN

@app.route("/chat", methods=["POST"])
def chat():
    message = request.json.get("message", "").lower()

    if "laptop gaming" in message:
        return jsonify({
            "reply": "Bạn nên chọn laptop gaming cấu hình cao 🔥",
            "category": "laptop",
            "sort": "price-desc"
        })

    if "rẻ" in message:
        return jsonify({
            "reply": "Mình gợi ý sản phẩm giá rẻ 💸",
            "sort": "price-asc"
        })

    if "iphone" in message:
        return jsonify({
            "reply": "Bạn thích iPhone 📱",
            "category": "phone"
        })

    return jsonify({
        "reply": "Bạn có thể nói rõ hơn không 😅"
    })


if __name__ == "__main__":
    app.run(port=5000)