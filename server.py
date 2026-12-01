#!/usr/bin/env python3
"""Local server for the Seven Note mystery."""

from __future__ import annotations

import glob
import json
import os
import socket
import ssl
import urllib.error
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from judge import judge, load_game_data


ROOT = Path(__file__).resolve().parent
CONFIG = ROOT / "config.json"
DEFAULT_BASE_URL = "https://api.moark.com/v1"
DEFAULT_MODEL = "internlm3-8b-instruct"
DEFAULT_HOST = "127.0.0.1"
PUBLIC_FILES = {
    "/",
    "/index.html",
    "/experience.html",
    "/index-classic.html",
    "/experience.css",
    "/styles.css",
    "/experience.js",
    "/app.js",
    "/game_data.json",
    "/favicon.svg",
    "/api/status",
}


def configure_ca_bundle() -> None:
    if os.environ.get("SSL_CERT_FILE"):
        return
    default = ssl.get_default_verify_paths().openssl_cafile
    if default and os.path.exists(default):
        return
    for candidate in [
        "/etc/ssl/cert.pem",
        *glob.glob(
            "/Library/Frameworks/Python.framework/Versions/*/lib/python*/"
            "site-packages/pip/_vendor/certifi/cacert.pem"
        ),
    ]:
        if os.path.exists(candidate):
            os.environ["SSL_CERT_FILE"] = candidate
            return


configure_ca_bundle()


def load_config() -> dict[str, str]:
    values = {}
    if CONFIG.exists():
        values = json.loads(CONFIG.read_text(encoding="utf-8"))
    return {
        "api_key": os.environ.get("MOARK_API_KEY", "").strip()
        or str(values.get("api_key", "")).strip(),
        "base_url": os.environ.get("MOARK_BASE_URL", "").strip()
        or str(values.get("base_url", DEFAULT_BASE_URL)).strip(),
        "model": os.environ.get("MOARK_MODEL", "").strip()
        or str(values.get("model", DEFAULT_MODEL)).strip(),
    }


CONFIG_VALUES = load_config()


def call_model(prompt: str, timeout: int = 90) -> str:
    if not CONFIG_VALUES["api_key"]:
        raise RuntimeError("未配置 API Key；本地判定与评分不受影响。")
    payload = {
        "model": CONFIG_VALUES["model"],
        "messages": [
            {
                "role": "system",
                "content": "你是悬疑短篇编辑。只能使用已经核验的事实，不得修改凶手、动机、证据或分数。",
            },
            {"role": "user", "content": prompt},
        ],
        "max_tokens": 700,
        "temperature": 0.45,
    }
    request = urllib.request.Request(
        CONFIG_VALUES["base_url"].rstrip("/") + "/chat/completions",
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        headers={
            "Authorization": "Bearer " + CONFIG_VALUES["api_key"],
            "Content-Type": "application/json; charset=utf-8",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            body = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as error:
        detail = error.read().decode("utf-8", errors="replace")[:500]
        raise RuntimeError(f"模型请求失败（HTTP {error.code}）：{detail}") from error
    return (body["choices"][0]["message"].get("content") or "").strip()


def build_report_prompt(result: dict) -> str:
    data = load_game_data()
    clue_map = {clue["id"]: clue for clue in data["clues"]}
    evidence = "\n".join(
        f"- {clue_map[item]['time']} | {clue_map[item]['source']} | {clue_map[item]['title']}"
        for item in result["source_ids"]
    )
    template = (ROOT / data["prompt_file"]).read_text(encoding="utf-8")
    return template.format(
        score=result["score"],
        grade=result["grade"],
        culprit=result["culprit"]["name"],
        motive=result["motive"]["label"],
        evidence=evidence,
        truth=result["truth"],
    )


def local_network_address() -> str | None:
    """Return the address other devices on the same Wi-Fi can use."""
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as probe:
            probe.connect(("10.255.255.255", 1))
            address = probe.getsockname()[0]
        return address if not address.startswith("127.") else None
    except OSError:
        return None


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, format: str, *args) -> None:
        print(f"[seven-note] {self.address_string()} {format % args}")

    def send_json(self, payload: dict, status: int = 200) -> None:
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def public_path(self) -> str | None:
        path = urllib.parse.unquote(urllib.parse.urlsplit(self.path).path)
        if path in PUBLIC_FILES:
            return path
        if path.startswith("/assets/") and Path(path).suffix in {".svg", ".wav"}:
            return path
        return None

    def reject_private_path(self) -> None:
        self.send_error(404, "File not found")

    def read_json(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0 or length > 64_000:
            raise ValueError("请求内容为空或过大")
        payload = json.loads(self.rfile.read(length).decode("utf-8"))
        if not isinstance(payload, dict):
            raise ValueError("请求必须是 JSON 对象")
        return payload

    def do_GET(self) -> None:
        if self.public_path() is None:
            self.reject_private_path()
            return
        if self.path == "/api/status":
            self.send_json(
                {
                    "ok": True,
                    "ai_ready": bool(CONFIG_VALUES["api_key"]),
                    "judge": "deterministic",
                }
            )
            return
        super().do_GET()

    def do_HEAD(self) -> None:
        if self.public_path() is None:
            self.reject_private_path()
            return
        super().do_HEAD()

    def do_POST(self) -> None:
        if self.path not in ("/api/judge", "/api/report"):
            self.send_json({"error": "Not found"}, 404)
            return
        try:
            payload = self.read_json()
            result = judge(payload)
            if self.path == "/api/judge":
                self.send_json({"result": result})
                return
            if self.client_address[0] not in {"127.0.0.1", "::1"}:
                self.send_json(
                    {"error": "AI 结案叙述只在运行游戏的本机可用。", "result": result},
                    403,
                )
                return
            if not CONFIG_VALUES["api_key"]:
                self.send_json({"error": "AI 结案陈词未启用。", "result": result}, 503)
                return
            report = call_model(build_report_prompt(result))
            self.send_json(
                {
                    "report": report,
                    "model": CONFIG_VALUES["model"],
                    "generated": True,
                    "judge": "deterministic",
                    "result": result,
                }
            )
        except Exception as error:
            self.send_json({"error": str(error)}, 500)


def main() -> None:
    host = os.environ.get("HOST", DEFAULT_HOST).strip() or DEFAULT_HOST
    port = int(os.environ.get("PORT", "8790"))
    server = ThreadingHTTPServer((host, port), Handler)
    print("第七个音")
    print(f"本机打开 http://127.0.0.1:{port}")
    if host == "0.0.0.0":
        address = local_network_address()
        if address:
            print(f"同一 Wi-Fi 的手机打开 http://{address}:{port}")
        else:
            print("同一 Wi-Fi 打开 http://<这台电脑的局域网 IP>:" + str(port))
    print("评分：确定性规则")
    print("AI 结案陈词：" + ("已配置" if CONFIG_VALUES["api_key"] else "未配置"))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n服务已停止")


if __name__ == "__main__":
    main()
