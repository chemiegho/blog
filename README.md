# Archive — local-first GitHub blog

외부 API와 빌드 도구 없이 GitHub Pages에 올릴 수 있는 개인 블로그입니다. 이 폴더의 내용을 GitHub 저장소 `main` 브랜치 루트에 그대로 넣으면 됩니다.

## 사용법

1. 이 폴더의 파일과 폴더를 GitHub 저장소 루트에 둡니다. (`index.html`이 저장소 최상위에 있어야 합니다.)
2. `editor.html`에서 글, 이미지, 수식을 작성합니다. 이미지는 Data URL로 HTML 안에 포함됩니다.
3. `Publish & Download`를 누르면 `slug.html` 파일이 다운로드됩니다.
4. 다운로드한 파일을 저장소의 `posts/` 폴더에 넣고 커밋/푸시합니다.
5. 홈 화면의 새 글 목록은 같은 브라우저의 localStorage에 표시됩니다. 다른 기기/브라우저에서도 보이게 하려면 `assets/app.js`의 `seeded` 배열에 글 메타데이터를 추가하면 됩니다.

수식은 외부 렌더러 없이 `$...$` 또는 `$$...$$` 표기를 초록색 수식 스타일로 표시합니다.
