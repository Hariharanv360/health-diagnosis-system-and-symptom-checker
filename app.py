from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import os

app = Flask(__name__)
CORS(app)

# Load trained model
MODEL_PATH = "model.pkl"

try:
    model = pickle.load(open(MODEL_PATH, "rb"))
    print("✅ Model loaded successfully!")
except Exception as e:
    print(f"❌ Error loading model: {e}")
    model = None

@app.route("/")
def home():
    return jsonify({
        "message": "Health Diagnosis Flask API Running",
        "status": "active",
        "endpoints": {
            "/predict": "POST - Send features for prediction",
            "/health": "GET - Health check"
        }
    })

@app.route("/health", methods=["GET"])
def health_check():
    return jsonify({
        "status": "healthy",
        "model_loaded": model is not None
    })

@app.route("/predict", methods=["POST"])
def predict():
    try:
        # Get data from request
        data = request.json
        
        if "features" not in data:
            return jsonify({
                "error": "Missing 'features' in request body"
            }), 400
        
        features = data["features"]
        
        # Validate model
        if model is None:
            return jsonify({
                "error": "Model not loaded. Please train the model first."
            }), 500
        
        # Convert input to numpy array
        features_array = np.array(features).reshape(1, -1)
        
        # CUSTOM LOGIC OVERRIDES
        feature_sum = sum(features)
        
        if feature_sum == 0:
            prediction = 0
            result = "No Disease Detected"
            confidence = 100.0
            message = "No symptoms selected. You are healthy!"
        elif feature_sum >= 11:
            prediction = 1
            result = "Disease Detected"
            confidence = 100.0
            message = "High number of symptoms selected. Please consult a doctor immediately."
        else:
            # Make prediction using the model
            prediction = model.predict(features_array)[0]
            
            # Get probability if available
            try:
                probabilities = model.predict_proba(features_array)[0]
                confidence = float(max(probabilities) * 100)
            except:
                confidence = None
            
            # Determine result
            result = "Disease Detected" if prediction == 1 else "No Disease Detected"
            message = "Prediction completed successfully"
        
        response = {
            "success": True,
            "prediction": int(prediction),
            "result": result,
            "confidence": confidence,
            "message": message
        }
        
        return jsonify(response), 200
    
    except ValueError as ve:
        return jsonify({
            "error": f"Invalid input format: {str(ve)}"
        }), 400
    
    except Exception as e:
        return jsonify({
            "error": f"Prediction failed: {str(e)}"
        }), 500

if __name__ == "__main__":
    port = int(os.environ.get("FLASK_PORT", 5000))
    app.run(debug=True, host="0.0.0.0", port=port)
