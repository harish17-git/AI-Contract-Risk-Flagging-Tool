from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os

from contract_parser import extract_text
from ai_analysis import analyze_clause
from risk_scoring import calculate_risk_score
from pdf_report import generate_report

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)


# Home Route
@app.route("/")
def home():
    return "AI Contract Risk Flagging Backend Running"


# Upload + Analyze Contract
@app.route("/upload", methods=["POST"])
def upload_contract():

    try:

        # Check file upload
        if "file" not in request.files:
            return jsonify({
                "error": "No file uploaded"
            }), 400

        file = request.files["file"]

        # Check empty filename
        if file.filename == "":
            return jsonify({
                "error": "No selected file"
            }), 400

        # Save uploaded file
        filepath = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )

        file.save(filepath)

        # Extract contract text
        text = extract_text(filepath)

        # Split into clauses
        clauses = text.split("\n")

        analyzed_results = []

        # Analyze each clause
        for clause in clauses:

            clause = clause.strip()

            # Skip empty lines
            if not clause:
                continue

            risks = analyze_clause(clause)

            for risk in risks:

                analyzed_results.append({

                    "clause": clause,

                    "keyword": risk["keyword"],

                    "risk_level": risk["risk_level"],

                    "color": risk["color"],

                    "explanation": risk["explanation"]

                })

        # Calculate overall score
        risk_score = calculate_risk_score(
            analyzed_results
        )

        # Risk Category
        if risk_score >= 70:
            risk_category = "HIGH RISK"

        elif risk_score >= 40:
            risk_category = "MEDIUM RISK"

        else:
            risk_category = "LOW RISK"

        return jsonify({

            "filename": file.filename,

            "overall_risk_score": risk_score,

            "risk_category": risk_category,

            "results": analyzed_results

        })

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500


# Download PDF Report
@app.route("/download-report", methods=["POST"])
def download_report():

    try:

        data = request.json

        results = data["results"]

        report_path = "contract_report.pdf"

        generate_report(results, report_path)

        return send_file(
            report_path,
            as_attachment=True
        )

    except Exception as e:

        return jsonify({
            "error": str(e)
        }), 500


# Run Flask Server
if __name__ == "__main__":
    app.run(debug=True)