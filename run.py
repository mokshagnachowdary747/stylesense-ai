"""
StyleSense AI - Ultra-Fast Launcher.
Starts the application with minimal latency and opens your browser immediately.
Usage:
    python run.py
"""

import os
import sys
import subprocess
import time
import socket
import webbrowser
import signal

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.join(ROOT_DIR, "frontend")
BACKEND_DIR = os.path.join(ROOT_DIR, "backend")

# Node portable fallback
NODE_PATH = r"C:\Users\sama\node_bin\node-v20.18.0-win-x64"
if os.path.exists(NODE_PATH) and NODE_PATH not in os.environ.get("PATH", ""):
    os.environ["PATH"] = NODE_PATH + os.pathsep + os.environ.get("PATH", "")

os.environ["PYTHONPATH"] = ROOT_DIR + os.pathsep + os.environ.get("PYTHONPATH", "")

def is_port_open(port: int) -> bool:
    try:
        with socket.create_connection(("127.0.0.1", port), timeout=0.15):
            return True
    except (socket.timeout, ConnectionRefusedError, OSError):
        return False

def wait_for_port(port: int, timeout: float = 8.0) -> bool:
    start = time.time()
    while time.time() - start < timeout:
        if is_port_open(port):
            return True
        time.sleep(0.08)
    return False

def main():
    print("=" * 60)
    print("   StyleSense AI — Personal AI Fashion Stylist (Fast Mode)")
    print("=" * 60)

    # Launch Backend (FastAPI)
    print(">> Launching Backend API on http://127.0.0.1:8000 ...")
    backend_proc = subprocess.Popen(
        [sys.executable, "-m", "uvicorn", "backend.main:app", "--host", "127.0.0.1", "--port", "8000"],
        cwd=ROOT_DIR,
        env=os.environ.copy()
    )

    # Launch Frontend (Vite)
    print(">> Launching Frontend Web App on http://127.0.0.1:5173 ...")
    npm_cmd = "npm.cmd" if os.name == "nt" else "npm"
    frontend_proc = subprocess.Popen(
        [npm_cmd, "run", "dev"],
        cwd=FRONTEND_DIR,
        env=os.environ.copy()
    )

    # Fast wait for frontend or backend port
    ready_port = 5173 if wait_for_port(5173, timeout=5.0) else (8000 if wait_for_port(8000, timeout=4.0) else 5173)
    target_url = f"http://127.0.0.1:{ready_port}"

    print("\n" + "=" * 60)
    print(f"READY: StyleSense AI is live at {target_url}")
    print(f"       Backend API docs at http://127.0.0.1:8000/docs")
    print("=" * 60)
    print("Press Ctrl+C in this terminal to stop both servers.\n")

    try:
        webbrowser.open(target_url)
    except Exception:
        pass

    def cleanup(sig=None, frame=None):
        print("\nStopping servers...")
        try:
            backend_proc.terminate()
        except Exception:
            pass
        try:
            frontend_proc.terminate()
        except Exception:
            pass
        print("StyleSense AI stopped.")
        sys.exit(0)

    signal.signal(signal.SIGINT, cleanup)
    signal.signal(signal.SIGTERM, cleanup)

    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        cleanup()

if __name__ == "__main__":
    main()
