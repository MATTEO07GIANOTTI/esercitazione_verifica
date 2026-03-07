import os

from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS

from auth import require_roles
from db import Database

load_dotenv()

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})
db = Database()


@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'ok'})


@app.route('/votes', methods=['POST'])
@require_roles('docente')
def add_vote():
    data = request.get_json(silent=True) or {}
    student_name = data.get('student_name')
    subject = data.get('subject')
    grade = data.get('grade')

    if not student_name or not subject or grade is None:
        return jsonify({'message': 'Campi obbligatori: student_name, subject, grade'}), 400

    sql = """
        INSERT INTO grades (student_name, subject, grade)
        VALUES (%s, %s, %s)
    """
    db.execute(sql, (student_name, subject, grade))

    return jsonify({'message': 'Voto inserito correttamente'}), 201


@app.route('/votes', methods=['GET'])
@require_roles('docente', 'studente')
def get_votes():
    user = request.user

    if 'docente' in user['roles']:
        sql = "SELECT id, student_name, subject, grade, created_at FROM grades ORDER BY created_at DESC"
        votes = db.query(sql)
        return jsonify(votes)

    sql = """
        SELECT id, student_name, subject, grade, created_at
        FROM grades
        WHERE student_name = %s
        ORDER BY created_at DESC
    """
    votes = db.query(sql, (user['username'],))
    return jsonify(votes)


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.getenv('PORT', '5000')), debug=True)
