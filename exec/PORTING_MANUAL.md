# PORTING MANUAL

## 1. ?꾨줈?앺듃 媛쒖슂
- ?꾨줈?앺듃紐? DADAP
- ?꾨줈?앺듃 ?ㅻ챸: CS/?ы듃?대━??硫댁젒???ㅼ쟾泥섎읆 ?곗뒿?섍퀬, AI媛 ?듬? 諛?鍮꾩뼵?댁쟻 ?붿냼瑜?遺꾩꽍?섏뿬 ?쇰뱶諛깆쓣 ?쒓났?섎뒗 硫댁젒 肄붿묶 ?쒕퉬??
- Repository URL: https://lab.ssafy.com/s14-webmobile1-sub1/S14P11D203

## 2. ?쒖뒪???꾪궎?띿쿂
- ?ъ슜 湲곗닠 ?ㅽ깮
    - Frontend: Typescript, React, Vite, Tailwind CSS, Node.js, PostCss
    - Backend: Spring Boot, Java
    - AI: Python, FastAPI
    - Infra: Docker, AWS EC2, UBUNTU, Nginx
    - IDE: Visual Studio Code, IntelliJ
- ?꾩껜 援ъ“ ?붿빟: ?ъ슜?먮뒗 HTTPS(Nginx)瑜??듯빐 ?쒕퉬?ㅼ뿉 ?묒냽?섎ŉ, Nginx媛 Frontend ?뺤쟻 ?섏씠吏(`/`)? Backend API(`/api`), AI ?쒕쾭(`/api/v1/ai`)濡??붿껌???쇱슦?낇븳?? Backend??MySQL DB 諛?AI ?쒕쾭? ?듭떊?쒕떎.

## 3. ?ㅽ뻾 ?섍꼍(Server 湲곗?)
### 3.1 OS / VM
- OS: Ubuntu 24.04.3 LTS
- Cloud: AWS EC2

### 3.2 Web Server/ WAS
- Web Server: Nginx
- WAS: Spring Boot 3.5.9(Embedded Tomcat)

### 3.3 Runtime & Tool
- Docker: 29.1.5
- Docker Compose: v5.0.2
- Java: OpenJDK 21(Eclipse Temurin, Docker Image)
- Node: Node.js 20(Docker build stage)
- Python: 3.11(Docker Image, python:3.11-slim)
- Database: MySQL 8.0(Docker Image)
- AI Server: FastAPI + Uvicorn
- PeerJS Server: peerjs/peerjs-server(Docker Image)



