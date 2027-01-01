# Project architecture

- Spotlight admin writes go through the `spotlight-admin` Lovable Cloud function, which verifies a server-held password and signed expiring session on every write; this keeps the shared admin gate from granting public write access.
- Keep direct Spotlight write privileges revoked for public and signed-in clients; only the server-verified admin function manages tracks, because preview and published pages share one Lovable Cloud instance.