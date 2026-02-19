from flask import Blueprint, request, jsonify, send_file
from extensions import db
from model import Report, User
from datetime import datetime, date
import os
import uuid
from werkzeug.utils import secure_filename

# Create the reports blueprint
reports_bp = Blueprint("reports", __name__)

# Upload folder configuration
UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), 'uploads', 'reports')
ALLOWED_EXTENSIONS = {'pdf', 'png', 'jpg', 'jpeg', 'gif', 'doc', 'docx', 'xls', 'xlsx'}

# Ensure upload directory exists
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def get_file_size_str(size_bytes):
    """Convert bytes to human readable string"""
    if size_bytes < 1024:
        return f"{size_bytes} B"
    elif size_bytes < 1024 * 1024:
        return f"{size_bytes / 1024:.1f} KB"
    else:
        return f"{size_bytes / (1024 * 1024):.1f} MB"

@reports_bp.route("/api/reports", methods=["GET"])
def get_reports():
    """Get all reports for a specific user"""
    try:
        user_id = request.args.get('user_id')
        category = request.args.get('category')
        
        if not user_id:
            return jsonify({"error": "user_id is required"}), 400
        
        query = Report.query.filter_by(user_id=user_id)
        
        if category and category != 'all':
            query = query.filter_by(category=category)
        
        reports = query.order_by(Report.uploaded_at.desc()).all()
        
        return jsonify({
            "reports": [report.to_dict() for report in reports],
            "total": len(reports)
        }), 200
        
    except Exception as e:
        print(f"Error fetching reports: {e}")
        return jsonify({"error": str(e)}), 500