## 4. ?섍꼍 蹂???ㅼ젙
### 4.1 ?섍꼍 蹂???뚯씪 紐⑸줉
- .env.prod: Backend, DB 怨듯넻 ?섍꼍 蹂??
- .env.ai.prod: AI ?쒕쾭 愿???섍꼍 蹂??
### 4.2 ?섍꼍 蹂???덉떆
?꾨옒???섍꼍 蹂???ㅼ젙 ?덉떆?대ŉ, ?ㅼ젣 媛믪? 諛고룷 ?섍꼍??留욊쾶 ?ㅼ젙?쒕떎.
紐⑤뱺 誘쇨컧 ?뺣낫(API Key, Secret ????Git???ы븿?섏? ?딅룄濡??좎쓽?쒕떎.
```env
# .env.prod
# ===== Profile =====
SPRING_PROFILES_ACTIVE=prod

# ===== AWS (S3 ?? =====
AWS_REGION=ap-northeast-2
AWS_ACCESS_KEY_ID=諛쒓툒諛쏆?_AWS_ACCESS_KEY
AWS_SECRET_ACCESS_KEY=諛쒓툒諛쏆?_AWS_SECRET_KEY

# ===== Spring DB =====
DB_URL=jdbc:mysql://db:3306/dadap?serverTimezone=Asia/Seoul&characterEncoding=UTF-8&useSSL=false&allowPublicKeyRetrieval=true
DB_USERNAME=MYSQL_USER?_?숈씪
DB_PASSWORD=MYSQL_PASSWORD?_?숈씪

# ===== JWT =====
JWT_SECRET=?꾩쓽??湲?臾몄옄??32???댁긽

# ===== Mail =====
GMAIL_USERNAME=example@gmail.com
GMAIL_PASSWORD=援ш?_??鍮꾨?踰덊샇
NAVER_USERNAME=example@naver.com
NAVER_PASSWORD=?ㅼ씠踰???鍮꾨?踰덊샇

# ===== OAuth =====
GITHUB_CLIENT_ID=諛쒓툒諛쏆?_GITHUB_ID
GITHUB_CLIENT_SECRET=諛쒓툒諛쏆?_GITHUB_SECRET
GOOGLE_CLIENT_ID=諛쒓툒諛쏆?_GOOGLE_ID
GOOGLE_CLIENT_SECRET=諛쒓툒諛쏆?_GOOGLE_SECRET
GITHUB_REDIRECT_URI=https://?꾨찓??api/auth/github/redirect
GOOGLE_REDIRECT_URI=https://?꾨찓??api/auth/google/redirect

# ===== DB Container(Docker Container? ?숈씪?섍쾶) =====
MYSQL_DATABASE=dadap
MYSQL_USER=dadap
MYSQL_PASSWORD=DB_USER_PASSWORD
MYSQL_ROOT_PASSWORD=DB_ROOT_PASSWORD

# ===== AI Server =====
AI_BASE_URL=http://ai:8000
```
```env
# .env.ai.prod
OPENAI_API_KEY=諛쒓툒諛쏆?_OPENAI_KEY
OPENAI_API_BASE=https://api.openai.com/v1
STT_PROVIDER=google
VISION_MODEL_PATH=models/vision
```

## 5. 鍮뚮뱶 諛?諛고룷 諛⑸쾿
### 5.1 ?꾨줈?앺듃 ?대줎
諛고룷瑜??꾪빐 Git ??μ냼瑜??대줎?쒕떎.
```bash
git clone <Git Repository URL>
git switch test
cd <?꾨줈?앺듃 猷⑦듃 ?붾젆?좊━>/deploy 
```
### 5.2 Docker ?대?吏 鍮뚮뱶 諛??ㅽ뻾
`deploy` ?붾젆?좊━???꾨옒 ?뚯씪???앹꽦?섍퀬 媛믪쓣 ?ㅼ젙?쒕떎.
?쒕쾭 諛고룷??湲곕낯 Compose ?뚯씪怨?Production ?ㅻ쾭?쇱씠???뚯씪???④퍡 ?ъ슜?쒕떎.

- `.env.prod`
- `.env.ai.prod`

```bash
touch .env.prod .env.ai.prod
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up -d --build
```
### 5.3 ?쒕퉬???ㅽ뻾 ?뺤씤
```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml ps
```
### 5.4 ?쒕퉬??以묒?
```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml down
```
### 5.5 ?쒕퉬??濡쒓렇 ?뺤씤
```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml logs -f <?쒕퉬?ㅻ챸>
```

## 6. ?ы듃 援ъ꽦
## 6.1 ?몃? 怨듦컻 ?ы듃
| ?ы듃 | ?꾨줈?좎퐳 | ???| ?ㅻ챸 |
|---:|---|---|---|
| 80 | HTTP | Nginx | ?꾨줎??諛깆뿏??Reverse Proxy 吏꾩엯??|
| 443 | HTTPS | Nginx | (?ъ슜 ?? HTTPS 吏꾩엯??|
| 9000 | TCP | PeerJS | WebRTC signaling ?쒕쾭 |

## 6.2 而⑦뀒?대꼫 ?대? ?ы듃
| ?쒕퉬??| 而⑦뀒?대꼫 ?ы듃 | 鍮꾧퀬 |
|---|---:|---|
| frontend (nginx ?뺤쟻?쒕튃) | 80 | Nginx媛 ?꾨줎???뺤쟻?뚯씪 ?쒓났 |
| backend (spring) | 8080 | API ?쒕쾭 |
| ai (fastapi/uvicorn) | 8000 | AI ?쒕쾭 |
| db (mysql) | 3306 | DB |
| peerjs | 9000 | signaling |

## 7. Nginx ?ㅼ젙
Nginx??Reverse Proxy濡??숈옉?섎ŉ, 80(?먮뒗 443) ?ы듃濡??ㅼ뼱?ㅻ뒗 ?붿껌???꾨줎???뺤쟻 ?섏씠吏 諛?諛깆뿏??AI API濡??쇱슦?낇븳??
Frontend 而⑦뀒?대꼫???몄뒪?몄쓽 8080 ?ы듃??諛붿씤?⑸릺硫? Nginx??`/` 寃쎈줈濡??ㅼ뼱?ㅻ뒗 ?붿껌???대떦 ?ы듃濡??꾨줉?쒗븳??
### 7.1 ?쇱슦??洹쒖튃
- `/` : Frontend ?뺤쟻 ?뚯씪 ?쒓났
- `/api` : Backend ?쒕쾭濡??꾨줉??
- `/api/v1/ai` : AI ?쒕쾭濡??꾨줉??
### 7.2 ?ㅼ젙 ?뚯씪 ?곸슜
- ?ㅼ젙 ?뚯씪 ?꾩튂: `/etc/nginx/sites-available/dadap.conf`
- ?щ낵由?留곹겕: `/etc/nginx/sites-enabled/dadap.conf`

?곸슜 紐낅졊??
```bash
sudo ln -s /etc/nginx/sites-available/dadap.conf /etc/nginx/sites-enabled/dadap.conf
sudo nginx -t
sudo systemctl restart nginx
```
HTTPS ?몄쬆?쒕뒗 Let?셲 Encrypt(certbot)瑜??ъ슜?섏뿬 諛쒓툒?섏???
### 7.3 二쇱슂 ?ㅼ젙 ?덉떆
```nginx
server {
    listen 443 ssl;
    server_name example.com app.example.com;

    client_max_body_size 50m;
    proxy_connect_timeout 60s;
    proxy_send_timeout    300s;
    proxy_read_timeout    300s;
    ssl_certificate /etc/letsencrypt/live/app.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/app.example.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /api/v1/ai {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:8082;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    location /auth/ {
        proxy_pass http://127.0.0.1:8082;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    location /learning/ {
        proxy_pass http://127.0.0.1:8082;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## 8. DB ?ㅼ젙
### 8.1 DB ?ㅽ봽 ?뚯씪
- ?꾩튂: ./dump.sql

