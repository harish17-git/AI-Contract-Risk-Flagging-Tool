from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.styles import getSampleStyleSheet

def generate_report(results, filename):

    doc = SimpleDocTemplate(filename)

    styles = getSampleStyleSheet()

    elements = []

    for item in results:

        text = f"""
        Clause: {item['clause']}<br/>
        Risk: {item['risk_level']}<br/>
        Explanation: {item['explanation']}<br/><br/>
        """

        elements.append(
            Paragraph(text, styles["BodyText"])
        )

    doc.build(elements)