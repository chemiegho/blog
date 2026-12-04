# Archive — local-first GitHub blog

외부 API와 빌드 도구 없이 GitHub Pages에 올릴 수 있는 개인 블로그입니다. 이 폴더의 내용을 GitHub 저장소 `main` 브랜치 루트에 그대로 넣으면 됩니다.

## 사용법

1. 이 폴더의 파일과 폴더를 GitHub 저장소 루트에 둡니다. (`index.html`이 저장소 최상위에 있어야 합니다.)
2. `editor.html`에서 글, 이미지, 수식을 작성합니다. 이미지는 Data URL로 HTML 안에 포함됩니다.
3. `Publish & Download`를 누르면 `slug.html` 파일이 다운로드됩니다.
4. 다운로드한 파일을 저장소의 `posts/` 폴더에 넣고 커밋/푸시합니다.
5. `main`에 push하면 GitHub Actions가 `posts/`의 HTML을 자동 스캔해 `posts/index.json`을 만들고, 홈 화면 목록이 자동으로 갱신됩니다. 별도로 `assets/app.js`를 수정할 필요가 없습니다.

Markdown은 제목(`#`), 굵게(`**text**`), 기울임(`*text*`), 취소선(`~~text~~`), 링크, 순서/비순서 목록, 인용, 코드 블록, 구분선을 지원합니다. 수식은 외부 렌더러 없이 `$...$` 또는 `$$...$$` 표기를 처리하며 `^`, `_`, `\\frac`, `\\sqrt`, 그리스 문자, `\\mathbf`를 지원합니다.

## 위키식 하위 문단과 앵커

`#`부터 `######`까지 원하는 깊이로 소문단을 계속 만들 수 있습니다. 특정 위치에 `[[anchor:section-id]]`를 한 줄로 넣으면 해당 위치가 앵커가 됩니다. 글 본문은 `posts/` 안에서 열리므로 다른 글에서는 `[이 문단으로 이동](../posts/다른글.html#section-id)`처럼 일반 Markdown 링크를 사용하세요. 링크를 클릭하면 앵커 위치로 이동합니다.
