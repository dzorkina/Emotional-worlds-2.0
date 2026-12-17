# Emotional Worlds

## Open immediately
Extract the entire ZIP and open index.html. This edition matches English phrases on the device. It needs no account, Python, or model download. Choose Worlds to explore without entering text. Feedback is sent only when submitted and needs internet access.

## Run the model edition
From this folder in a Python 3.11 environment:

    python -m pip install -r requirements.txt
    python backend/server.py

Open http://127.0.0.1:5000. First use of the classifier downloads j-hartmann/emotion-english-distilroberta-base from Hugging Face. Later runs can reuse the model cache. On a phone on the same trusted Wi-Fi, run `python -m flask --app backend.server run --host=0.0.0.0` on the computer and use its LAN address on port 5000.

## Selection
The Flask endpoint checks support phrases before classification. Otherwise it refines the pretrained model output with phrase rules. Both editions use the scene table in guide.js. The offline edition uses a small English vocabulary and defaults to Cloud Atlas if nothing matches. It cannot reproduce the predictions of DistilRoBERTa. Internal labels are kept out of the public scene descriptions. The support branch displays the notice first and opens the gentle joy world after acknowledgement.

## Art and interaction
Seven landscapes ship as individual local paintings. The world viewer keeps the original aspect ratio and limits image enlargement on wide screens. Separate browser layers animate rain and ripples, shoreline foam, a sailboat, lanterns, a balloon and a festival Ferris wheel. The gondolas stay upright as the wheel turns. Pause motion freezes the current frame. The reduced-motion setting starts the scene paused. The About page includes the author's original prototype screenshots and diagram. Feedback uses the project's existing Formspree endpoint.

## Music and playback
Each world has a local MP3 selected for the prototype. The full track repeats while the scene is playing. Press Play scene with music, then Pause or Resume. Music keeps playing when you switch tabs. Reduced motion keeps the painting still while the music plays. The soundtracks load in both the standalone and server editions.
