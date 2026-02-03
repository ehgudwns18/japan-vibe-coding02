# 일본어 단어 퀴즈

JLPT N5 수준 일본어 단어 퀴즈 웹사이트입니다.

## 사용 방법 (로컬)

1. **폴더 열기**
   - `japanese-quiz` 폴더에서 `index.html`을 더블클릭해 브라우저로 열기  
   - 또는 터미널에서:
   ```bash
   cd japanese-quiz
   python3 -m http.server 8080
   ```
   - 브라우저에서 `http://localhost:8080` 접속

2. **퀴즈**
   - 모드 선택: 일본어→한국어 / 한국어→일본어
   - 문제 수 선택 후 **퀴즈 시작**
   - 4지선다로 정답 선택 → **다음**으로 진행

3. **문의하기**
   - 푸터의 **문의하기** 버튼 → 이름·전화번호·이메일 입력 후 **제출하기**
   - 메일 수신을 쓰려면 아래 **문의 메일 설정** 참고

---

## Vercel로 배포하기

### 방법 1: Vercel 웹사이트에서 (GitHub 연동)

1. **GitHub에 올리기**
   - [GitHub](https://github.com) 로그인
   - 새 저장소 만들기 (예: `japanese-quiz`)
   - 터미널에서:
   ```bash
   cd /Users/dohyeungjun/Desktop/japanese-quiz
   git init
   git add .
   git commit -m "일본어 퀴즈 사이트"
   git branch -M main
   git remote add origin https://github.com/본인아이디/japanese-quiz.git
   git push -u origin main
   ```

2. **Vercel 배포**
   - [vercel.com](https://vercel.com) 접속 → **Sign Up** (GitHub 계정으로 로그인 권장)
   - **Add New…** → **Project**
   - **Import** 목록에서 방금 올린 `japanese-quiz` 저장소 선택 → **Import**
   - **Root Directory**는 그대로 두고 **Deploy** 클릭
   - 완료되면 `https://프로젝트이름.vercel.app` 주소로 접속 가능

3. **이후 수정 반영**
   - 코드 수정 후 같은 저장소에 `git push` 하면 Vercel이 자동으로 다시 배포

---

### 방법 2: Vercel CLI로 배포

1. **Vercel CLI 설치**
   ```bash
   npm i -g vercel
   ```

2. **배포**
   ```bash
   cd /Users/dohyeungjun/Desktop/japanese-quiz
   vercel
   ```
   - 처음 실행 시 이메일/로그인 안내 따라 진행
   - **Set up and deploy?** → `Y`
   - **Which scope?** → 본인 계정 선택
   - **Link to existing project?** → `N`
   - **Project name?** → 그냥 Enter 또는 원하는 이름 입력
   - **In which directory is your code located?** → `./` (Enter)
   - 배포가 끝나면 터미널에 나오는 **Preview URL**로 접속

3. **프로덕션 배포**
   ```bash
   vercel --prod
   ```
   - 위 주소가 **Production** 주소가 됨

---

## 문의 메일 설정 (Resend + Vercel)

문의하기 제출 시 **내 이메일**로 받으려면 Resend API를 사용합니다.

### 1) Resend 설정
1. [resend.com](https://resend.com) 가입
2. **API Keys**에서 새 키 생성
3. **발신 도메인**을 인증하지 않았다면 임시로 `onboarding@resend.dev` 사용 가능

### 2) Vercel Environment Variables 설정
Vercel 프로젝트 > **Settings > Environment Variables** 에 아래 키 추가

| Key | Value |
|---|---|
| `RESEND_API_KEY` | Resend에서 발급받은 API Key |
| `CONTACT_EMAIL` | 문의 메일을 받을 내 이메일 |
| `FROM_EMAIL` | 발신자 이메일 (예: `onboarding@resend.dev` 또는 인증된 도메인 이메일) |

### 3) 배포
환경 변수 저장 후 다시 배포하면 문의 제출 시 해당 이메일로 도착합니다.

---

## 폴더 구조

```
japanese-quiz/
├── index.html   # 메인 페이지
├── styles.css   # 스타일 (넷플릭스 다크 테마)
├── app.js       # 퀴즈 로직 + 문의 폼 (/api/contact 호출)
├── api/
│   └── contact.js # Resend API로 메일 전송
└── README.md    # 이 사용 방법
```

Vercel은 별도 빌드 없이 이 정적 파일들을 그대로 서빙합니다.
