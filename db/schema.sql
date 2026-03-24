CREATE TABLE entities (
    id VARCHAR(64) PRIMARY KEY,
    state VARCHAR(64) NOT NULL,
    version INTEGER NOT NULL CHECK (version > 0)
);

CREATE UNIQUE INDEX entity_version_unique
ON entities(id, version);