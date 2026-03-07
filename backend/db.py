import os
from contextlib import contextmanager

import pymysql
from pymysql.cursors import DictCursor


class Database:
    """Wrapper semplificato per connessione e query MySQL/PyMySQL."""

    def __init__(self):
        self.config = {
            "host": os.getenv("DB_HOST", "localhost"),
            "port": int(os.getenv("DB_PORT", "3306")),
            "user": os.getenv("DB_USER", "root"),
            "password": os.getenv("DB_PASSWORD", "root"),
            "database": os.getenv("DB_NAME", "registro_elettronico"),
            "cursorclass": DictCursor,
            "autocommit": False,
        }

    @contextmanager
    def connection(self):
        conn = pymysql.connect(**self.config)
        try:
            yield conn
            conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()

    def query(self, sql, params=None, fetch_all=True):
        with self.connection() as conn:
            with conn.cursor() as cursor:
                cursor.execute(sql, params or ())
                if cursor.description:
                    return cursor.fetchall() if fetch_all else cursor.fetchone()
                return {"affected_rows": cursor.rowcount}

    def execute(self, sql, params=None):
        return self.query(sql, params=params, fetch_all=False)
