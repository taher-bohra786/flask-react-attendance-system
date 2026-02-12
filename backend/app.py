from flask import Flask
from flask_cors import CORS
from extensions import db, jwt
from routes.auth import auth_bp
from routes.events import events_bp
from routes.attendance import attendance_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object("config.Config")

    CORS(app)
    db.init_app(app)
    jwt.init_app(app)

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(events_bp, url_prefix="/api/events")
    app.register_blueprint(attendance_bp, url_prefix="/api/attendance")

    print(app.url_map)   # 👈 ADD THIS

    return app




app = create_app()

@app.route("/")
def test_root():
    return {"status": "running"}


if __name__ == "__main__":
    app.run(debug=True)
