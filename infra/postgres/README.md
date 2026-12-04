# PostgreSQL

Compose runs one PostgreSQL database for the platform and persists its data in the
`postgres-data` named volume. Database schema changes should be managed by the API
project's migrations; no schema or seed data is applied automatically yet.

The database is only attached to Compose's internal `data` network and is not
published to the host.
