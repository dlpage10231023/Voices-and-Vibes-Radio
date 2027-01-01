# Project architecture

- Spotlight admin writes go through the `spotlight-admin` Lovable Cloud function, which verifies a server-held password and signed expiring session on every write; this keeps the shared admin gate from granting public write access.
- Do not revoke direct Spotlight write access until the owner confirms successful sign-in and the updated admin page is published, because preview and published pages share one Lovable Cloud instance.