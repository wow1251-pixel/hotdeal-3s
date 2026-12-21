# hotdeal-3s

오늘의체크템 · 실시간 최저가·핫딜 검색기

품목만 넣으면 에누리 실시간 최저가와 커뮤니티 핫딜을 한 번에 찾고, 가격까지 넣으면 시세 대비 진짜 싼지 3초 만에 판독하는 무료 웹 도구입니다.
판독 계산은 서버 없이 브라우저에서만 하며, 입력한 숫자는 전송되지 않습니다(실시간 검색 시 검색어만 전송).

https://wow1251-pixel.github.io/hotdeal-3s/

## 함께 쓰는 도구

| 도구 | 주소 | 내용 |
| --- | --- | --- |
| ⚡ 실시간 최저가·핫딜 검색기 | https://wow1251-pixel.github.io/hotdeal-3s/ | 에누리 실시간 최저가·커뮤니티 핫딜 검색과 3초 시세 판독 |
| 💸 오늘의 핫딜 모아보기 | https://wow1251-pixel.github.io/hotdeal-3s/deals/ | 쇼츠에서 다룬 제품 카드 목록 (데이터: `deals/deals.json`) |
| 🧾 2026 연말정산 3초 체크기 | https://wow1251-pixel.github.io/hotdeal-3s/tax/ | 카드·연금·월세·고향사랑 공제와 12월 31일 막차 체크 |
| 🏗️ 평수·자재 물량 계산기 | https://wow1251-pixel.github.io/hotdeal-3s/calc/ | 평↔㎡, 도배·장판·타일·페인트, 레미콘 루베 |
| 📄 PDF 3초 정리 | https://wow1251-pixel.github.io/hotdeal-3s/pdf/ | 합치기·나누기·용량 줄이기·이미지↔PDF (로컬 처리) |
| 🖼️ 이미지 3초 정리 | https://wow1251-pixel.github.io/hotdeal-3s/img/ | 목표 용량 압축·모자이크·포맷 변환 (로컬 처리) |
| 📱 QR코드 만들기 | https://wow1251-pixel.github.io/hotdeal-3s/qr/ | 링크·한글 문장 QR코드 3초 생성, PNG·SVG 저장 (로컬 처리, qrcode-generator MIT) |
| 🎮 최저가 스나이퍼 미니게임 | https://wow1251-pixel.github.io/hotdeal-3s/game/ | 가격표가 초록 ‘최저가 존’을 지날 때 탭! 20초 콤보 미니게임 (단일 HTML·Canvas, 기록은 기기에만 저장, 하단 배너로 /calc/·/qr/ 연결) |

## 사이트 문서

| 페이지 | 주소 | 내용 |
| --- | --- | --- |
| 사이트 소개 | https://wow1251-pixel.github.io/hotdeal-3s/about/ | 운영 목적, 콘텐츠 기준, 광고·제휴 고지, 면책 |
| 개인정보처리방침 | https://wow1251-pixel.github.io/hotdeal-3s/privacy/ | 수집 항목, 쿠키·제3자 광고(AdSense·AdFit), 로컬 처리 원칙, 문의처 |

모든 페이지는 정적 HTML/CSS/JS 단일 파일이며 외부 API나 결제를 쓰지 않습니다.
공통 안내·푸터 스타일은 `assets/site.css` 하나를 각 페이지에서 불러옵니다.
각 도구 페이지 하단에는 1,500자 이상의 사용 안내와 FAQ가 있습니다(광고 심사 대응).
