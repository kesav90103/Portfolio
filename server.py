"""
server.py — Local Development Server
-----------------------------------------------------------------------------
Serves the portfolio over HTTP (default: http://localhost:3000).
- Threaded HTTP server with allow_reuse_address so restarts never fail
  with TIME_WAIT errors.
- If port 3000 is already serving this portfolio, opens it directly.
- If port 3000 is used by another app, automatically picks the next free port.

Usage:
    python server.py
-----------------------------------------------------------------------------
"""

import http.server
import os
import socket
import urllib.request
import webbrowser

DEFAULT_PORT = 3000
MAX_PORT_SCAN = 20
DIRECTORY = os.path.dirname(os.path.abspath(__file__))


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def log_message(self, format, *args):
        print(f"  {self.address_string()}  {format % args}")


class ReusableThreadingHTTPServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


def is_portfolio_running(port: int) -> bool:
    """Return True if our portfolio index.html is already responding on port."""
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/", timeout=1.5) as resp:
            if resp.status == 200:
                body = resp.read(1024).decode("utf-8", errors="ignore")
                return "Chennakesava Naidu Bandaru" in body
    except Exception:
        pass
    return False


def find_available_port(start_port: int) -> int:
    for port in range(start_port, start_port + MAX_PORT_SCAN):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            try:
                s.bind(("127.0.0.1", port))
                return port
            except OSError:
                continue
    raise RuntimeError(f"No free port found in range {start_port}-{start_port + MAX_PORT_SCAN - 1}")


def run():
    if is_portfolio_running(DEFAULT_PORT):
        url = f"http://localhost:{DEFAULT_PORT}"
        print(f"\n  Portfolio server is already running at {url}")
        print("  Opening in your browser...\n")
        webbrowser.open(url)
        return

    port = find_available_port(DEFAULT_PORT)
    url = f"http://localhost:{port}"

    with ReusableThreadingHTTPServer(("127.0.0.1", port), Handler) as httpd:
        print("\n  Portfolio dev server running")
        print("  --------------------------")
        print(f"  Local:   {url}")
        print(f"  Serving: {DIRECTORY}")
        print("\n  Press Ctrl+C to stop\n")
        webbrowser.open(url)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n  Server stopped.")


if __name__ == "__main__":
    run()
