# Ports

| Service | Container | Port |
| --- | --- | --- |
| Central frontend | `china-v2-central-frontend` | `8101` |
| Group 1 frontend | `china-v2-group1-frontend` | `8102` |
| Group 2 frontend | `china-v2-group2-frontend` | `8103` |
| Group 3 frontend | `china-v2-group3-frontend` | `8104` |
| Group 4 frontend | `china-v2-group4-frontend` | `8105` |
| Group 5 frontend | `china-v2-group5-frontend` | `8106` |
| Backend API | `china-v2-backend` | `5101` |
| PostgreSQL | `china-v2-db` | internal `5432` |


## URL หลัก

- Central hub: `http://localhost:8101`
- Group 1: `http://localhost:8102`
- Group 2: `http://localhost:8103`
- Group 3: `http://localhost:8104`
- Group 4: `http://localhost:8105`
- Group 5: `http://localhost:8106`
- Backend health: `http://localhost:5101/health`

## หมายเหตุ

- หน้า central redirect ไปหน้า group ด้วยสูตร `8101 + groupId`
- `apps/frontend/src/app/surface-registry.js` จับคู่ build arg `VITE_GROUP_ID` กับ surface ที่เป็นเจ้าของพอร์ต
- Group 1/2/4/5 ใช้ shared group portal; Group 3 ใช้ story surface เฉพาะ
- Frontend ใช้ same-origin `/api` ผ่าน nginx เป็นค่าเริ่มต้น และ override ได้ด้วย `VITE_API_URL`
- PostgreSQL ใช้ภายใน Docker network เป็นหลัก ไม่ได้เปิด host port ใน compose ปัจจุบัน
