import os
from functools import wraps

import requests
from flask import jsonify, request
from jose import JWTError, jwt

KEYCLOAK_SERVER_URL = os.getenv("KEYCLOAK_SERVER_URL", "http://localhost:8080")
KEYCLOAK_REALM = os.getenv("KEYCLOAK_REALM", "registro-realm")
KEYCLOAK_AUDIENCE = os.getenv("KEYCLOAK_AUDIENCE", "registro-api")


class KeycloakAuth:
    def __init__(self):
        self.jwks = None

    def _load_jwks(self):
        jwks_url = f"{KEYCLOAK_SERVER_URL}/realms/{KEYCLOAK_REALM}/protocol/openid-connect/certs"
        response = requests.get(jwks_url, timeout=10)
        response.raise_for_status()
        return response.json()

    def decode_token(self, token):
        if self.jwks is None:
            self.jwks = self._load_jwks()

        headers = jwt.get_unverified_header(token)
        key = next((k for k in self.jwks["keys"] if k["kid"] == headers["kid"]), None)
        if key is None:
            raise JWTError("Impossibile trovare la chiave pubblica")

        return jwt.decode(
            token,
            key,
            algorithms=["RS256"],
            audience=KEYCLOAK_AUDIENCE,
            issuer=f"{KEYCLOAK_SERVER_URL}/realms/{KEYCLOAK_REALM}",
        )


auth_service = KeycloakAuth()


def extract_token():
    authorization = request.headers.get("Authorization", "")
    if not authorization.startswith("Bearer "):
        return None
    return authorization.split(" ", maxsplit=1)[1]


def require_roles(*roles):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            token = extract_token()
            if not token:
                return jsonify({"message": "Token mancante"}), 401

            try:
                payload = auth_service.decode_token(token)
            except Exception as exc:
                return jsonify({"message": f"Token non valido: {str(exc)}"}), 401

            user_roles = payload.get("realm_access", {}).get("roles", [])
            if roles and not any(role in user_roles for role in roles):
                return jsonify({"message": "Accesso negato"}), 403

            request.user = {
                "username": payload.get("preferred_username"),
                "roles": user_roles,
            }
            return fn(*args, **kwargs)

        return wrapper

    return decorator