@reports_bp.route("/api/reports", methods=["POST"])
def upload_report():
    """Upload a new report"""
    try:
        # Check if file is present
        if 'file' not in request.files:
            return jsonify({"error": "No file provided"}), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({"error": "No file selected"}), 400
        
        if not allowed_file(file.filename):
            return jsonify({"error": f"File type not allowed. Allowed types: {', '.join(ALLOWED_EXTENSIONS)}"}), 400
        
        # Get form data
        user_id = request.form.get('user_id')
        title = request.form.get('title')
        description = request.form.get('description', '')
        category = request.form.get('category', 'other')
        report_date_str = request.form.get('report_date')
        
        if not user_id:
            return jsonify({"error": "user_id is required"}), 400
        
        if not title:
            return jsonify({"error": "title is required"}), 400
        
        # Parse report date
        report_date = date.today()
        if report_date_str:
            try:
                report_date = datetime.strptime(report_date_str, '%Y-%m-%d').date()
            except ValueError:
                pass
        
        # Generate unique filename
        original_filename = secure_filename(file.filename)
        file_extension = original_filename.rsplit('.', 1)[1].lower() if '.' in original_filename else ''
        stored_filename = f"{uuid.uuid4().hex}_{user_id}.{file_extension}"
        
        # Save file
        file_path = os.path.join(UPLOAD_FOLDER, stored_filename)
        file.save(file_path)
        
        # Get file size
        file_size = os.path.getsize(file_path)
        
        # Create report record
        report = Report(
            user_id=user_id,
            title=title,
            description=description,
            category=category,
            filename=original_filename,
            stored_filename=stored_filename,
            file_type=file.content_type,
            file_size=file_size,
            report_date=report_date
        )
        
        db.session.add(report)
        db.session.commit()
        
        return jsonify({
            "message": "Report uploaded successfully",
            "report": report.to_dict()
        }), 201
        
    except Exception as e:
        print(f"Error uploading report: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500

@reports_bp.route("/api/reports/<int:report_id>", methods=["GET"])
def get_report(report_id):
    """Get a specific report details"""
    try:
        report = Report.query.get(report_id)
        
        if not report:
            return jsonify({"error": "Report not found"}), 404
        
        return jsonify({"report": report.to_dict()}), 200
        
    except Exception as e:
        print(f"Error fetching report: {e}")
        return jsonify({"error": str(e)}), 500

@reports_bp.route("/api/reports/<int:report_id>/download", methods=["GET"])
def download_report(report_id):
    """Download a report file"""
    try:
        report = Report.query.get(report_id)
        
        if not report:
            return jsonify({"error": "Report not found"}), 404
        
        file_path = os.path.join(UPLOAD_FOLDER, report.stored_filename)
        
        if not os.path.exists(file_path):
            return jsonify({"error": "File not found on server"}), 404
        
        return send_file(
            file_path,
            as_attachment=True,
            download_name=report.filename,
            mimetype=report.file_type
        )
        
    except Exception as e:
        print(f"Error downloading report: {e}")
        return jsonify({"error": str(e)}), 500

@reports_bp.route("/api/reports/<int:report_id>/view", methods=["GET"])
def view_report(report_id):
    """View a report file (inline display)"""
    try:
        report = Report.query.get(report_id)
        
        if not report:
            return jsonify({"error": "Report not found"}), 404
        
        file_path = os.path.join(UPLOAD_FOLDER, report.stored_filename)
        
        if not os.path.exists(file_path):
            return jsonify({"error": "File not found on server"}), 404
        
        return send_file(
            file_path,
            as_attachment=False,
            download_name=report.filename,
            mimetype=report.file_type
        )
        
    except Exception as e:
        print(f"Error viewing report: {e}")
        return jsonify({"error": str(e)}), 500

@reports_bp.route("/api/reports/<int:report_id>", methods=["DELETE"])
def delete_report(report_id):
    """Delete a report"""
    try:
        report = Report.query.get(report_id)
        
        if not report:
            return jsonify({"error": "Report not found"}), 404
        
        # Delete file from disk
        file_path = os.path.join(UPLOAD_FOLDER, report.stored_filename)
        if os.path.exists(file_path):
            os.remove(file_path)
        
        # Delete from database
        db.session.delete(report)
        db.session.commit()
        
        return jsonify({"message": "Report deleted successfully"}), 200
        
    except Exception as e:
        print(f"Error deleting report: {e}")
        return jsonify({"error": str(e)}), 500

@reports_bp.route("/api/reports/categories", methods=["GET"])
def get_categories():
    """Get available report categories"""
    categories = [
        {"id": "ultrasound", "name": "Ultrasound / Scan", "icon": "📷"},
        {"id": "blood_test", "name": "Blood Test", "icon": "🩸"},
        {"id": "urine_test", "name": "Urine Test", "icon": "🧪"},
        {"id": "prescription", "name": "Prescription", "icon": "💊"},
        {"id": "vaccination", "name": "Vaccination", "icon": "💉"},
        {"id": "checkup", "name": "Check-up Report", "icon": "📋"},
        {"id": "diet_plan", "name": "Diet Plan", "icon": "🥗"},
        {"id": "other", "name": "Other", "icon": "📄"}
    ]
    return jsonify({"categories": categories}), 200

@reports_bp.route("/api/reports/stats", methods=["GET"])
def get_report_stats():
    """Get report statistics for a user"""
    try:
        user_id = request.args.get('user_id')
        
        if not user_id:
            return jsonify({"error": "user_id is required"}), 400
        
        # Get total count
        total = Report.query.filter_by(user_id=user_id).count()
        
        # Get count by category
        category_counts = db.session.query(
            Report.category, 
            db.func.count(Report.id)
        ).filter_by(user_id=user_id).group_by(Report.category).all()
        
        categories = {cat: count for cat, count in category_counts}
        
        # Get recent reports
        recent = Report.query.filter_by(user_id=user_id).order_by(
            Report.uploaded_at.desc()
        ).limit(5).all()
        
        return jsonify({
            "total": total,
            "by_category": categories,
            "recent": [r.to_dict() for r in recent]
        }), 200
        
    except Exception as e:
        print(f"Error fetching stats: {e}")
        return jsonify({"error": str(e)}), 500
