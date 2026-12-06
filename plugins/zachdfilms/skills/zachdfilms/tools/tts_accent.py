# Free neural voice in a regional accent (Microsoft Edge read-aloud voices via edge-tts; no API key).
#   python tts_accent.py [voice] [rate]        run inside a reel folder; reads script.json, writes audio/vo_accent.mp3
#   then:  bash "$ENGINE/make.sh" . audio/vo_accent.mp3
# South Africa: en-ZA-LukeNeural (male), en-ZA-LeahNeural (female); also zu-ZA-ThembaNeural, af-ZA-WillemNeural.
# Others: en-NG-AbeoNeural, en-KE-ChilembaNeural, en-IE-ConnorNeural, en-AU-WilliamNeural, en-IN-PrabhatNeural ...
# List all:  edge-tts --list-voices      Install:  "$PY" -m pip install edge-tts
# Online service: it needs network access to speech.platform.bing.com. Kokoro stays the offline default.
import sys, os, json, asyncio
try:
    import certifi
    ca = os.environ.get("SSL_CERT_FILE") or os.environ.get("REQUESTS_CA_BUNDLE")
    if ca and os.path.exists(ca): certifi.where = lambda: ca   # behind a TLS-inspecting proxy
except ImportError: pass
import edge_tts
voice = sys.argv[1] if len(sys.argv) > 1 else "en-ZA-LukeNeural"
rate = sys.argv[2] if len(sys.argv) > 2 else "+4%"
text = " ".join(json.load(open("script.json")))
os.makedirs("audio", exist_ok=True)
asyncio.run(edge_tts.Communicate(text, voice, rate=rate).save("audio/vo_accent.mp3"))
print("wrote audio/vo_accent.mp3 with", voice, rate)
