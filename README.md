# 판다 노트 (Study Log)

한국사 공부용 웹앱. 빈칸, 카드, 퀴즈, 서술형, 모의고사와 펫 키우기를 한 페이지에서 쓸 수 있어요.

## 실행

별도 빌드 없이 `index.html` 하나로 동작합니다.

- 로컬: `index.html`을 브라우저로 열기
- GitHub Pages: 저장소 Settings → Pages → Branch를 `main` / `(root)`로 선택

## 앱처럼 쓰기 (오프라인 지원)

GitHub Pages 주소를 인터넷이 되는 곳에서 한 번 열어 두면 이후엔 인터넷 없이도 열려요.

- 아이폰(Safari): 공유 버튼 → 홈 화면에 추가
- 안드로이드(Chrome): 메뉴 → 앱 설치 / 홈 화면에 추가
- `index.html`을 고쳐 올린 뒤에는 `sw.js`의 `V` 버전 숫자를 올려야 새 버전이 반영돼요.
- 진도 기록은 기기 브라우저에 저장되고, 설치한 앱과 일반 브라우저 탭의 기록은 따로일 수 있어요.

## 파일

- `index.html` : 앱 전체 (HTML, CSS, JS 포함)
- `panda.svg` : 메인 화면의 판다 (윤곽선을 벡터로 다듬은 버전, `index.html`에도 포함됨)
- `manifest.json`, `sw.js` : 앱 설치·오프라인 설정
- `icon-*.png`, `apple-touch-icon.png` : 앱 아이콘
