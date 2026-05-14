risk_rules = {
    "terminate": {
        "risk": "HIGH",
        "color": "red",
        "explanation": "This clause allows the agreement to end abruptly."
    },

    "liability": {
        "risk": "HIGH",
        "color": "red",
        "explanation": "The client may be legally responsible for damages."
    },

    "penalty": {
        "risk": "MEDIUM",
        "color": "yellow",
        "explanation": "Financial penalties may apply under certain conditions."
    },

    "confidential": {
        "risk": "LOW",
        "color": "green",
        "explanation": "This clause protects private information."
    },

    "breach": {
        "risk": "HIGH",
        "color": "red",
        "explanation": "Violation of terms can trigger legal consequences."
    },

    "lawsuit": {
        "risk": "HIGH",
        "color": "red",
        "explanation": "The contract may involve court-related disputes."
    },

    "indemnify": {
        "risk": "HIGH",
        "color": "red",
        "explanation": "One party agrees to cover losses or damages."
    }
}


def analyze_clause(clause):

    findings = []

    for keyword, data in risk_rules.items():

        if keyword.lower() in clause.lower():

            findings.append({
                "keyword": keyword,
                "risk_level": data["risk"],
                "color": data["color"],
                "explanation": data["explanation"]
            })

    return findings