import os
import json
import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
# Enable CORS for cross-origin requests
CORS(app)

# On Vercel, the local filesystem is read-only.
# Ephemeral files can be written to the /tmp folder if needed.
CONTACTS_LOG_PATH = '/tmp/contacts.json'

@app.route('/api/contact', methods=['POST'])
def submit_contact():
    """
    Receives contact requests, validates input, prints to standard output
    (so it appears in the Vercel Logs console), and caches in /tmp.
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        name = data.get('name')
        email = data.get('email')
        subject = data.get('subject', 'No Subject')
        message = data.get('message')
        
        if not name or not email or not message:
            return jsonify({'error': 'Missing required fields: name, email, message'}), 400
        
        # Structure the entry
        new_entry = {
            'timestamp': datetime.datetime.now().isoformat(),
            'name': name,
            'email': email,
            'subject': subject,
            'message': message
        }
        
        # Vercel Serverless Logger: Print to stdout so it shows in Vercel Dashboard logs
        print(f"\n--- [NEW INQUIRY RECEIVED] ---\n{json.dumps(new_entry, indent=2)}\n-----------------------------")
        
        # Optionally cache in ephemeral /tmp for local simulation compatibility
        logs = []
        if os.path.exists(CONTACTS_LOG_PATH):
            try:
                with open(CONTACTS_LOG_PATH, 'r', encoding='utf-8') as f:
                    logs = json.load(f)
            except Exception:
                logs = []
                
        logs.append(new_entry)
        
        try:
            with open(CONTACTS_LOG_PATH, 'w', encoding='utf-8') as f:
                json.dump(logs, f, indent=2, ensure_ascii=False)
        except Exception as e:
            # Silently log errors if /tmp access has restrictions (Vercel won't block deployment)
            print(f"[!] Warning: Could not write cache to /tmp: {str(e)}")
            
        return jsonify({'message': 'Message recorded successfully in serverless logs'}), 200
        
    except Exception as e:
        return jsonify({'error': f"Internal server error: {str(e)}"}), 500


@app.route('/api/analyze-posture', methods=['POST'])
def analyze_posture():
    """
    Mock MoveNet Pose Estimation analyser endpoint.
    Expects JSON containing 'exercise' and 'angle' (0-180 degrees).
    Returns posture rating, accuracy score, and corrective coaching remarks.
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
            
        exercise = data.get('exercise', 'squat')
        angle = data.get('angle')
        
        if angle is None:
            return jsonify({'error': 'Missing angle value'}), 400
            
        angle = float(angle)
        
        # Analysis calculations based on workout types
        if exercise == 'squat':
            if angle >= 85 and angle <= 100:
                status = 'EXCELLENT'
                score = int(95 + (5 - abs(90 - angle)))
                suggestion = 'Perfect squat depth. Hip crease is parallel to knees. Back is neutral.'
            elif (angle >= 70 and angle < 85) or (angle > 100 and angle <= 120):
                status = 'WARNING'
                score = int(80 - abs(90 - angle) * 0.5)
                suggestion = 'Form sub-optimal. Keep knees pushed outwards and drop your hips slightly lower.'
            else:
                status = 'CRITICAL'
                score = max(30, int(50 - abs(90 - angle) * 0.6))
                suggestion = 'ALERT: Extreme joint load! Knees are collapsing or depth is too shallow. Adjust load.'
        else:
            if angle >= 80 and angle <= 110:
                status = 'EXCELLENT'
                score = 90
                suggestion = 'Form looks aligned. Joint angles match target bounds.'
            else:
                status = 'WARNING'
                score = 65
                suggestion = 'Watch balance. Adjust core engagement to realign joints.'
                
        return jsonify({
            'exercise': exercise,
            'angle': angle,
            'status': status,
            'score': score,
            'suggestion': suggestion
        }), 200
        
    except Exception as e:
        return jsonify({'error': f"API Error: {str(e)}"}), 500


@app.route('/api/detect-fall', methods=['POST'])
def detect_fall():
    """
    Elder Fall Detection simulator.
    Expects triaxial max acceleration (G force) and body tilt angle (degrees).
    Uses a threshold classification algorithm to detect sudden impact events.
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'No data provided'}), 400
            
        acceleration = data.get('acceleration')
        angle = data.get('angle')
        
        if acceleration is None or angle is None:
            return jsonify({'error': 'Missing sensor parameters: acceleration, angle'}), 400
            
        acceleration = float(acceleration)
        angle = float(angle)
        
        # Threshold: sudden G spike >= 3.0G AND posture tilt angle shifting horizontal >= 65 degrees
        is_fall = (acceleration >= 3.0) and (angle >= 65.0)
        
        threat_level = 'normal'
        if is_fall:
            threat_level = 'critical' if acceleration >= 4.0 else 'high'
            
        response_payload = {
            'alert': is_fall,
            'threat_level': threat_level,
            'acceleration': acceleration,
            'angle': angle,
            'system_time': datetime.datetime.now().isoformat()
        }
        
        if is_fall:
            print(f"[!] FALL ALERT DISPATCHED: {acceleration}G | Tilt: {angle}°")
            
        return jsonify(response_payload), 200
        
    except Exception as e:
        return jsonify({'error': f"API Error: {str(e)}"}), 500

# Vercel runs the Flask application using a WSGI handler directly.
# The global 'app' object will be picked up automatically.
if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000)
