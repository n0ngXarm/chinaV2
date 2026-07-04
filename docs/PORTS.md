# Ports

จอง port สำหรับ China-v2:

| Service | Host Port | เหตุผล |
|---|---:|---|
| Frontend | 8101 | เลี่ยง `8095`, `8088`, `3000`, และชุด HSK เดิม |
| Backend API | 5101 | เลี่ยง backend เดิมที่เคยใช้ `5000` |
| PostgreSQL | 5541 | เลี่ยง database เดิมที่เคยใช้ `5432` |

## URLs

Local:

```text
http://localhost:8101
http://localhost:5101/health
postgres://china_user:change-this-password@localhost:5541/china_v2
```

Tailscale/server:

```text
http://100.87.39.1:8101
http://100.87.39.1:8101/health
```

## ProjectChina เดิมที่ปิดแล้ว

- `hsk1-frontend`
- `hsk2-frontend`
- `hsk3-frontend`
- `hsk4-frontend`
- `hsk5-frontend`
- `hsk6-frontend`
- `hsk-backend`
- `hsk-db-main`

## Endpoint สำหรับศูนย์กลาง

```text
http://localhost:5101/api/dashboard
http://localhost:5101/api/groups
http://localhost:5101/api/tasks
```
