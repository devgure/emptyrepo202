#!/bin/bash
cd /var/www/matchsphere
git pull origin main
docker-compose down
docker-compose up -d --build
sudo systemctl reload nginx
echo "✅ Deployed!"
