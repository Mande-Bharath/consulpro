# Ubuntu VPS Deployment

This guide deploys the complete project with Docker Compose and Caddy HTTPS.

## Render (free tier)

The root `render.yaml` Blueprint deploys all four web services on Render's free
compute plan. Connect the GitHub repository
[`Mande-Bharath/consulpro`](https://github.com/Mande-Bharath/consulpro) as a
Blueprint and use the repository's root `render.yaml`.

The `ANTHROPIC_API_KEY` is optional and is not required for deployment. Add it
to the Knowledge Brain service's environment in the Render Dashboard only if
live Claude vision calls are needed. The Blueprint generates `TASK1_API_KEY`
and wires it to the dependent services. The services use their public HTTPS
addresses to communicate because free web services cannot receive private
network requests.

Free web services spin down after 15 minutes without inbound traffic and can
take about a minute to start again. Their filesystems are ephemeral: SQLite
databases, generated exports, and in-memory Inbox Agent data can be lost when a
service restarts, spins down, or redeploys. The four services also share the
workspace's 750 free instance hours per calendar month; exceeding this limit
suspends free services until the next month. This setup is for demos and
experimentation, not production or durable data.

## 1. Provision a server

Use Ubuntu 22.04 or 24.04 with at least:

- 2 GB RAM
- 2 CPU cores
- 20 GB storage
- Ports 22, 80, and 443 enabled

Create a DNS A record pointing your domain to the server IP:

```text
A  ai.example.com  SERVER_PUBLIC_IP
```

If DNS or a domain is not ready, use `DOMAIN=localhost` temporarily.

## 2. Install Docker

Run these commands on the Ubuntu server:

```bash
sudo apt-get update
sudo apt-get install -y ca-certificates curl git make
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc

echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | sudo tee /etc/apt/sources.list.d/docker.list >/dev/null

sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo usermod -aG docker "$USER"
```

Log out and back in, then verify:

```bash
docker version
docker compose version
```

## 3. Upload the project

Replace the repository URL with the real Git remote:

```bash
git clone <repository-url> ai-consultant
cd ai-consultant
```

Alternative upload method:

```bash
scp -r "." user@SERVER_PUBLIC_IP:/home/user/ai-consultant
```

## 4. Configure production environment

```bash
cp .env.example .env
chmod 600 .env
nano .env
```

Set secure values:

```dotenv
DOMAIN=ai.example.com
ANTHROPIC_API_KEY=<real-key>
TASK1_API_KEY=<long-random-secret>
TASK1_CRAWL_RATE=1.0
```

Generate a secure API key:

```bash
openssl rand -hex 32
```

Do not commit `.env`.

## 5. Deploy

```bash
make deploy
```

Check containers:

```bash
docker compose ps
make logs
```

Wait until all services report `healthy`.

## 6. Verify endpoints

Public website:

```text
https://ai.example.com/
```

Internal container health checks:

```bash
docker compose exec task1 python -c "import urllib.request; print(urllib.request.urlopen('http://127.0.0.1:8000/health').status)"
docker compose exec task3 python -c "import urllib.request; print(urllib.request.urlopen('http://127.0.0.1:8001/health').status)"
docker compose exec task2 node -e "fetch('http://127.0.0.1:3000/api/emails').then(r=>console.log(r.status))"
```

Public UI:

```bash
curl -I https://ai.example.com/
```

## 7. Persistent data

SQLite and Task 3 exports are stored in Docker volumes:

```bash
docker volume ls
docker volume inspect ai-consultant_task1_data
docker volume inspect ai-consultant_task3_data
```

Back up named volumes before upgrades:

```bash
docker run --rm -v ai-consultant_task1_data:/data -v "$PWD:/backup" alpine tar czf /backup/task1-data.tgz -C /data .
docker run --rm -v ai-consultant_task3_data:/data -v "$PWD:/backup" alpine tar czf /backup/task3-data.tgz -C /data .
```

## 8. Updates

```bash
git pull
make deploy
```

## 9. Stop or remove

Stop services without deleting data:

```bash
make down
```

Remove containers and volumes:

```bash
docker compose down -v
```

This last command deletes the SQLite databases.

## 10. Production checklist

- DNS points to the server.
- HTTPS is enabled and certificate issuance succeeds.
- `.env` permissions are `600`.
- Real secrets are not committed.
- The Task 1 API key is configured.
- Firewall allows only ports 22, 80, and 443.
- Docker volumes are backed up regularly.

## 11. GitHub Actions deployment

Configure these repository or `production` environment secrets:

- `DEPLOY_HOST`: VPS hostname or IP address
- `DEPLOY_USER`: SSH deployment user
- `DEPLOY_SSH_KEY`: private SSH key with server access
- `DEPLOY_PORT`: SSH port, normally `22`
- `DEPLOY_PATH`: absolute server path to the Git checkout

The `Deploy` workflow runs manually or after a push to `main` or `master` when project files change. It fetches the branch, resets the server checkout, rebuilds containers, and prints service status.

The server `.env` must already contain production values and must not be committed.
