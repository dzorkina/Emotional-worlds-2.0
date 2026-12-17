import json
import re
from flask import Flask, request, jsonify, send_from_directory, abort
from pathlib import Path
from functools import lru_cache
from flask_cors import CORS

ROOT = Path(__file__).resolve().parents[1]
app = Flask(__name__, static_folder=None)
CORS(app)

# готовая модель эмоций
MODEL_NAME = "j-hartmann/emotion-english-distilroberta-base"
@lru_cache(maxsize=1)
def classifier():
    from transformers import pipeline
    return pipeline("text-classification", model=MODEL_NAME)

# Canonical scene and phrase data also work in the standalone browser edition.
GUIDE = json.loads((ROOT / "guide.js").read_text(encoding="utf-8").removeprefix("const guide = ").strip().removesuffix(";"))

def detect_self_harm(text):
    normal = text.lower().replace("’", "'")
    return any(re.search(pattern, normal) for pattern in GUIDE["supportPatterns"])

def map_emotion(label, text):
    normalized = text.lower().replace("’", "'")
    for clause in reversed(re.split(r"[.,;!?]|\bbut\b", normalized)):
        for category, pattern in GUIDE["refinements"]:
            for match in re.finditer(r"\b(?:" + pattern + r")\b", clause):
                if not re.search(r"\b(?:not|never|no longer|isn't|wasn't|don't)(?:\s+[\w']+){0,2}\s*$", clause[:match.start()]):
                    return category
    return label

def choose_world(emotion, text):
    clauses = re.split(r"[.,;!?]|\bbut\b", text.lower().replace("’", "'"))
    negation = re.compile(r"\b(?:not|never|no longer|isn't|wasn't|don't)(?:\s+[\w']+){0,2}\s*$")

    def has_cue(pattern):
        return any(
            not negation.search(clause[:match.start()])
            for clause in clauses
            for match in re.finditer(r"\b(?:" + pattern + r")\b", clause)
        )

    for rule in GUIDE["worldRules"]:
        if all(has_cue(pattern) for pattern in rule["all"]):
            return rule["world"]
    return GUIDE["categories"].get(emotion, "sky")

@app.post("/process-message")
def process_message():
    data = request.get_json(silent=True) or {}
    value = data.get("text") if isinstance(data, dict) else None
    text = value.strip() if isinstance(value, str) else ""
    if len(text) > 2000:
        return jsonify({"error": "Please use up to 2000 characters."}), 400
    if not text:
        return jsonify({"error": "No text provided"}), 400

    # 1) SAFETY GATE (before model)
    if detect_self_harm(text):
        return jsonify({
            "text": text,
            "self_harm": True,
            "notice": GUIDE["supportNotice"],
            "emotion": "joy",
            "model_label": None,
            "score": None,
            "world": GUIDE["categories"]["joy"],
            "prompt": GUIDE["worlds"]["sky"][1]
        })

    # 2) NORMAL FLOW
    try:
        result = classifier()(text, truncation=True)[0]
    except (ImportError, OSError, RuntimeError):
        return jsonify({"error": "The English model is unavailable. Try again or explore a sample."}), 503
    emotion = map_emotion(result["label"], text)
    score = float(result["score"])
    world = choose_world(emotion, text)
    prompt = GUIDE["worlds"][world][1]

    return jsonify({
        "text": text,
        "self_harm": False,
        "emotion": emotion,
        "score": score,
        "model_label": result["label"],
        "world": world,
        "prompt": prompt
    })

@app.get("/")
def home():
    return send_from_directory(ROOT, "index.html")

@app.get("/<path:name>")
def assets(name):
    path = Path(name)
    if any(part.startswith(".") for part in path.parts) or path.suffix not in {
        ".webp", ".html", ".css", ".js", ".png", ".jpeg", ".ico", ".webmanifest", ".mp3"
    }:
        abort(404)
    return send_from_directory(ROOT, name)

if __name__ == "__main__":
    app.run(port=5000)
