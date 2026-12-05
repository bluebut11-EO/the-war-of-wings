# The War of Wings

하준과 하나가 다섯 용 부족의 땅을 여행하는 턴제 RPG. 지역마다 바뀌는 배경음악과 효과음, 자동 저장.

## 바로 해 보기

- **파일로 열기:** `www/index.html` 을 브라우저로 엽니다.
- **Linux Mint에 설치:** 이 폴더에서 실행하면 메뉴 > 게임에 아이콘이 생깁니다.

  ```bash
  sudo apt install chromium   # 주소창 없는 앱 창으로 열기 (선택)
  bash install-linux.sh       # 지울 때: bash uninstall-linux.sh
  ```

- **휴대폰에서 같은 와이파이로 테스트:** `python3 -m http.server 8000 -d www` 후 휴대폰에서 `http://<PC IP>:8000`

## GitHub에 올리기 (Linux Mint)

```bash
sudo apt install git gh
gh auth login -s workflow
cd the-war-of-wings
git init -b main && git add . && git commit -m "The War of Wings 첫 버전"
gh repo create the-war-of-wings --public --source=. --push
```

push 하면 자동으로 두 가지가 실행됩니다 (저장소 > Actions 탭에서 확인).

| 작업 | 결과 |
| --- | --- |
| 게임 공개 (`pages.yml`) | `https://<아이디>.github.io/the-war-of-wings/` — 처음 한 번은 Settings > Pages > Source 를 **GitHub Actions** 로 바꾸고 Re-run |
| 안드로이드 테스트 앱 (`android-apk.yml`) | `https://github.com/<아이디>/the-war-of-wings/releases/download/test-build/the-war-of-wings.apk` |

## 앱으로 만들기 (Capacitor 8)

필요: Node.js 22+, Android Studio (안드로이드), Mac + Xcode (iOS)

```bash
npm install
npm run android:add     # android 폴더 생성
npm run sync            # 게임을 고칠 때마다
npm run android:open    # Android Studio에서 실행·서명·AAB 만들기
npm run ios:add && npm run ios:open   # Mac에서만
```

출시 전에 `capacitor.config.json` 의 `appId` 를 내 것으로 바꾸세요 (예: `com.eunsang.thewarofwings`). 한 번 출시하면 바꿀 수 없어요.
게임 파일을 고친 뒤에는 `www/sw.js` 의 `VERSION` 을 올려야 설치한 사람에게 새 버전이 전달됩니다.

## 이번에 바뀐 점 (다듬기)

- **언어**: 기본은 영어, 시작 화면의 "한국어" 버튼이나 메뉴 > 설정 > 언어에서 한국어로 바꿀 수 있어요(선택은 기기에 저장). 모든 글은 `www/js/strings.js` 의 표(`en` / `ko`)에 있어요. 녹음된 캐릭터 목소리는 한국어라 한국어 모드에서만 나와요.
- **이야기**: 다섯 부족의 문제가 서로 이어져 있어요(숲이 냇물을 막음 → 바다가 닫힘 → 화산이 끓음 → 화산재로 거울이 바깥을 향함 → 햇빛이 천둥 봉우리를 달굼). 백 년 전 잘못을 덮어쓴 여섯째 "밤빛 부족"과, 모르그가 솔의 형이라는 반전이 있어요. 마을 사람과의 대화에 선택지가 생겼고, 메뉴 "기록" 탭에 부족 이야기와 속성 상성표가 모여요.
- **남매 이야기**: 하준과 하나가 서로 지켜 주고, 무서움을 털어놓고, 손을 잡는 장면이 장마다 들어가요.
- **목표 표시**: 화면 위에 지금 할 일이 한 줄로 늘 떠 있어요.
- **전투 연출(2.5D)**: 지역별 원근 배경과 소품, 카메라 이동·확대, 타격 멈춤, 넉백, 속성별 파티클, 상성 표시(▲ 효과 좋음 / ▼ 약함), 보스 등장 배너. 기기의 "동작 줄이기" 설정을 따르고 번쩍임을 줄였어요.
- **음악**: Web Audio로 만드는 지역별 음악(화음·멜로디·베이스·리듬, 리버브), 전투/보스 긴장도 변화, 대화 중 음악 작게, 음악·효과음 볼륨 따로 조절.
- **게임 소개**: 처음 실행할 때(업데이트 후 첫 실행 포함) 30초 정도의 소개가 한 번 나와요. 건너뛸 수 있고, 시작 화면의 "Intro/게임 소개" 버튼이나 메뉴 > 설정에서 다시 볼 수 있어요.
- **안드로이드**: 뒤로가기(필드에서는 메뉴, 다른 화면은 이전 화면, 시작 화면에서는 종료), 노치(safe-area), 앱이 백그라운드로 가면 소리 멈춤. 글꼴을 앱 안에 넣어서 인터넷 없이도 그대로 보여요.

## Play 스토어 출시용 빌드 (AAB)

앱 ID: `com.bluebut11.thewarofwings` (한 번 출시하면 바꿀 수 없습니다)

1. **서명 키 만들기 (PC에서 한 번만):**

   ```bash
   sudo apt install default-jdk gh && gh auth login
   bash setup-release-key.sh
   ```

   키는 `~/android-keys` 에 저장되고 GitHub Secrets 에 자동 등록됩니다. 이 폴더는 꼭 따로 백업하세요.
2. **AAB 만들기:** GitHub > Actions > **Play 스토어 출시용 AAB 만들기** > Run workflow
3. **올리기:** 실행 기록 > Artifacts 에서 `.aab` 를 내려받아 Play Console > 내부 테스트에 업로드
   (Play App Signing 사용 권장, 버전 코드는 실행 번호로 자동 증가)

새 버전을 낼 때는 `package.json` 의 `version` 을 올리고 2번부터 반복합니다.
