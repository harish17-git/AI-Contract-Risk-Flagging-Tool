def calculate_risk_score(results):

    score = 0

    for result in results:

        risk = result["risk_level"]

        if risk == "HIGH":
            score += 20

        elif risk == "MEDIUM":
            score += 10

        elif risk == "LOW":
            score += 5

    if score > 100:
        score = 100

    return score