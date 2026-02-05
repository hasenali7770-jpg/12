# Deploy on Linode (Ubuntu 22.04/24.04)

## 1) DNS
- `A` record:
  - `@` -> your server IP
  - `www` -> your server IP
  - `admin` -> your server IP

## 2) Server setup
```bash
sudo apt update
sudo apt install -y nginx git ufw
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

## 3) Install Docker (recommended)
```bash
sudo apt install -y docker.io docker-compose-plugin
sudo systemctl enable --now docker
```

## 4) Install Node + pnpm
```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm i -g pnpm
```

## 5) Clone repo
```bash
git clone YOUR_REPO_URL
cd esraa-alnoor-monorepo
pnpm i
```

## 6) Database (PostgreSQL)
Option A (quick): run via Docker
```bash
docker compose up -d db
```

## 7) Env
Copy and edit env files:
- `apps/backend/.env`
- `apps/frontend/.env.local`
- `apps/admin/.env.local`

## 8) Build + run with PM2
```bash
sudo npm i -g pm2
pnpm --filter @esraa/backend build
pnpm --filter @esraa/frontend build
pnpm --filter @esraa/admin build

pm2 start "pnpm --filter @esraa/backend start" --name esraa-backend
pm2 start "pnpm --filter @esraa/frontend start" --name esraa-frontend
pm2 start "pnpm --filter @esraa/admin start" --name esraa-admin
pm2 save
pm2 startup
```

## 9) Nginx reverse proxy
Create:
- `/etc/nginx/sites-available/esraa.conf`

Example (replace domains):
```nginx
server {
  server_name example.com www.example.com;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}

server {
  server_name admin.example.com;

  location / {
    proxy_pass http://127.0.0.1:3001;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}

server {
  server_name api.example.com;

  location / {
    proxy_pass http://127.0.0.1:4000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Enable:
```bash
sudo ln -s /etc/nginx/sites-available/esraa.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## 10) SSL (Let's Encrypt)
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d www.example.com
sudo certbot --nginx -d admin.example.com
sudo certbot --nginx -d api.example.com
```
