CREATE TABLE visitors (id TEXT PRIMARY KEY, created_at TEXT NOT NULL);
CREATE TABLE evidence (id TEXT PRIMARY KEY, owner TEXT NOT NULL, title TEXT NOT NULL, kind TEXT NOT NULL, body TEXT NOT NULL, date TEXT NOT NULL, sha256 TEXT NOT NULL, locator TEXT NOT NULL);
CREATE TABLE pending_actions (id TEXT PRIMARY KEY, owner TEXT NOT NULL, payload TEXT NOT NULL, expires_at TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending');
CREATE TABLE tasks (id TEXT PRIMARY KEY, owner TEXT NOT NULL, action_id TEXT NOT NULL UNIQUE, title TEXT NOT NULL, evidence_ids TEXT NOT NULL, assignee TEXT NOT NULL, priority TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE TABLE audit_events (id TEXT PRIMARY KEY, owner TEXT NOT NULL, action_id TEXT NOT NULL, event TEXT NOT NULL, details TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE INDEX evidence_owner ON evidence(owner);
CREATE INDEX tasks_owner ON tasks(owner);
CREATE INDEX audit_owner ON audit_events(owner);
