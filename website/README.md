# Tempo 100 presentation site

Small, dependency-free public landing page for `tempo100.eu`. The separate site container serves the static page on port 8080 and checks the API container over Docker's private Compose network at `/api/status`.

The existing lookup app and API stay in the `tempo100` container on port 3000. The site links to `https://api.tempo100.eu/` for lookups and to `https://api.tempo100.eu/personvern` for the privacy notice.

## Deploy on the Acer server

`compose.acer.yaml` defines both containers. After the repository's deploy branch is pulled, Compose builds and starts `tempo100-website`, bound only to `127.0.0.1:8080` on the host. It does not expose port 8080 on the LAN or internet directly.

In the Cloudflare Tunnel public hostnames, route `tempo100.eu` to `http://localhost:8080`. Keep `api.tempo100.eu` routed to `http://localhost:3000`. No router port forwarding is needed.

The site reports whether the API answers `/api/config`; it does not claim that Statens vegvesen's upstream API is healthy or that a particular trailer meets every legal requirement.
