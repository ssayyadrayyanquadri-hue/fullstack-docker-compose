from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/submit', methods=['POST'])
def handle_form():
    data = request.get_json() or request.form.to_dict()
    name = data.get('name', 'Guest')
    email = data.get('email', 'Not provided')
    message = data.get('message', '')

    return jsonify({
        "status": "success",
        "received": {
            "name": name,
            "email": email,
            "message": message
        }
    }), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)