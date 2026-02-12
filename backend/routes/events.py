from flask import Blueprint, jsonify

events_bp = Blueprint("events", __name__)

@events_bp.route("/next", methods=["GET"])
def get_next_event():
    return jsonify({
        "name": "Urus Sharif",
        "hijriDate": "15 Mi Shaban 1447",
        "gregorianDate": "2 Feb 2026",
        "venue": "Fakhri Hills Markaz"
    })
