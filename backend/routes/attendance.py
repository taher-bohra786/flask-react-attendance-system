from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

attendance_bp = Blueprint("attendance", __name__)

@attendance_bp.route("/submit", methods=["POST"])
@jwt_required()
def submit_attendance():
    current_user = get_jwt_identity()
    data = request.json

    return jsonify({
        "message": f"Attendance submitted by {current_user}",
        "count": len(data.get("members", []))
    })
