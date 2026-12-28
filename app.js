(function () {
  "use strict";

  var SUPPORTED_LANGS = ["ko", "en", "zh", "ja"];
  var STORAGE_KEY = "moonlight_stay_lang";
  var toastTimer = null;
  var lastFocusedEl = null;
  var currentLightboxIndex = -1;
  var currentLang = "ko";

  var I18N = {
    ko: {
      page_title: "Moonlight Stay 체크인 안내",
      meta_desc: "Moonlight Stay 체크인 안내 페이지입니다. 주소, 공항 교통, 서울역 15번 출구 길찾기, 출입 안내, 가전 사용법과 이용 규칙을 확인할 수 있습니다.",
      skip_link: "본문으로 바로 가기",
      brand_sub: "Guest Guide",
      lang_nav_aria: "언어 선택",
      toc_aria: "섹션 목차",
      toc_label: "목차",
      zoom_aria: "사진 크게 보기",
      hero_eyebrow: "체크인 및 숙소 이용 안내",
      hero_desc: "서울역 15번 출구 기준 오시는 길과 출입 안내, Wi-Fi, 가전 사용법, 분리수거 및 숙소 이용 규칙을 한눈에 정리했습니다.",
      fact_checkin_label: "체크인",
      fact_checkin_val: "15:00 이후",
      fact_luggage_label: "짐 보관",
      fact_luggage_val: "13:00부터",
      fact_checkout_label: "체크아웃",
      fact_checkout_val: "11:00 이전",
      nav_info: "기본 정보",
      nav_airport: "공항 교통",
      nav_directions: "오시는 길",
      nav_access: "출입 안내",
      nav_wifi: "Wi-Fi",
      nav_appliances: "가전 사용",
      nav_waste: "분리수거",
      nav_rules: "이용 규칙",
      info_title: "기본 정보",
      info_lead: "숙소 주소와 지도 링크, 체크인 및 체크아웃 시간 안내입니다.",
      addr_ko_label: "국문 주소 (택시 제시용)",
      addr_en_label: "영문 주소",
      btn_copy: "복사",
      btn_copied: "복사됨",
      toast_copied: "클립보드에 복사했습니다.",
      toast_copy_fail: "복사에 실패했습니다. 텍스트를 길게 눌러 직접 복사해 주세요.",
      taxi_tip: "※ 택시를 타실 때 위 한국어 주소를 기사님께 보여 주세요.",
      map_links_label: "지도 바로가기",
      btn_google_map: "Google Map 열기",
      btn_naver_map: "Naver Map 열기",
      alt_location_map: "서울역과 Moonlight Stay 주변 약도",
      cap_location_map: "서울역 서부 방면 위치 약도 (사진을 누르면 확대됩니다) ※ 15번 출구 기준 1~10단계 사진을 따라 이동하세요.",
      sched_checkin_name: "체크인",
      sched_checkin_time: "15:00 이후",
      sched_checkin_note: "숙소가 일찍 준비되면 별도로 안내해 드립니다.",
      sched_luggage_name: "짐 보관",
      sched_luggage_time: "13:00부터",
      sched_luggage_note: "짐을 미리 두고 싶다면 오후 1시부터 숙소에 보관할 수 있습니다.",
      sched_checkout_name: "체크아웃",
      sched_checkout_time: "11:00 이전",
      sched_checkout_note: "당일 다음 숙박객 체크인이 예정되어 있어 퇴실 연장은 불가합니다.",
      airport_title: "인천공항에서 서울역 가는 방법",
      airport_lead: "인천국제공항 터미널 1·2에서 서울역까지 이동할 수 있는 교통 수단 4가지입니다.",
      tr_time_label: "소요 시간",
      tr_fare_label: "요금",
      tr1_title: "AREX 직통열차",
      tr1_time: "40~50분",
      tr1_fare: "11,000원 (USD $8)",
      tr1_note: "인천공항 터미널 1·2에서 서울역까지 정차 없이 이동합니다.",
      tr2_title: "AREX 일반열차",
      tr2_time: "60~70분",
      tr2_fare: "5,000원 (USD $3.5)",
      tr2_note: "인천공항 터미널 1·2에서 모든 역을 거쳐 서울역으로 이동합니다.",
      tr3_title: "공항리무진 버스 6001번",
      tr3_time: "60~80분",
      tr3_fare: "17,000원 (USD $12~13)",
      tr3_note: "버스 번호 6001번을 타고 서울역 정류장에서 내립니다.",
      tr4_title: "택시",
      tr4_time: "60~80분",
      tr4_fare: "85,000~120,000원 (USD $65~90)",
      tr4_note: "숙소 바로 앞까지 이동할 때는 <a href=\"#info\" class=\"text-link\">기본 정보의 한국어 주소</a>를 보여 주세요.",
      btn_arex: "AREX 공식 사이트",
      btn_bus: "공항리무진 공식 사이트",
      btn_taxi: "인터내셔널 택시 사이트",
      dir_title: "서울역 15번 출구에서 오시는 길",
      dir_lead: "사진의 화살표와 점선 표시를 따라 1번부터 10번 순서대로 이동해 주세요. 각 사진을 누르면 크게 볼 수 있습니다.",
      step1_title: "서울역 15번 출구 표지판 찾기",
      alt_dir_01a: "서울역 대합실 통로에서 보이는 15번 출구 안내 표지판",
      cap_dir_01a: "서울역 대합실 통로와 15번 출구 방향 표지판",
      alt_dir_01b: "분홍 점선 상자로 표시된 서울역 15번 출구 나가는 곳 표지판",
      cap_dir_01b: "15번 출구 표시(분홍 점선 상자) 확인 후 이동",
      step1_desc: "서울역 15번 출구를 찾아 안내 표지판을 따라 나가세요.",
      step2_title: "에스컬레이터 타고 올라가기",
      alt_dir_02a: "천장 표지판에 15번 출구 방향이 분홍 점선 상자로 표시된 사진",
      cap_dir_02a: "천장 안내판에서 15번 출구 방향(분홍 점선 상자) 확인",
      alt_dir_02b: "15번 출구로 올라가는 에스컬레이터와 분홍 화살표 표시",
      cap_dir_02b: "분홍 화살표를 따라 에스컬레이터 탑승",
      step2_desc: "서울역 15번 출구로 이어지는 에스컬레이터가 보입니다. 에스컬레이터를 타고 계속 올라가세요.",
      step3_title: "GS25 옆 15번 출구로 나가기",
      alt_dir_03a: "에스컬레이터 상단에서 보이는 출구 안내 표지판",
      cap_dir_03a: "에스컬레이터를 끝까지 올라가며 출구 방향 확인",
      alt_dir_03b: "GS25 편의점 옆 15번 출구 자동문에 표시된 분홍 화살표와 점선 상자",
      cap_dir_03b: "GS25 옆 15번 출구 문(분홍 점선 상자)으로 이동",
      step3_desc: "에스컬레이터를 끝까지 올라가면 15번 출구와 GS25 편의점이 보입니다. 15번 출구로 나가세요.",
      step4_title: "외부 화살표 방향 따라 이동",
      alt_dir_04a: "15번 출구 밖 광장에서 직진 방향을 가리키는 분홍 화살표",
      cap_dir_04a: "15번 출구 밖 광장 화살표 방향 직진",
      alt_dir_04b: "광장 끝 작은 횡단보도를 건너는 분홍 화살표",
      cap_dir_04b: "광장 끝 작은 횡단보도 건너기",
      step4_desc: "15번 출구 표지판이 보입니다. 사진 속 화살표 방향을 따라 광장을 지나 끝쪽에 있는 작은 횡단보도를 건너세요.",
      step5_title: "큰길 횡단보도 건너 왼쪽으로 이동",
      alt_dir_05a: "빨간색 건물 앞 큰길 횡단보도로 향하는 분홍 화살표",
      cap_dir_05a: "빨간색 건물 앞 큰길 횡단보도 위치 확인",
      alt_dir_05b: "큰길 횡단보도를 건너 왼쪽으로 꺾이는 분홍 화살표",
      cap_dir_05b: "횡단보도를 건넌 뒤 왼쪽으로 이동",
      step5_desc: "큰길 횡단보도 뒤에 빨간색 건물이 보입니다. 횡단보도를 건넌 뒤 왼쪽으로 계속 걸어가세요.",
      step6_title: "Lotte Rent-a-Car에서 우회전",
      alt_dir_06a: "분홍 점선 원이 표시된 하얀색 Lotte Rent-a-Car 건물과 우회전 화살표",
      cap_dir_06a: "하얀색 건물(Lotte Rent-a-Car) 앞 우회전",
      alt_dir_06b: "골목 안쪽 모퉁이 CAFE GIO를 가리키는 분홍 화살표와 점선 원",
      cap_dir_06b: "골목 끝 모퉁이 CAFE GIO 방향으로 이동",
      step6_desc: "하얀색 건물(Lotte Rent-a-Car)이 보이면 우회전해서 안쪽으로 들어가세요. 계속 걸으면 모퉁이에 CAFE GIO가 보입니다.",
      step7_title: "CAFE GIO에서 좌회전 후 직진",
      alt_dir_07a: "CAFE GIO 간판에 분홍 점선 원이 표시되고 좌회전 골목 화살표가 있는 사진",
      cap_dir_07a: "CAFE GIO(분홍 점선 원) 앞 골목으로 좌회전",
      alt_dir_07b: "정면 하얀색 건물에 분홍 점선 원과 직진 화살표가 표시된 사진",
      cap_dir_07b: "정면 하얀색 건물(분홍 점선 원) 방향 직진",
      step7_desc: "CAFE GIO가 보이면 좌회전해 길을 따라 올라가세요. 두 번째 사진 같은 건물들이 보이면 가운데 하얀색 건물을 향해 직진합니다.",
      step8_title: "언덕길 따라 조금 더 올라가기",
      alt_dir_08: "언덕길을 따라 올라가는 화살표 표시 순서 사진",
      alt_dir_08a: "건물 왼쪽 좁은 언덕길 진입 방향 분홍 화살표",
      cap_dir_08a: "건물 왼쪽 좁은 언덕길로 진입",
      alt_dir_08b: "언덕길 위쪽을 가리키는 분홍 화살표",
      cap_dir_08b: "화살표를 따라 언덕 위로 이동",
      step8_desc: "거의 다 왔습니다. 첫 번째 사진 건물 왼쪽의 좁은 언덕길(화살표 방향)로 올라간 뒤 두 번째 사진의 화살표를 따라 조금만 더 올라가세요. 길이 약간 오르막이지만 어렵지 않습니다.",
      step9_title: "은색 문 집과 파란색 문 집 지나가기",
      alt_dir_09a: "빨간 X 표시된 은색 문 이웃집들과 우회전 화살표",
      cap_dir_09a: "빨간 X 이웃집(은색 문 35번 포함)을 지나 우회전",
      alt_dir_09b: "빨간 X 표시된 파란색 문 집과 좁은 골목 직진 화살표",
      cap_dir_09b: "빨간 X 파란색 문 집을 지나 골목 안으로 직진",
      step9_desc: "언덕 끝에 도착하면 첫 번째 사진 같은 은색 문 집(주소 번호: 35)이 보입니다. 첫 번째 사진에 빨간 X 표시가 된 이웃집 문들을 지나 우회전하면 좁은 골목 왼쪽에 파란색 문 집이 있습니다. 파란색 문 집을 왼쪽에 두고 지나쳐 좁은 골목 안쪽으로 세 걸음 더 직진하세요.",
      step9_warn: "※ 첫 번째 사진의 빨간 X 이웃집 문들(은색 문 집 포함)과 두 번째 사진의 파란색 문 집은 모두 숙소가 아닙니다. 들어가지 않도록 주의해 주세요.",
      step10_title: "Moonlight Stay 도착",
      alt_dir_10a: "Moonlight Stay 대문 정면과 노란 점선 표시",
      cap_dir_10a: "파란 주소판(25-15)과 검은 대문 외관 (노란 점선 표시, 간판은 바로 왼쪽에 있으며 두 번째 사진 참고)",
      alt_dir_10b: "주소 번호 25-15와 Moonlight Stay 검은 간판",
      cap_dir_10b: "주소 번호 25-15와 Moonlight Stay 간판",
      step10_desc: "Moonlight Stay에 도착했습니다. 주소 번호 25-15가 적힌 Moonlight Stay 간판을 찾으셨다면 정확하게 오신 것입니다.",
      access_title: "출입 안내",
      access_lead: "보안을 위해 대문과 2차 현관 비밀번호는 체크인 당일에 별도로 안내해 드립니다.",
      step11_title: "대문 (1차 출입문)",
      alt_dir_11: "대문 도어락 위치에 빨간 점선 원이 표시된 사진",
      step11_desc: "도어락을 터치해 소리가 나면 대문 비밀번호를 입력해 문을 엽니다.",
      pin1_label: "대문 비밀번호",
      step11_warn: "※ 옆집에 이웃이 살고 있으니 집에 들어가실 때 소음이 나지 않도록 주의해 주세요.",
      step12_title: "현관 (2차 출입문)",
      alt_dir_12: "어두운 회색 2차 현관문 도어락 위치에 빨간 점선 원이 표시된 사진",
      step12_desc: "도어락을 터치해 소리가 나면 두 번째 비밀번호를 입력해 문을 엽니다.",
      pin2_label: "2차 현관 비밀번호",
      pin_notice: "체크인 당일 별도 안내",
      rain_cover_link_note: "※ 비밀번호를 입력하기 전에 바깥 플라스틱 커버를 열어 두고, 출입하거나 대문을 닫을 때는 안팎 플라스틱 커버를 꼭 닫아 주세요.",
      rain_cover_link_cta: "우천 커버 안내 보기",
      wifi_title: "무료 Wi-Fi",
      wifi_lead: "복사 버튼을 눌러 아이디와 비밀번호를 바로 입력할 수 있습니다.",
      wifi_ip_note: "※ 공유기 실물 스티커에는 IP로 적혀 있습니다.",
      alt_wifi: "무료 Wi-Fi 공유기 ID와 PW 스티커 사진",
      cap_wifi: "실내 Wi-Fi 공유기 정보 스티커",
      app_title: "가전 사용 안내",
      app_lead: "필요한 가전을 선택해 바로 확인하세요.",
      sub_boiler: "보일러·온수",
      sub_ac: "에어컨",
      sub_tv: "TV·셋톱박스",
      sub_induction: "인덕션",
      sub_laundry: "세탁기",
      boiler_title: "보일러 및 온수",
      alt_boiler: "SiHAS 보일러 조절기 버튼에 색상별 점선 원이 표시된 사진",
      cap_boiler: "✓ 슈퍼싱글 침대가 있는 방 벽면에 조절기가 있습니다.",
      boiler_leg_power: "<strong>전원 켜기/끄기</strong> (오른쪽 아래 전원 버튼)",
      boiler_leg_temp: "<strong>온도 표시</strong> 왼쪽은 현재 온도(현재온도), 오른쪽 점선 원은 희망 온도(설정온도)입니다.",
      boiler_leg_updown: "<strong>온도 조절</strong> 가운데 올림(▲)과 내림(▼) 버튼을 눌러 조절합니다. 겨울철 권장 온도는 27°C입니다.",
      boiler_leg_heat: "<strong>난방 기능 (실내난방)</strong> 버튼을 눌러 불이 켜지면 실내 난방이 작동합니다. 여름철에는 사용하지 않습니다.",
      boiler_leg_hot: "<strong>온수 전용 (온수전용)</strong> 불이 켜지면 온수만 나옵니다. 여름철에만 이 기능을 사용하세요.",
      boiler_warn_1: "※ 설명된 버튼 외 다른 버튼은 절대 누르지 마세요.",
      boiler_warn_2: "※ 외출할 때는 난방을 꺼 주세요. 단, 겨울철 외출 시에는 동파 방지를 위해 난방을 켜 두고 20°C로 설정해 주세요.",
      ac_title: "에어컨 (A/C)",
      alt_ac: "LG WHISEN 에어컨 리모컨 버튼에 색상별 점선 원이 표시된 사진",
      cap_ac: "✓ 에어컨 리모컨은 선반 위에 있습니다.",
      ac_leg_power: "<strong>전원 켜기/끄기</strong> 주황색 전원 버튼을 눌러 켜고 끕니다.",
      ac_leg_temp: "<strong>온도 조절 (온도조절 ▲/▼)</strong> 가운데 위·아래 화살표 버튼으로 온도를 맞춥니다.",
      ac_leg_wind: "<strong>바람 세기 (바람세기)</strong> 바람세기 버튼으로 세기를 조절합니다.",
      ac_leg_mode: "<strong>바람 방향 모드</strong> 안내 표시는 간접 바람 (간접바람) 버튼에 있고 바로 아래에 상하 바람 (상하바람) 버튼도 있습니다.",
      ac_leg_desired: "<strong>희망 온도 (희망)</strong> 화면 상단에 설정된 온도가 표시됩니다.",
      ac_warn: "※ 외출할 때는 에어컨 전원을 반드시 꺼 주세요.",
      tv_title: "TV 및 셋톱박스",
      alt_tv_1: "TV 리모컨 전원 버튼에 분홍 점선 표시",
      cap_tv_1: "① 리모컨 전원 버튼",
      alt_tv_2: "셋톱박스 앞면 초록 불 3개에 분홍 점선 표시",
      cap_tv_2: "② 초록 불 3개 (정상 작동)",
      alt_tv_3: "셋톱박스 뒷면 전원 버튼에 분홍 점선 표시",
      cap_tv_3: "③ 셋톱박스 뒷면 재부팅 버튼",
      tv_li_1: "TV 리모컨의 전원 버튼을 눌러 전원을 켭니다.",
      tv_li_2: "두 번째 사진처럼 셋톱박스에 <strong>초록 불 3개</strong>가 켜져 있으면 정상 작동 중입니다.",
      tv_li_3: "TV 화면이 나오지 않으면 셋톱박스 뒷면 전원 버튼을 눌러 재부팅해 주세요.",
      ind_title: "인덕션 (핫플레이트)",
      alt_ind_1: "인덕션 전원 버튼 위치에 노란 점선 원 표시",
      cap_ind_1: "① 전원 버튼 켜기/끄기",
      alt_ind_2: "인덕션 화력 조절 플러스 버튼에 파란 점선 원 표시",
      cap_ind_2: "② + 버튼으로 화력 조절",
      alt_ind_3: "인덕션 위 종이가방에 빨간 금지 표시",
      cap_ind_3: "③ 위 물건 적치 금지",
      ind_li_1: "전원을 켠 뒤 \"+\" 버튼으로 화력을 조절합니다.",
      ind_li_2: "사용 후에는 반드시 전원을 꺼 주세요.",
      ind_warn_1: "※ 화재 위험이 있으니 사용 후 전원을 꼭 꺼 주세요.",
      ind_warn_2: "※ 인덕션 위에 물건을 올려 두지 마세요. 외출 전에도 전원이 꺼져 있는지 확인해 주세요.",
      laundry_title: "세탁기",
      alt_laundry_1: "세탁기 ① 전원 버튼에 분홍 점선 표시",
      cap_laundry_1: "① 전원 버튼",
      alt_laundry_2: "세탁기 다이얼 ② 스피드워시 모드에 분홍 점선 표시",
      cap_laundry_2: "② 모드 선택 (스피드워시 위치)",
      alt_laundry_3: "세제 투입구 ③ 왼쪽 세탁 세제 칸과 ④ 오른쪽 파란 섬유유연제 칸",
      cap_laundry_3: "③ 세제(왼쪽) · ④ 유연제(오른쪽 파란 칸)",
      alt_laundry_4: "싱크대 아래 비치된 세탁 세제와 섬유유연제 용기",
      cap_laundry_4: "세제와 섬유유연제 (싱크대 아래)",
      laundry_li_1: "① 전원 버튼을 눌러 세탁기를 켭니다.",
      laundry_li_2: "② 레버(다이얼)를 돌려 2번 사진 위치(스피드워시 등)로 모드를 맞춥니다.",
      laundry_li_3: "③ 왼쪽 본세탁 칸에 세탁 세제를 넣으세요. ④ 오른쪽 파란 칸에 섬유유연제를 넣으세요. 오른쪽 아래(파란 칸 아래) 애벌세탁 칸은 사용하지 마세요.",
      laundry_li_4: "세탁 세제와 섬유유연제는 싱크대 아래 선반에 있습니다.",
      waste_title: "쓰레기 및 분리수거",
      waste_lead: "모든 쓰레기는 집 밖에 버리지 말고 아래 정해진 위치에 모아 주세요. 체크아웃 후 청소팀이 정리합니다.",
      sub_general: "일반쓰레기",
      sub_recycle: "재활용",
      sub_food: "음식물쓰레기",
      gen_title: "일반쓰레기",
      gen_bag_label: "봉투 위치 및 묶기",
      alt_gen_bag_1: "싱크대 아래 선반에 보관된 여분 쓰레기 봉투 위치",
      cap_gen_bag_1: "싱크대 아래 선반 여분 봉투 위치",
      alt_gen_bag_2: "여분으로 비치된 흰색 일반쓰레기 종량제 봉투",
      cap_gen_bag_2: "흰색 종량제 봉투(일반쓰레기용)",
      alt_gen_bag_3: "휴지통 속 흰색 봉투의 FULL 물결선 표시",
      cap_gen_bag_3: "FULL 물결선까지 차면 봉투를 꺼내 묶기",
      alt_gen_bag_4: "노란 점선 원과 Double tie 표기가 있는 이중 매듭 봉투",
      cap_gen_bag_4: "이중 매듭(Double tie)으로 단단히 묶기",
      gen_bin_label: "현관 앞 수거함 투입",
      alt_gen_bin_1: "① 이중 매듭으로 묶은 흰색 종량제 봉투",
      cap_gen_bin_1: "① 이중 매듭으로 단단히 묶기",
      alt_gen_bin_2: "② General Waste only 표기가 표시된 현관 앞 일반쓰레기 수거함",
      cap_gen_bin_2: "② 현관 앞 일반쓰레기 수거함(General Waste only) 확인",
      alt_gen_bin_3: "③ 일반쓰레기 수거함 안에 넣은 봉투(노란 점선 원 표시)",
      cap_gen_bin_3: "③ 묶은 봉투를 수거함 안에 넣기",
      gen_li_1: "휴지통에 있는 <strong>흰색 봉투</strong>에 일반쓰레기를 모읍니다.",
      gen_li_2: "봉투가 가득 차면 꺼내서 <strong>이중 매듭</strong>으로 단단히 묶어 주세요.",
      gen_li_3: "봉투가 떨어지면 싱크대 아래 선반에 여분이 있습니다. 여분까지 없으면 근처 편의점에서 <strong>20L</strong> 종량제 봉투를 구매할 수 있습니다.",
      gen_li_4: "묶은 봉투는 집 현관 앞 <strong>일반쓰레기 수거함(General Waste)</strong>에 넣어 주세요.",
      gen_warn: "※ 일반쓰레기는 절대 집 외부에 버리지 마세요. 현관 앞 수거함에 모아 두시면 체크아웃 후 청소팀이 처리합니다.",
      rec_title: "재활용",
      alt_rec_step_1: "① 투명 봉투에 재활용 플라스틱병을 담는 모습",
      cap_rec_step_1: "① 플라스틱·캔을 압축해 투명 봉투에 담기",
      alt_rec_step_2: "② 묶어 둔 투명 재활용 봉투",
      cap_rec_step_2: "② 재활용품을 담은 투명 봉투 묶기",
      alt_rec_step_3: "③ Recycle과 Paper 표기가 노란 점선 원으로 표시된 재활용 수거함",
      cap_rec_step_3: "③ 현관 앞 Recycle / Paper 수거함에 넣기",
      alt_rec_step_4: "접은 종이 박스를 오른쪽 Paper 수거함에 넣는 모습",
      cap_rec_step_4: "종이 박스는 분해·접어서 Paper 수거함에 넣기",
      alt_rec_2: "외부에 쌓아 둔 종이 박스에 빨간 금지 표시",
      cap_rec_2: "외부 적치 금지 예시",
      rec_li_1: "재활용품은 <strong>투명 봉투</strong>에 담아 모아 주세요.",
      rec_li_2: "플라스틱 용기와 캔은 부피가 줄어들도록 <strong>압축</strong>해 주세요.",
      rec_li_3: "종이 박스는 <strong>분해해서 접은 뒤</strong> 오른쪽 <strong>Paper</strong> 수거함에 넣어 주세요.",
      rec_li_4: "현관 앞·복도에 있는 <strong>재활용 수거함</strong>에 구분해 넣어 주세요. (플라스틱·캔: 왼쪽 <strong>Recycle</strong> / 접은 종이박스: 오른쪽 <strong>Paper</strong>)",
      rec_warn: "※ 재활용품을 집 외부에 절대 두지 마세요. 복도·현관 앞 재활용 수거함에 넣어 주시면 체크아웃 후 저희가 분리 배출합니다.",
      food_title: "음식물쓰레기",
      alt_food_step_1: "① 싱크대 배수구에서 음식물 거름망을 꺼내는 모습",
      cap_food_step_1: "① 싱크대 음식물 거름망 꺼내기",
      alt_food_step_2: "② 거름망 음식물을 검은 봉투에 비우는 모습",
      cap_food_step_2: "② 거름망 내용물을 검은 봉투에 비우기",
      alt_food_step_3: "③ 이중 매듭으로 묶은 검은 음식물쓰레기 봉투",
      cap_food_step_3: "③ 이중 매듭으로 묶어 싱크대 안에 보관",
      food_li_1: "음식물쓰레기 전용으로 <strong>검은 봉투</strong>를 사용해 주세요.",
      food_li_2: "싱크대 음식물 거름망을 꺼내 내용물을 검은 봉투에 모두 비웁니다.",
      food_li_3: "검은 봉투를 <strong>이중 매듭</strong>으로 단단히 묶어 <strong>싱크대 안</strong>에 넣어 두세요.",
      food_warn: "※ 음식물쓰레기는 절대 집 밖에 버리지 마세요. 체크아웃 후 청소팀이 모두 처리합니다.",
      rules_title: "숙소 이용 규칙 ★",
      rules_lead: "모든 시설과 비품을 소중히 사용해 주세요. 주요 수칙을 꼭 지켜 주시기 바랍니다.",
      rain_title: "외부 대문 우천 커버 닫기",
      rain_chk_label: "닫힌 상태와 열린 상태 비교",
      alt_rain_chk_a: "외부 대문 도어락 우천 커버를 완전히 닫은 올바른 모습",
      cap_rain_chk_a: "플라스틱 커버를 완전히 닫은 올바른 상태",
      alt_rain_chk_b: "빨간 금지 원이 표시된 열린 우천 커버 상태",
      cap_rain_chk_b: "커버를 열어 둔 위험 상태 (금지)",
      rain_step_label: "우천 커버 여닫는 순서",
      alt_rain_step_1: "① 비밀번호 입력 전 우천 커버를 여는 모습",
      cap_rain_step_1: "① 비밀번호 입력 전 바깥 커버 열기",
      alt_rain_step_2: "② 우천 커버가 열린 채 출입하는 모습",
      cap_rain_step_2: "② 문 열고 출입하기",
      alt_rain_step_3: "③ 노란 점선 원과 Close the cover 표시가 있는 닫힌 우천 커버",
      cap_rain_step_3: "③ 출입 후 반드시 커버 닫기(Close the cover)",
      cap_rain_1: "올바른 상태(첫 번째 사진)와 열어 둔 위험 상태(두 번째 사진)",
      rain_desc: "외출할 때 문이 제대로 닫혔는지 확인하세요. 외부 대문을 열고 닫을 때는 플라스틱 우천 커버를 반드시 닫아 주세요.",
      rain_warn: "※ 우천 커버를 열어 둔 채 문을 닫으면 문이 닫히지 않고 파손 위험이 있습니다.",
      slipper_title: "실내 신발·슬리퍼 탈의",
      alt_slipper: "실내 바닥 위 슬리퍼에 빨간 금지 표시",
      slipper_desc: "※ 숙소 안에서는 신발과 슬리퍼를 꼭 벗어 주세요.",
      wipe_title: "물티슈 변기 투입 금지",
      alt_wipe: "변기에 물티슈를 넣지 말라는 빨간 금지 표시 순서 사진",
      alt_wipe_a: "변기 위 물티슈 팩에 빨간 금지 표시",
      cap_wipe_a: "포장된 물티슈 변기 투입 금지",
      alt_wipe_b: "변기 위 열린 물티슈에 빨간 금지 표시",
      cap_wipe_b: "꺼낸 물티슈 변기 투입 금지",
      wipe_desc: "※ 물티슈는 변기에 버리지 말고 휴지통에 버려 주세요.",
      rule_smoke_title: "금연 (실내 및 숙소 인근)",
      rule_smoke_desc: "실내와 숙소 근처에서 흡연은 엄격히 금지됩니다. ※ 위반 시 서울시에서 과태료를 부과할 수 있습니다.",
      rule_pet_title: "반려동물 동반 금지",
      rule_pet_desc: "반려동물은 동반할 수 없습니다.",
      rule_party_title: "파티 및 큰 소음 금지",
      rule_party_desc: "파티와 큰 소음은 엄격히 금지됩니다. 이웃을 배려해 조용히 머물러 주세요.",
      rule_lock_title: "외출 시 잠금 및 전원 끄기",
      rule_lock_desc: "외출 전 문과 창문을 닫아 잠그고 인덕션·에어컨 등 모든 가전 전원을 꺼 주세요. (겨울철 보일러는 20°C 유지)",
      damage_title: "시설·비품 파손 금지",
      alt_damage_1: "빨간 X 표시가 된 실내 담배꽁초 사진",
      cap_damage_1: "담배꽁초 무단 투기·흡연 흔적 금지",
      alt_damage_2: "빨간 X 표시가 된 그을음·오염된 체크무늬 침구",
      cap_damage_2: "침구 그을음·오염 금지",
      alt_damage_3: "빨간 X 표시가 된 얼룩진 흰색 침구",
      cap_damage_3: "흰 침구 얼룩·오염 금지",
      alt_damage_4: "빨간 X 표시가 된 얼룩진 흰색 커튼",
      cap_damage_4: "커튼 오염·훼손 금지",
      alt_damage_5: "빨간 X 표시가 된 벽면 고리와 자국",
      cap_damage_5: "벽지 훼손·무단 부착물 금지",
      alt_damage_6: "빨간 X 표시가 된 벽지 붉은 얼룩",
      cap_damage_6: "벽지 붉은 얼룩·낙서 금지",
      alt_damage_7: "빨간 X 표시가 된 파손된 소형 가전",
      cap_damage_7: "비치 가전제품 파손 금지",
      alt_damage_8: "빨간 X 표시가 된 찍히고 벗겨진 문틀",
      cap_damage_8: "문틀 찍힘·파손 금지",
      alt_damage_9: "빨간 X 표시가 된 깨진 머그컵",
      cap_damage_9: "식기·머그컵 파손 금지",
      damage_desc: "숙소 내 시설이나 비품을 파손하지 마세요. 파손이 발생하면 호스트가 Airbnb를 통해 손해배상을 청구할 수 있습니다.",
      footer_copy: "© 2026 Moonlight Stay · 서울특별시 용산구 서계동",
      footer_image_copyright: "본 페이지에 사용된 이미지의 저작권은 Chloe에게 있습니다. © 2026 Chloe. All rights reserved.",
      btn_back_toc: "목차 ↑",
      aria_back_toc: "목차로 이동",
      lb_zoom_in: "확대",
      lb_zoom_out: "원본 맞추기",
      lb_close: "닫기",
      lb_prev: "이전",
      lb_next: "다음"
    },

    en: {
      page_title: "Moonlight Stay Check-in Guide",
      meta_desc: "Check-in and house manual for Moonlight Stay in Seoul. Address, Incheon Airport transit, walking directions from Seoul Station Exit 15, Wi-Fi, appliances, waste sorting, and rules.",
      skip_link: "Skip to main content",
      brand_sub: "Guest Guide",
      lang_nav_aria: "Language selection",
      toc_aria: "Section navigation",
      toc_label: "Contents",
      zoom_aria: "Enlarge photo",
      hero_eyebrow: "Check-in & House Manual",
      hero_desc: "Directions from Seoul Station Exit 15, entry instructions, Wi-Fi, appliance manuals, waste sorting, and house rules in one place.",
      fact_checkin_label: "Check-in",
      fact_checkin_val: "After 15:00",
      fact_luggage_label: "Luggage",
      fact_luggage_val: "From 13:00",
      fact_checkout_label: "Check-out",
      fact_checkout_val: "Before 11:00",
      nav_info: "Basic Info",
      nav_airport: "Airport",
      nav_directions: "Directions",
      nav_access: "Entry",
      nav_wifi: "Wi-Fi",
      nav_appliances: "Appliances",
      nav_waste: "Waste",
      nav_rules: "House Rules",
      info_title: "Basic Information",
      info_lead: "Property address, map links, and check-in/check-out schedule.",
      addr_ko_label: "Korean Address (Show to taxi driver)",
      addr_en_label: "English Address",
      btn_copy: "Copy",
      btn_copied: "Copied",
      toast_copied: "Copied to clipboard.",
      toast_copy_fail: "Copy failed. Please press and hold the text to copy manually.",
      taxi_tip: "※ If you take a taxi, please show this Korean address to the driver.",
      map_links_label: "Open in Maps",
      btn_google_map: "Open Google Map",
      btn_naver_map: "Open Naver Map",
      alt_location_map: "Map showing Seoul Station and Moonlight Stay area",
      cap_location_map: "Area map near Seoul Station (tap image to zoom) ※ Follow steps 1 to 10 from Exit 15 using the photos below.",
      sched_checkin_name: "Check-in",
      sched_checkin_time: "After 15:00",
      sched_checkin_note: "If the accommodation is ready early, we will notify you separately.",
      sched_luggage_name: "Luggage",
      sched_luggage_time: "From 13:00",
      sched_luggage_note: "If you wish to store luggage in advance, you may leave it from 1:00 PM.",
      sched_checkout_name: "Check-out",
      sched_checkout_time: "Before 11:00",
      sched_checkout_note: "Extending check-out time is not possible as other guests check in on the same day.",
      airport_title: "Incheon Int'l Airport to Seoul Station",
      airport_lead: "Four ways to reach Seoul Station from Incheon International Airport Terminal 1 and 2.",
      tr_time_label: "Duration",
      tr_fare_label: "Fare",
      tr1_title: "AREX Express Train",
      tr1_time: "40~50 min",
      tr1_fare: "11,000 KRW (USD $8)",
      tr1_note: "Non-stop express train from Terminal 1 and 2 to Seoul Station.",
      tr2_title: "General Subway (AREX)",
      tr2_time: "60~70 min",
      tr2_fare: "5,000 KRW (USD $3.5)",
      tr2_note: "All-stop train from Terminal 1 and 2 to Seoul Station.",
      tr3_title: "Airport Limousine Bus 6001",
      tr3_time: "60~80 min",
      tr3_fare: "17,000 KRW (USD $12~13)",
      tr3_note: "Take Bus No. 6001 and get off at Seoul Station.",
      tr4_title: "Taxi",
      tr4_time: "60~80 min",
      tr4_fare: "85,000~120,000 KRW (USD $65~90)",
      tr4_note: "To go straight to the house, show the <a href=\"#info\" class=\"text-link\">Korean address in Basic Information</a> to the driver.",
      btn_arex: "Official AREX Site",
      btn_bus: "Official Limousine Site",
      btn_taxi: "International Taxi Site",
      dir_title: "Directions from Seoul Station Exit 15",
      dir_lead: "Follow the arrows and dashed markers from Step 1 to Step 10. Tap any photo to enlarge.",
      step1_title: "Find Exit 15 signs",
      alt_dir_01a: "Concourse hallway and Exit 15 directional sign inside Seoul Station",
      cap_dir_01a: "Seoul Station concourse and Exit 15 direction sign",
      alt_dir_01b: "Exit 15 sign highlighted with a pink dashed box",
      cap_dir_01b: "Follow the Exit 15 sign (pink dashed box)",
      step1_desc: "Find Exit 15 of Seoul Station and follow the signs.",
      step2_title: "Go up the escalator",
      alt_dir_02a: "Overhead sign showing Exit 15 in a pink dashed box",
      cap_dir_02a: "Check Exit 15 direction on the overhead sign (pink dashed box)",
      alt_dir_02b: "Escalator leading up to Exit 15 with pink arrow",
      cap_dir_02b: "Follow the pink arrow up the escalator",
      step2_desc: "You will see an escalator leading to Exit 15. Keep going up.",
      step3_title: "Exit past GS25 at Exit 15",
      alt_dir_03a: "Exit directional sign seen at the top of the escalator",
      cap_dir_03a: "Ride the escalator to the top and check the exit sign",
      alt_dir_03b: "Exit 15 automatic doors beside GS25 marked with pink arrow and dashed box",
      cap_dir_03b: "Head out through Exit 15 beside GS25 (pink dashed box)",
      step3_desc: "At the top of the escalator, you will see Exit 15 and a GS25 convenience store. Go out through Exit 15.",
      step4_title: "Follow the arrows outside",
      alt_dir_04a: "Pink arrow pointing straight across the plaza outside Exit 15",
      cap_dir_04a: "Walk straight across the plaza following the pink arrow",
      alt_dir_04b: "Pink arrow crossing the small crosswalk at the end of the plaza",
      cap_dir_04b: "Cross the small crosswalk at the end of the plaza",
      step4_desc: "You will see a sign for Exit 15. Follow the arrows in the photos across the plaza and cross the small crosswalk at the end.",
      step5_title: "Cross the main road and turn left",
      alt_dir_05a: "Pink arrow heading toward the main road crosswalk in front of the red building",
      cap_dir_05a: "Spot the main road crosswalk in front of the red building",
      alt_dir_05b: "Pink arrow crossing the main road and turning left",
      cap_dir_05b: "Cross the crosswalk and continue to the left",
      step5_desc: "You will see a crosswalk on a major road with a red building behind it. Cross the crosswalk and keep walking to the left.",
      step6_title: "Turn right at Lotte Rent-a-Car",
      alt_dir_06a: "White Lotte Rent-a-Car building circled with pink dashed oval and right-turn arrow",
      cap_dir_06a: "Turn right at the white building (Lotte Rent-a-Car)",
      alt_dir_06b: "Pink arrow and dashed oval pointing to CAFE GIO on the alley corner",
      cap_dir_06b: "Walk down the alley toward CAFE GIO on the corner",
      step6_desc: "When you see the white building (Lotte Rent-a-Car), turn right and go inside the alley. Keep walking until you see CAFE GIO on the corner.",
      step7_title: "Turn left at CAFE GIO and go straight",
      alt_dir_07a: "CAFE GIO sign circled with pink dashed oval and left-turn alley arrow",
      cap_dir_07a: "Turn left into the alley at CAFE GIO (pink dashed oval)",
      alt_dir_07b: "Straight arrow pointing toward the white building circled with pink dashed oval",
      cap_dir_07b: "Go straight toward the white building ahead (pink dashed oval)",
      step7_desc: "When you see CAFE GIO, turn left and go up the road. When you see the buildings in the second photo, go straight toward the white building in the center.",
      step8_title: "Walk slightly up the hill",
      alt_dir_08: "Sequential photos with arrows guiding up a gentle hill",
      alt_dir_08a: "Pink arrow entering the narrow uphill lane on the left side of the building",
      cap_dir_08a: "Enter the narrow uphill lane on the left of the building",
      alt_dir_08b: "Pink arrow pointing further up the hill",
      cap_dir_08b: "Follow the arrow slightly further uphill",
      step8_desc: "You are almost there. Take the narrow uphill lane on the left side of the building shown in the first photo (follow the arrow), then continue slightly further following the arrow in the second photo. It is slightly hilly but not difficult.",
      step9_title: "Pass the silver door and blue door houses",
      alt_dir_09a: "Neighboring doors including silver door house marked with red X and right-turn arrow",
      cap_dir_09a: "Pass the red X neighbors (including silver door No. 35) and turn right",
      alt_dir_09b: "Blue door house marked with red X and arrow leading into the narrow alley",
      cap_dir_09b: "Pass the red X blue door house and walk straight into the alley",
      step9_desc: "At the top of the hill, you will see the silver door house (Address No: 35) in the first photo. Pass the neighboring doors marked with a red X in the first photo and turn right into the narrow alley, where you will see a blue door house on your left. Walk past the blue door house (keeping it on your left) and go straight three more steps down the narrow alley.",
      step9_warn: "※ None of the neighboring doors marked with a red X in the first photo (including the silver door house) or the blue door house in the second photo belong to our property. Please do not enter.",
      step10_title: "Arrive at Moonlight Stay",
      alt_dir_10a: "Front view of Moonlight Stay main gate marked with yellow dashed oval",
      cap_dir_10a: "Blue address plate (25-15) and black main gate (yellow dashed marker; sign is just to the left, see second photo)",
      alt_dir_10b: "Address plate 25-15 and black Moonlight Stay sign",
      cap_dir_10b: "Address No. 25-15 and Moonlight Stay sign",
      step10_desc: "You have arrived at Moonlight Stay. If you see the Moonlight Stay sign with address number 25-15, you are in the right place.",
      access_title: "Entry Instructions",
      access_lead: "For security, both door lock passwords will be sent separately on check-in day.",
      step11_title: "Main Gate (1st Door)",
      alt_dir_11: "Main gate door lock circled with red dashed ring",
      step11_desc: "Touch the door lock. When you hear a sound, enter the main gate password to unlock.",
      pin1_label: "Main Gate Password",
      step11_warn: "※ There are neighbors living next door. Please be careful not to make noise when entering.",
      step12_title: "Inner Entrance (2nd Door)",
      alt_dir_12: "Dark gray inner door lock circled with red dashed ring",
      step12_desc: "Touch the door lock. When you hear a sound, enter the second password to unlock.",
      pin2_label: "2nd Door Password",
      pin_notice: "Provided separately on check-in day",
      rain_cover_link_note: "※ Open the outer plastic cover before entering the password, and always close both the outer and inner plastic covers when entering, exiting, or shutting the gate.",
      rain_cover_link_cta: "See rain cover guide",
      wifi_title: "Free Wi-Fi",
      wifi_lead: "Tap Copy to paste the network ID and password directly.",
      wifi_ip_note: "※ The sticker on the physical router labels the ID as IP.",
      alt_wifi: "Wi-Fi router showing ID and PW label stickers",
      cap_wifi: "Wi-Fi router label inside the accommodation",
      app_title: "Appliance Guide",
      app_lead: "Select an appliance below to jump directly to its guide.",
      sub_boiler: "Boiler & Hot Water",
      sub_ac: "A/C",
      sub_tv: "TV",
      sub_induction: "Hot Plate",
      sub_laundry: "Laundry",
      boiler_title: "Heating & Hot Water",
      alt_boiler: "SiHAS boiler wall controller with color-coded dashed ovals on key buttons",
      cap_boiler: "✓ The controller is on the wall of the room with the super single bed.",
      boiler_leg_power: "<strong>Power On/Off (전원)</strong> (bottom-right 전원 button)",
      boiler_leg_temp: "<strong>Temperature Display</strong> Left is current temperature (현재온도); the right dashed oval is desired temperature (설정온도).",
      boiler_leg_updown: "<strong>Temperature Control</strong> Press Up (올림, ▲) or Down (내림, ▼) in the center. Winter recommended setting: 27°C.",
      boiler_leg_heat: "<strong>Heating Function (실내난방)</strong> When the light is on, room heating is active. Do not use in summer.",
      boiler_leg_hot: "<strong>Hot Water Only (온수전용)</strong> Produces hot water only when lit. Use this mode only during summer.",
      boiler_warn_1: "※ Do not press any buttons other than the ones explained here.",
      boiler_warn_2: "※ Please turn off heating when going out. In winter only, keep heating on at 20°C when going out to prevent freezing.",
      ac_title: "Air Conditioner (A/C)",
      alt_ac: "LG WHISEN air conditioner remote control with color-coded dashed ovals",
      cap_ac: "✓ The A/C remote control is on the shelf.",
      ac_leg_power: "<strong>Power On/Off</strong> Press the orange button to turn on or off.",
      ac_leg_temp: "<strong>Temperature Control (온도조절 ▲/▼)</strong> Use the center up/down arrows to adjust.",
      ac_leg_wind: "<strong>Wind Speed (바람세기)</strong> Press this button to adjust fan strength.",
      ac_leg_mode: "<strong>Wind Direction Mode</strong> Indirect wind (간접바람, marked on guide); vertical swing (상하바람) is just below.",
      ac_leg_desired: "<strong>Desired Temperature (희망)</strong> Shown at the top of the remote screen.",
      ac_warn: "※ Please turn off the A/C when going out.",
      tv_title: "TV & Set-top Box",
      alt_tv_1: "TV remote power button highlighted in pink",
      cap_tv_1: "① Remote power button",
      alt_tv_2: "Three green lights on the front of the set-top box highlighted",
      cap_tv_2: "② 3 green lights (normal)",
      alt_tv_3: "Power button on back of set-top box highlighted",
      cap_tv_3: "③ Rear reboot button",
      tv_li_1: "Press the power button on the TV remote control to turn it on.",
      tv_li_2: "If the set-top box shows <strong>three green lights</strong> (second photo), it is operating normally.",
      tv_li_3: "If the TV does not work, press the power button on the back of the set-top box to reboot it.",
      ind_title: "Induction (Hot Plate)",
      alt_ind_1: "Induction power button circled in yellow",
      cap_ind_1: "① Power on/off",
      alt_ind_2: "Plus heat control button circled in blue",
      cap_ind_2: "② Press + to adjust heat",
      alt_ind_3: "Paper bag on induction cooktop with red prohibition sign",
      cap_ind_3: "③ Keep cooktop clear",
      ind_li_1: "Turn on the power and press \"+\" to adjust the heat level.",
      ind_li_2: "Always turn off the power after use.",
      ind_warn_1: "※ To prevent fire hazards, make sure to turn off the power after use.",
      ind_warn_2: "※ Never place any items on top of the induction cooktop. Double-check that it is off before going out.",
      laundry_title: "Washing Machine",
      alt_laundry_1: "Washing machine ① power button highlighted",
      cap_laundry_1: "① Power button",
      alt_laundry_2: "Dial ② set to Speed Wash position",
      cap_laundry_2: "② Mode dial (Speed Wash / 스피드워시)",
      alt_laundry_3: "Detergent tray ③ left main wash and ④ right blue fabric softener box",
      cap_laundry_3: "③ Detergent (left) · ④ Softener (right blue)",
      alt_laundry_4: "Laundry detergent and fabric softener bottles under sink",
      cap_laundry_4: "Detergent & softener (under sink)",
      laundry_li_1: "① Press the power button to turn on the washing machine.",
      laundry_li_2: "② Turn the dial to select the mode shown in photo 2 (Speed Wash, 스피드워시).",
      laundry_li_3: "③ Put laundry detergent in the left main wash compartment (본세탁용세제). ④ Put fabric softener in the blue box on the right (섬유유연제). Do not use the pre-wash compartment at the bottom right (below the blue box).",
      laundry_li_4: "Laundry detergent and fabric softener are on the shelf under the sink.",
      waste_title: "Garbage & Recycling",
      waste_lead: "Never leave trash outside the house. Place it in the designated spots below and our cleaning team will handle it after check-out.",
      sub_general: "General Waste",
      sub_recycle: "Recycling",
      sub_food: "Food Waste",
      gen_title: "General Waste",
      gen_bag_label: "Extra Bags & Tying",
      alt_gen_bag_1: "Extra garbage bags stored on the shelf under the sink",
      cap_gen_bag_1: "Extra bags on the shelf under the sink",
      alt_gen_bag_2: "White volume-based plastic bag for general waste",
      cap_gen_bag_2: "White garbage bag (for general waste)",
      alt_gen_bag_3: "White bag in the trash bin marked with a FULL wavy line",
      cap_gen_bag_3: "Remove and tie when filled up to the FULL line",
      alt_gen_bag_4: "Double-tied bag marked with yellow dashed oval and Double tie label",
      cap_gen_bag_4: "Tie tightly with a double knot (Double tie)",
      gen_bin_label: "Entrance Bin Disposal",
      alt_gen_bin_1: "① White garbage bag tied with a double knot",
      cap_gen_bin_1: "① Tie tightly with a double knot",
      alt_gen_bin_2: "② Entrance bin labeled General Waste only circled in yellow",
      cap_gen_bin_2: "② Locate the entrance bin (General Waste only)",
      alt_gen_bin_3: "③ Tied bag placed inside the entrance bin circled in yellow",
      cap_gen_bin_3: "③ Place the tied bag inside the bin",
      gen_li_1: "Collect general trash in the <strong>white plastic bag</strong> inside the trash can.",
      gen_li_2: "When full, take it out and tie a <strong>double knot</strong> tightly.",
      gen_li_3: "Extra bags are under the sink shelf. If you run out, you can buy an official volume-based garbage bag (<strong>종량제 봉투, 20L</strong>) at a nearby convenience store.",
      gen_li_4: "Place the tied bag into the <strong>General Waste bin</strong> in front of the entrance.",
      gen_warn: "※ Never throw general waste outside the house. Place it in the entrance bin and our cleaning team will dispose of it after check-out.",
      rec_title: "Recycling",
      alt_rec_step_1: "① Putting a plastic bottle into a clear plastic bag",
      cap_rec_step_1: "① Compress plastics and cans into a clear bag",
      alt_rec_step_2: "② Clear plastic bag tied shut",
      cap_rec_step_2: "② Tie the clear recycling bag",
      alt_rec_step_3: "③ Recycle and Paper bins circled with yellow dashed oval",
      cap_rec_step_3: "③ Place into the entrance Recycle / Paper bin",
      alt_rec_step_4: "Putting a folded paper box into the right Paper bin",
      cap_rec_step_4: "Disassemble and fold paper boxes into the Paper bin",
      alt_rec_2: "Stacked cardboard boxes outside with red prohibition mark",
      cap_rec_2: "Do not stack outside",
      rec_li_1: "Collect recyclables in <strong>clear plastic bags</strong>.",
      rec_li_2: "<strong>Compress</strong> plastic containers and cans to reduce volume.",
      rec_li_3: "<strong>Disassemble and fold</strong> paper boxes before putting them in the right <strong>Paper</strong> bin.",
      rec_li_4: "Sort them into the <strong>recycling bins</strong> in front of the entrance / hallway (plastics & cans: left <strong>Recycle</strong> / folded paper boxes: right <strong>Paper</strong>).",
      rec_warn: "※ Never leave recyclables outside the house. Place them in the recycling basket in the hallway and we will sort and dispose of them after check-out.",
      food_title: "Food Waste",
      alt_food_step_1: "① Removing the food waste strainer from the sink drain",
      cap_food_step_1: "① Remove the sink food waste strainer",
      alt_food_step_2: "② Emptying food waste from the strainer into a black bag",
      cap_food_step_2: "② Empty the strainer contents into a black bag",
      alt_food_step_3: "③ Black food waste bag tied tightly with a double knot",
      cap_food_step_3: "③ Double-tie and keep inside the sink",
      food_li_1: "Use a <strong>black plastic bag</strong> for food waste only.",
      food_li_2: "Remove the food waste strainer from the sink and empty everything into the black bag.",
      food_li_3: "Tie the black bag tightly with a <strong>double knot</strong> and keep it <strong>inside the sink</strong>.",
      food_warn: "※ Never throw food waste outside. Our cleaning team will take care of everything after check-out.",
      rules_title: "House Rules ★",
      rules_lead: "Please take good care of all facilities and items and follow these rules during your stay.",
      rain_title: "Close the Outer Gate Rain Cover",
      rain_chk_label: "Closed vs. Open Comparison",
      alt_rain_chk_a: "Outer gate plastic rain cover closed properly",
      cap_rain_chk_a: "Correct state: plastic cover fully closed",
      alt_rain_chk_b: "Open rain cover marked with a red prohibition circle",
      cap_rain_chk_b: "Hazard: cover left open (prohibited)",
      rain_step_label: "How to Open and Close",
      alt_rain_step_1: "① Opening the outer rain cover before entering password",
      cap_rain_step_1: "① Open the outer cover before entering password",
      alt_rain_step_2: "② Entering or exiting with the rain cover open",
      cap_rain_step_2: "② Open the door and enter or exit",
      alt_rain_step_3: "③ Closed rain cover circled in yellow with Close the cover label",
      cap_rain_step_3: "③ Always close the cover afterward (Close the cover)",
      cap_rain_1: "Closed (first photo) vs open hazard (second photo)",
      rain_desc: "Make sure the door is closed properly when going out. Always close the plastic rain cover when opening or closing the outer gate.",
      rain_warn: "※ If you close the gate with the rain cover open, the door will not shut properly and may be damaged.",
      slipper_title: "No Shoes or Slippers Indoors",
      alt_slipper: "Slippers on indoor floor with red prohibition sign",
      slipper_desc: "※ Please take off your shoes and slippers while inside the accommodation.",
      wipe_title: "Do Not Flush Wet Wipes",
      alt_wipe: "Sequential photos prohibiting flushing wet wipes down the toilet",
      alt_wipe_a: "Wet wipe pack over toilet marked with red prohibition sign",
      cap_wipe_a: "Do not flush packaged wet wipes",
      alt_wipe_b: "Opened wet wipe over toilet marked with red prohibition sign",
      cap_wipe_b: "Do not flush pulled-out wet wipes",
      wipe_desc: "※ Do not flush wet wipes down the toilet. Use the trash bin instead.",
      rule_smoke_title: "No Smoking (Indoors & Nearby)",
      rule_smoke_desc: "Smoking inside or near the property is strictly prohibited. ※ Violations are subject to fines imposed by the Seoul Metropolitan Government.",
      rule_pet_title: "No Pets",
      rule_pet_desc: "Pets are not allowed.",
      rule_party_title: "No Parties or Loud Noise",
      rule_party_desc: "Parties and loud noises are strictly prohibited out of respect for neighbors.",
      rule_lock_title: "Lock Up & Turn Off Appliances",
      rule_lock_desc: "Keep doors and windows closed and locked, and turn off all appliances including induction and A/C before leaving. (Keep boiler at 20°C in winter.)",
      damage_title: "No Damage to Facilities or Items",
      alt_damage_1: "Cigarette butts indoors marked with a red X",
      cap_damage_1: "No cigarette butts or smoking traces",
      alt_damage_2: "Burned and stained checkered bedding marked with a red X",
      cap_damage_2: "No burns or stains on bedding",
      alt_damage_3: "Stained white bedding marked with a red X",
      cap_damage_3: "No stains on white bedding",
      alt_damage_4: "Stained white curtain marked with a red X",
      cap_damage_4: "No stains or damage to curtains",
      alt_damage_5: "Wall hooks and marks marked with a red X",
      cap_damage_5: "No wallpaper damage or unapproved hooks",
      alt_damage_6: "Red stain on wallpaper marked with a red X",
      cap_damage_6: "No red marks or scribbles on wallpaper",
      alt_damage_7: "Damaged small appliance marked with a red X",
      cap_damage_7: "No damage to provided appliances",
      alt_damage_8: "Chipped door frame marked with a red X",
      cap_damage_8: "No dents or chips on door frames",
      alt_damage_9: "Broken ceramic mug marked with a red X",
      cap_damage_9: "No broken mugs or tableware",
      damage_desc: "Do not damage facilities or items inside the accommodation. The host may request compensation by filing a claim through Airbnb.",
      footer_copy: "© 2026 Moonlight Stay · Seogye-dong, Yongsan-gu, Seoul",
      footer_image_copyright: "All images used on this page are copyrighted by Chloe. © 2026 Chloe. All rights reserved.",
      btn_back_toc: "Contents ↑",
      aria_back_toc: "Back to contents",
      lb_zoom_in: "Zoom in",
      lb_zoom_out: "Fit screen",
      lb_close: "Close",
      lb_prev: "Prev",
      lb_next: "Next"
    },

    zh: {
      page_title: "Moonlight Stay 入住指南",
      meta_desc: "Moonlight Stay 入住及住宿指南。包含地址、仁川机场交通、首尔站15号出口路线、入户说明、家电使用、垃圾分类与住宿规则。",
      skip_link: "跳至正文",
      brand_sub: "Guest Guide",
      lang_nav_aria: "选择语言",
      toc_aria: "章节目录",
      toc_label: "目录",
      zoom_aria: "放大查看图片",
      hero_eyebrow: "入住与住宿使用指南",
      hero_desc: "整理了从首尔站15号出口前往住宿的路线、门禁说明、Wi-Fi、家电操作、垃圾分类及住宿规则。",
      fact_checkin_label: "入住",
      fact_checkin_val: "15:00 后",
      fact_luggage_label: "行李寄存",
      fact_luggage_val: "13:00 起",
      fact_checkout_label: "退房",
      fact_checkout_val: "11:00 前",
      nav_info: "基本信息",
      nav_airport: "机场交通",
      nav_directions: "路线指引",
      nav_access: "入户门禁",
      nav_wifi: "Wi-Fi",
      nav_appliances: "家电使用",
      nav_waste: "垃圾分类",
      nav_rules: "住宿规则",
      info_title: "基本信息",
      info_lead: "住宿地址、地图链接以及入住和退房时间说明。",
      addr_ko_label: "韩文地址（出示给出租车司机）",
      addr_en_label: "英文地址",
      btn_copy: "复制",
      btn_copied: "已复制",
      toast_copied: "已复制到剪贴板。",
      toast_copy_fail: "复制失败，请长按文字手动复制。",
      taxi_tip: "※ 乘坐出租车时，请向司机出示以上韩文地址。",
      map_links_label: "打开地图",
      btn_google_map: "打开 Google Map",
      btn_naver_map: "打开 Naver Map",
      alt_location_map: "首尔站及 Moonlight Stay 周边地图",
      cap_location_map: "首尔站西侧位置略图（点击图片可放大）※ 请以15号出口为起点，按第1至第10步照片前进。",
      sched_checkin_name: "入住时间",
      sched_checkin_time: "15:00 后",
      sched_checkin_note: "如住宿提前准备就绪，将另行通知。",
      sched_luggage_name: "行李寄存",
      sched_luggage_time: "13:00 起",
      sched_luggage_note: "如需提前放置行李，可于下午1点起存放在住宿内。",
      sched_checkout_name: "退房时间",
      sched_checkout_time: "11:00 前",
      sched_checkout_note: "当天有下一位住客入住，无法延迟退房。",
      airport_title: "仁川机场前往首尔站",
      airport_lead: "从仁川国际机场1号、2号航站楼前往首尔站的4种交通方式。",
      tr_time_label: "所需时间",
      tr_fare_label: "费用",
      tr1_title: "AREX 直通列车",
      tr1_time: "40~50分钟",
      tr1_fare: "11,000韩元 (USD $8)",
      tr1_note: "从仁川机场1、2号航站楼直达首尔站。",
      tr2_title: "AREX 普通列车",
      tr2_time: "60~70分钟",
      tr2_fare: "5,000韩元 (USD $3.5)",
      tr2_note: "从仁川机场1、2号航站楼经停各站前往首尔站。",
      tr3_title: "机场大巴 6001路",
      tr3_time: "60~80分钟",
      tr3_fare: "17,000韩元 (USD $12~13)",
      tr3_note: "乘坐6001路机场巴士并在首尔站下车。",
      tr4_title: "出租车",
      tr4_time: "60~80分钟",
      tr4_fare: "85,000~120,000韩元 (USD $65~90)",
      tr4_note: "如直接前往住宿，请向司机出示<a href=\"#info\" class=\"text-link\">基本信息中的韩文地址</a>。",
      btn_arex: "AREX 官方网站",
      btn_bus: "机场大巴官方网站",
      btn_taxi: "国际出租车网站",
      dir_title: "首尔站15号出口路线指引",
      dir_lead: "请按图片中的箭头与虚线标记从第1步走到第10步。点击图片可放大查看。",
      step1_title: "寻找首尔站15号出口指示牌",
      alt_dir_01a: "首尔站大厅通道与15号出口方向指示牌",
      cap_dir_01a: "首尔站大厅通道与15号出口方向牌",
      alt_dir_01b: "粉色虚线框标出的首尔站15号出口指示牌",
      cap_dir_01b: "确认15号出口指示牌（粉色虚线框）后前进",
      step1_desc: "找到首尔站15号出口并沿指示牌前进。",
      step2_title: "乘自动扶梯上行",
      alt_dir_02a: "顶部指示牌中用粉色虚线框标出的15号出口方向",
      cap_dir_02a: "查看顶部指示牌15号出口方向（粉色虚线框）",
      alt_dir_02b: "通往15号出口的自动扶梯及粉色箭头",
      cap_dir_02b: "按粉色箭头乘自动扶梯上行",
      step2_desc: "看到通往15号出口的自动扶梯后，请一直乘扶梯向上。",
      step3_title: "从 GS25 旁15号出口出去",
      alt_dir_03a: "扶梯顶端可见的出口方向指示牌",
      cap_dir_03a: "乘扶梯到顶并确认出口方向",
      alt_dir_03b: "GS25 便利店旁15号出口自动门的粉色箭头和虚线框",
      cap_dir_03b: "从 GS25 旁15号出口门（粉色虚线框）走出",
      step3_desc: "乘扶梯到达顶部后可见15号出口和 GS25 便利店，请从15号出口走出。",
      step4_title: "按室外箭头方向前进",
      alt_dir_04a: "15号出口外广场指引直行的粉色箭头",
      cap_dir_04a: "沿粉色箭头直行穿过广场",
      alt_dir_04b: "穿过广场尽头小斑马线的粉色箭头",
      cap_dir_04b: "过广场尽头的小斑马线",
      step4_desc: "看到15号出口标志后，请按照片中箭头穿过广场，再过广场尽头的小斑马线。",
      step5_title: "过主路斑马线后向左走",
      alt_dir_05a: "指向红色建筑前主路斑马线的粉色箭头",
      cap_dir_05a: "确认红色建筑前的主路斑马线位置",
      alt_dir_05b: "穿过主路斑马线后向左转弯的粉色箭头",
      cap_dir_05b: "过斑马线后继续向左步行",
      step5_desc: "主路斑马线后方有红色建筑。穿过斑马线后一直向左步行。",
      step6_title: "在 Lotte Rent-a-Car 处右转",
      alt_dir_06a: "粉色虚线圆圈标出的白色 Lotte Rent-a-Car 建筑与右转箭头",
      cap_dir_06a: "在白色建筑（Lotte Rent-a-Car）前右转",
      alt_dir_06b: "指向巷口拐角 CAFE GIO 的粉色箭头和虚线圆圈",
      cap_dir_06b: "沿小巷向拐角 CAFE GIO 方向前进",
      step6_desc: "看到白色建筑（Lotte Rent-a-Car）后右转进入巷内，继续步行可见拐角处的 CAFE GIO。",
      step7_title: "在 CAFE GIO 处左转并直行",
      alt_dir_07a: "CAFE GIO 招牌标有粉色虚线圆圈及左转巷道箭头",
      cap_dir_07a: "在 CAFE GIO（粉色虚线圆圈）前左转进巷",
      alt_dir_07b: "指向正前方白色建筑粉色虚线圆圈的直行箭头",
      cap_dir_07b: "朝正前方白色建筑（粉色虚线圆圈）直行",
      step7_desc: "看到 CAFE GIO 后左转沿路上行。出现第二张照片中的建筑时，朝中间白色建筑直行。",
      step8_title: "沿坡道继续向上走",
      alt_dir_08: "沿坡道上行的顺序箭头指引照片",
      alt_dir_08a: "指向建筑左侧窄坡道入口的粉色箭头",
      cap_dir_08a: "进入建筑左侧的窄坡道",
      alt_dir_08b: "指向坡道上方的粉色箭头",
      cap_dir_08b: "按箭头继续向上走一点",
      step8_desc: "快到了。请从第一张照片建筑左侧的窄坡道（按箭头方向）走上去，再按第二张照片的箭头继续向上走一点即可。坡度略陡但并不难走。",
      step9_title: "经过银门房屋和蓝门房屋",
      alt_dir_09a: "标有红色 X 的银门邻居家门与右转箭头",
      cap_dir_09a: "经过红 X 邻居家（含银门35号）后右转",
      alt_dir_09b: "标有红色 X 的蓝门房屋及窄巷直行箭头",
      cap_dir_09b: "经过红 X 蓝门房屋继续朝窄巷内直行",
      step9_desc: "走到坡道尽头后，可见第一张照片所示的银门房屋（门牌号：35）。经过第一张照片中标有红色 X 的邻居家大门并右转进入窄巷，左侧会出现一扇蓝门房屋。请将蓝门房屋留在左侧并经过它，继续朝窄巷里面直行三步。",
      step9_warn: "※ 第一张照片中标有红色 X 的邻居家门（含银门房屋）及第二张照片的蓝门房屋均非本住宿，请勿进入。",
      step10_title: "到达 Moonlight Stay",
      alt_dir_10a: "Moonlight Stay 大门正面及黄色虚线标记",
      cap_dir_10a: "蓝色门牌（25-15）与黑色大门外观（黄色虚线标记，招牌就在正左侧，请参考第二张照片）",
      alt_dir_10b: "门牌号 25-15 与 Moonlight Stay 黑色招牌",
      cap_dir_10b: "门牌号 25-15 与 Moonlight Stay 招牌",
      step10_desc: "已到达 Moonlight Stay。看到带有门牌号 25-15 的 Moonlight Stay 招牌即说明找对了位置。",
      access_title: "入户门禁说明",
      access_lead: "为确保安全，大门与二道门密码将在入住当天另行通知。",
      step11_title: "大门（第一道门）",
      alt_dir_11: "大门电子锁位置的红色虚线圆圈标注",
      step11_desc: "轻触电子锁听到提示音后，输入大门密码即可开门。",
      pin1_label: "大门密码",
      step11_warn: "※ 隔壁住有邻居，进出时请注意不要发出噪音。",
      step12_title: "玄关门（第二道门）",
      alt_dir_12: "深灰色二道门电子锁位置的红色虚线圆圈标注",
      step12_desc: "轻触电子锁听到提示音后，输入第二道门密码即可开门。",
      pin2_label: "二道门密码",
      pin_notice: "入住当天另行通知",
      rain_cover_link_note: "※ 输入密码前请打开外侧塑料防雨罩，进出或关门时请务必合上内外两侧的塑料防雨罩。",
      rain_cover_link_cta: "查看防雨罩说明",
      wifi_title: "免费 Wi-Fi",
      wifi_lead: "点击复制按钮即可粘贴网络名称和密码。",
      wifi_ip_note: "※ 路由器机身贴纸上将 ID 标注为 IP。",
      alt_wifi: "贴有 ID 与 PW 标签的室内 Wi-Fi 路由器",
      cap_wifi: "室内 Wi-Fi 路由器信息贴纸",
      app_title: "家电使用指南",
      app_lead: "点击下方项目可快速跳转查看对应操作说明。",
      sub_boiler: "地暖·热水",
      sub_ac: "空调",
      sub_tv: "电视·机顶盒",
      sub_induction: "电磁炉",
      sub_laundry: "洗衣机",
      boiler_title: "地暖与热水器",
      alt_boiler: "SiHAS 锅炉控制器按键彩色虚线标注图",
      cap_boiler: "✓ 控制器位于放置单人加大床房间的墙面上。",
      boiler_leg_power: "<strong>电源开关 (전원)</strong>（右下角 전원 键）",
      boiler_leg_temp: "<strong>温度显示</strong> 左侧为当前温度 (현재온도)，右侧虚线圆圈为设定温度 (설정온도)。",
      boiler_leg_updown: "<strong>温度调节</strong> 按中间上升 (올림, ▲) 或下降 (내림, ▼) 键调节。冬季建议设定为 27°C。",
      boiler_leg_heat: "<strong>采暖功能 (실내난방)</strong> 指示灯亮起时开启室内采暖。夏季请勿使用。",
      boiler_leg_hot: "<strong>仅热水 (온수전용)</strong> 指示灯亮起时仅供应热水。请仅在夏季使用此模式。",
      boiler_warn_1: "※ 请勿触碰说明以外的其他按键。",
      boiler_warn_2: "※ 外出时请关闭暖气。仅冬季外出时请保持开启并设为 20°C 以防冻结。",
      ac_title: "空调 (A/C)",
      alt_ac: "LG WHISEN 空调遥控器按键彩色虚线标注图",
      cap_ac: "✓ 空调遥控器放在架子上。",
      ac_leg_power: "<strong>电源开关</strong> 按橙色电源键开启或关闭。",
      ac_leg_temp: "<strong>温度调节 (온도조절 ▲/▼)</strong> 使用中间上下箭头键调整。",
      ac_leg_wind: "<strong>风速 (바람세기)</strong> 按此键调节风量。",
      ac_leg_mode: "<strong>风向模式</strong> 指南标注位置为间接风 (간접바람)，其正下方为上下扫风 (상하바람) 键。",
      ac_leg_desired: "<strong>设定温度 (희망)</strong> 显示在遥控器屏幕上方。",
      ac_warn: "※ 外出时请务必关闭空调。",
      tv_title: "电视与机顶盒",
      alt_tv_1: "电视遥控器电源键粉色虚线标注",
      cap_tv_1: "① 遥控器电源键",
      alt_tv_2: "机顶盒正面三盏绿灯粉色虚线标注",
      cap_tv_2: "② 3盏绿灯（正常）",
      alt_tv_3: "机顶盒背面电源键粉色虚线标注",
      cap_tv_3: "③ 背面重启按钮",
      tv_li_1: "按电视遥控器上的电源键打开电视。",
      tv_li_2: "如第二张照片所示，机顶盒亮起<strong>三盏绿灯</strong>即表示运行正常。",
      tv_li_3: "若电视无画面，请按机顶盒背面的电源键进行重启。",
      ind_title: "电磁炉",
      alt_ind_1: "电磁炉电源键黄色虚线圆圈标注",
      cap_ind_1: "① 电源开关",
      alt_ind_2: "火力加号键蓝色虚线圆圈标注",
      cap_ind_2: "② 按 + 键调节火力",
      alt_ind_3: "电磁炉上纸袋标有红色禁止标志",
      cap_ind_3: "③ 炉面禁止堆放物品",
      ind_li_1: "开启电源后按“+”键调节火力。",
      ind_li_2: "使用后请务必关闭电源。",
      ind_warn_1: "※ 为防发生火灾，使用完毕后请务必关闭电源。",
      ind_warn_2: "※ 请勿在电磁炉上放置任何物品，外出前请确认已断电。",
      laundry_title: "洗衣机",
      alt_laundry_1: "洗衣机 ① 电源键粉色虚线标注",
      cap_laundry_1: "① 电源键",
      alt_laundry_2: "旋钮 ② 速洗模式位置粉色虚线标注",
      cap_laundry_2: "② 模式旋钮（速洗 / 스피드워시）",
      alt_laundry_3: "洗涤剂盒 ③ 左侧主洗格与 ④ 右侧蓝色柔顺剂格",
      cap_laundry_3: "③ 洗衣液（左）· ④ 柔顺剂（右蓝格）",
      alt_laundry_4: "水槽下方架子上的洗衣液与柔顺剂",
      cap_laundry_4: "洗衣液与柔顺剂（水槽下方）",
      laundry_li_1: "① 按电源键启动洗衣机。",
      laundry_li_2: "② 转动旋钮选择第2张照片所示位置（速洗模式，스피드워시）。",
      laundry_li_3: "③ 左侧主洗格 (본세탁용세제) 倒入洗衣液，④ 右侧蓝色格 (섬유유연제) 倒入柔顺剂。请勿使用右下角（蓝色格下方）的预洗格。",
      laundry_li_4: "洗衣液与柔顺剂存放在水槽下方的架子上。",
      waste_title: "垃圾与分类",
      waste_lead: "请勿将垃圾丢弃在屋外。按以下说明放在指定位置，退房后清洁团队会统一处理。",
      sub_general: "一般垃圾",
      sub_recycle: "可回收物",
      sub_food: "厨余垃圾",
      gen_title: "一般垃圾",
      gen_bag_label: "垃圾袋位置与扎法",
      alt_gen_bag_1: "水槽下方架子上的备用垃圾袋位置",
      cap_gen_bag_1: "水槽下方架子上的备用垃圾袋",
      alt_gen_bag_2: "备用白色一般垃圾计量袋",
      cap_gen_bag_2: "白色计量垃圾袋（一般垃圾用）",
      alt_gen_bag_3: "垃圾桶内白色袋子上的 FULL 波浪线标记",
      cap_gen_bag_3: "装至 FULL 波浪线时取出扎紧",
      alt_gen_bag_4: "标有黄色虚线圆圈和 Double tie 的双结垃圾袋",
      cap_gen_bag_4: "打双结扎紧（Double tie）",
      gen_bin_label: "投入门口垃圾箱",
      alt_gen_bin_1: "① 打好双结的白色垃圾袋",
      cap_gen_bin_1: "① 打双结扎紧",
      alt_gen_bin_2: "② 标有 General Waste only 的门口垃圾箱",
      cap_gen_bin_2: "② 确认门口一般垃圾箱（General Waste only）",
      alt_gen_bin_3: "③ 黄色虚线圆圈标出的箱内垃圾袋",
      cap_gen_bin_3: "③ 将扎好的袋子放入箱内",
      gen_li_1: "请用垃圾桶内的<strong>白色塑料袋</strong>装一般垃圾。",
      gen_li_2: "装满后取出并打<strong>双结</strong>扎紧。",
      gen_li_3: "水槽下方有备用袋。如用完，可在附近便利店购买官方计量垃圾袋（<strong>종량제 봉투, 20L</strong>）。",
      gen_li_4: "将扎好的袋子放入玄关门口的<strong>一般垃圾箱（General Waste）</strong>内。",
      gen_warn: "※ 切勿将一般垃圾扔到屋外。放入门口垃圾箱后，退房时清洁团队会负责处理。",
      rec_title: "可回收物",
      alt_rec_step_1: "① 将塑料瓶放入透明塑料袋",
      cap_rec_step_1: "① 压扁塑料与易拉罐后装入透明袋",
      alt_rec_step_2: "② 扎好的透明回收袋",
      cap_rec_step_2: "② 扎紧透明回收袋",
      alt_rec_step_3: "③ 黄色虚线圆圈标出的 Recycle 与 Paper 回收箱",
      cap_rec_step_3: "③ 放入门口 Recycle / Paper 回收箱",
      alt_rec_step_4: "将折平纸箱放入右侧 Paper 回收箱",
      cap_rec_step_4: "纸箱拆开折平后放入 Paper 回收箱",
      alt_rec_2: "屋外堆放纸箱标有红色禁止标志",
      cap_rec_2: "禁止堆放于屋外",
      rec_li_1: "请将可回收物装入<strong>透明塑料袋</strong>。",
      rec_li_2: "请<strong>压扁</strong>塑料容器和易拉罐以减小体积。",
      rec_li_3: "请将纸箱<strong>拆开折平</strong>后放入右侧 <strong>Paper</strong> 回收箱。",
      rec_li_4: "请分类放入玄关门口或走廊的<strong>回收箱</strong>内（塑料·易拉罐：左侧 <strong>Recycle</strong> / 折平纸箱：右侧 <strong>Paper</strong>）。",
      rec_warn: "※ 切勿将可回收物放在屋外。请放入走廊·门口回收篮，退房后我们将统一分类处理。",
      food_title: "厨余垃圾",
      alt_food_step_1: "① 从水槽排水口取出厨余滤篮",
      cap_food_step_1: "① 取出水槽厨余滤篮",
      alt_food_step_2: "② 将滤篮中的厨余倒入黑色袋",
      cap_food_step_2: "② 将滤篮内容物倒入黑色袋",
      alt_food_step_3: "③ 打好双结的黑色厨余垃圾袋",
      cap_food_step_3: "③ 打双结扎紧后放入水槽内",
      food_li_1: "厨余垃圾请专用<strong>黑色塑料袋</strong>。",
      food_li_2: "取出水槽厨余滤篮，将内容物全部倒入黑色袋中。",
      food_li_3: "将黑色袋打<strong>双结</strong>扎紧后放在<strong>水槽内</strong>。",
      food_warn: "※ 切勿将厨余垃圾扔到屋外。退房后清洁团队会全部处理。",
      rules_title: "住宿规则 ★",
      rules_lead: "请爱护住宿内的所有设施与物品，入住期间请遵守以下规则。",
      rain_title: "合上室外大门防雨罩",
      rain_chk_label: "闭合与敞开状态对比",
      alt_rain_chk_a: "完全合上防雨罩的正确状态",
      cap_rain_chk_a: "正确状态：完全合上防雨罩",
      alt_rain_chk_b: "标有红色禁止圆圈的敞开防雨罩",
      cap_rain_chk_b: "危险状态：防雨罩敞开（禁止）",
      rain_step_label: "防雨罩开关顺序",
      alt_rain_step_1: "① 输入密码前打开防雨罩",
      cap_rain_step_1: "① 输入密码前打开外侧防雨罩",
      alt_rain_step_2: "② 防雨罩开启状态下进出",
      cap_rain_step_2: "② 开门进出",
      alt_rain_step_3: "③ 黄色虚线圆圈与 Close the cover 提示的闭合防雨罩",
      cap_rain_step_3: "③ 进出后务必合上防雨罩（Close the cover）",
      cap_rain_1: "正确合上（第一张照片）与敞开危险（第二张照片）",
      rain_desc: "外出时请确认门已关严。开关室外大门时，请务必合上塑料防雨罩。",
      rain_warn: "※ 若防雨罩敞开就关门，门将无法关上并存在损坏风险。",
      slipper_title: "室内请脱鞋及拖鞋",
      alt_slipper: "室内地板上的拖鞋标有红色禁止标志",
      slipper_desc: "※ 进入住宿室内请务必脱下鞋子与拖鞋。",
      wipe_title: "湿巾禁止投入马桶",
      alt_wipe: "禁止将湿巾冲入马桶的顺序警示照片",
      alt_wipe_a: "马桶上方的湿巾包装标有红色禁止标志",
      cap_wipe_a: "禁止将整包湿巾投入马桶",
      alt_wipe_b: "马桶上方的已抽取湿巾标有红色禁止标志",
      cap_wipe_b: "禁止将抽出的湿巾投入马桶",
      wipe_desc: "※ 湿巾请勿冲入马桶，请丢入垃圾桶。",
      rule_smoke_title: "禁止吸烟（室内及周边）",
      rule_smoke_desc: "室内及住宿附近严禁吸烟。※ 违反规定可能会受到首尔市政府罚款。",
      rule_pet_title: "禁止携带宠物",
      rule_pet_desc: "不允许携带宠物入住。",
      rule_party_title: "禁止派对与喧哗",
      rule_party_desc: "严禁举办派对或发出巨大噪音，请体谅邻里保持安静。",
      rule_lock_title: "外出请锁好门窗并断电",
      rule_lock_desc: "外出前请关闭并锁好门窗，关闭电磁炉、空调等所有家电。（冬季地暖保持 20°C）",
      damage_title: "禁止损坏设施与物品",
      alt_damage_1: "标有红色 X 的室内烟蒂照片",
      cap_damage_1: "禁止丢弃烟蒂与吸烟痕迹",
      alt_damage_2: "标有红色 X 的烧损污渍格子床品",
      cap_damage_2: "禁止床品烫损与污渍",
      alt_damage_3: "标有红色 X 的污渍白色床品",
      cap_damage_3: "禁止白色床品污渍",
      alt_damage_4: "标有红色 X 的污渍白色窗帘",
      cap_damage_4: "禁止窗帘污损",
      alt_damage_5: "标有红色 X 的墙面挂钩与痕迹",
      cap_damage_5: "禁止损坏墙纸与擅自粘贴挂钩",
      alt_damage_6: "标有红色 X 的墙纸红色污渍",
      cap_damage_6: "禁止墙纸红渍与涂鸦",
      alt_damage_7: "标有红色 X 的损坏小家电",
      cap_damage_7: "禁止损坏屋内家电",
      alt_damage_8: "标有红色 X 的磕碰破损门框",
      cap_damage_8: "禁止磕碰损坏门框",
      alt_damage_9: "标有红色 X 的破损马克杯",
      cap_damage_9: "禁止打碎餐具与杯子",
      damage_desc: "请勿损坏住宿内的设施或物品。若发生损坏，房东可通过 Airbnb 申请赔偿。",
      footer_copy: "© 2026 Moonlight Stay · 首尔特别市龙山区西界洞",
      footer_image_copyright: "本页面使用的图片版权归 Chloe 所有。© 2026 Chloe. All rights reserved.",
      btn_back_toc: "目录 ↑",
      aria_back_toc: "返回目录",
      lb_zoom_in: "放大",
      lb_zoom_out: "适应屏幕",
      lb_close: "关闭",
      lb_prev: "上一张",
      lb_next: "下一张"
    },

    ja: {
      page_title: "Moonlight Stay チェックイン案内",
      meta_desc: "Moonlight Stayのチェックイン・宿泊案内ページです。住所、空港アクセス、ソウル駅15番出口からの道順、入室方法、家電の使い方、ルールをご案内します。",
      skip_link: "本文へ移動",
      brand_sub: "Guest Guide",
      lang_nav_aria: "言語選択",
      toc_aria: "目次",
      toc_label: "目次",
      zoom_aria: "写真を拡大表示",
      hero_eyebrow: "チェックイン・宿泊ガイド",
      hero_desc: "ソウル駅15番出口からの道順、入室方法、Wi-Fi、家電の使い方、ゴミ分別、宿泊ルールをまとめました。",
      fact_checkin_label: "チェックイン",
      fact_checkin_val: "15:00 以降",
      fact_luggage_label: "荷物預かり",
      fact_luggage_val: "13:00 から",
      fact_checkout_label: "チェックアウト",
      fact_checkout_val: "11:00 まで",
      nav_info: "基本情報",
      nav_airport: "空港アクセス",
      nav_directions: "道順",
      nav_access: "入室方法",
      nav_wifi: "Wi-Fi",
      nav_appliances: "家電",
      nav_waste: "ゴミ分別",
      nav_rules: "ルール",
      info_title: "基本情報",
      info_lead: "住所、地図リンク、チェックイン・チェックアウト時間のご案内です。",
      addr_ko_label: "韓国語住所（タクシー提示用）",
      addr_en_label: "英語住所",
      btn_copy: "コピー",
      btn_copied: "コピー完了",
      toast_copied: "クリップボードにコピーしました。",
      toast_copy_fail: "コピーできませんでした。文字を長押しして手動でコピーしてください。",
      taxi_tip: "※ タクシーをご利用の際は、上記の韓国語住所を運転手にお見せください。",
      map_links_label: "地図を開く",
      btn_google_map: "Google Map を開く",
      btn_naver_map: "Naver Map を開く",
      alt_location_map: "ソウル駅と Moonlight Stay 周辺地図",
      cap_location_map: "ソウル駅西側周辺マップ（タップで拡大）※ 15番出口を起点に、下の1〜10番の写真に沿って進んでください。",
      sched_checkin_name: "チェックイン",
      sched_checkin_time: "15:00 以降",
      sched_checkin_note: "早めに準備が整った場合は別途ご連絡します。",
      sched_luggage_name: "荷物預かり",
      sched_luggage_time: "13:00 から",
      sched_luggage_note: "お荷物を先に置かれる場合は13時からお預かりできます。",
      sched_checkout_name: "チェックアウト",
      sched_checkout_time: "11:00 まで",
      sched_checkout_note: "当日に次のゲストがチェックインするため、延長はできません。",
      airport_title: "仁川国際空港からソウル駅への行き方",
      airport_lead: "仁川空港第1・第2ターミナルからソウル駅へ向かう4つの交通手段です。",
      tr_time_label: "所要時間",
      tr_fare_label: "料金",
      tr1_title: "AREX 直通列車",
      tr1_time: "40〜50分",
      tr1_fare: "11,000ウォン (USD $8)",
      tr1_note: "第1・第2ターミナルからソウル駅までノンストップで移動します。",
      tr2_title: "AREX 一般列車",
      tr2_time: "60〜70分",
      tr2_fare: "5,000ウォン (USD $3.5)",
      tr2_note: "第1・第2ターミナルから各駅停車でソウル駅へ向かいます。",
      tr3_title: "空港リムジンバス 6001番",
      tr3_time: "60〜80分",
      tr3_fare: "17,000ウォン (USD $12〜13)",
      tr3_note: "6001番バスに乗車し、ソウル駅で下車します。",
      tr4_title: "タクシー",
      tr4_time: "60〜80分",
      tr4_fare: "85,000〜120,000ウォン (USD $65〜90)",
      tr4_note: "宿の前まで直接向かう際は、<a href=\"#info\" class=\"text-link\">基本情報の韓国語住所</a>をお見せください。",
      btn_arex: "AREX 公式サイト",
      btn_bus: "空港リムジン公式サイト",
      btn_taxi: "インターナショナルタクシー",
      dir_title: "ソウル駅15番出口からの道順",
      dir_lead: "写真の矢印と点線に沿って1番から10番の順にお進みください。写真をタップすると拡大できます。",
      step1_title: "ソウル駅15番出口の案内表示を探す",
      alt_dir_01a: "ソウル駅構内の通路と15番出口方向案内",
      cap_dir_01a: "ソウル駅構内通路と15番出口の案内表示",
      alt_dir_01b: "ピンクの点線枠で示された15番出口案内表示",
      cap_dir_01b: "15番出口表示（ピンクの点線枠）を確認して進む",
      step1_desc: "ソウル駅15番出口を見つけ、案内表示に沿って進みます。",
      step2_title: "エスカレーターで上へ進む",
      alt_dir_02a: "ピンクの点線枠で示された天井の15番出口案内",
      cap_dir_02a: "天井案内で15番出口方向（ピンクの点線枠）を確認",
      alt_dir_02b: "15番出口へ続くエスカレーターとピンクの矢印",
      cap_dir_02b: "ピンクの矢印に沿ってエスカレーターに乗る",
      step2_desc: "15番出口へ続くエスカレーターがあります。そのまま上までお上がりください。",
      step3_title: "GS25 横の15番出口を出る",
      alt_dir_03a: "エスカレーター上端で見える出口案内表示",
      cap_dir_03a: "エスカレーターを上りきって出口方向を確認",
      alt_dir_03b: "GS25 横の15番出口自動ドアに示されたピンクの矢印と点線枠",
      cap_dir_03b: "GS25 横の15番出口（ピンクの点線枠）から外へ出る",
      step3_desc: "エスカレーターを上りきると15番出口と GS25 が見えます。15番出口から外に出てください。",
      step4_title: "外の矢印の方向へ進む",
      alt_dir_04a: "15番出口外の広場を直進するピンクの矢印",
      cap_dir_04a: "矢印に沿って広場を直進",
      alt_dir_04b: "広場奥の小さな横断歩道を渡るピンクの矢印",
      cap_dir_04b: "広場奥の小さな横断歩道を渡る",
      step4_desc: "15番出口の標識が見えます。写真の矢印に沿って広場を進み、奥にある小さな横断歩道を渡ってください。",
      step5_title: "大通りの横断歩道を渡り左へ",
      alt_dir_05a: "赤い建物前の大通り横断歩道を指すピンクの矢印",
      cap_dir_05a: "赤い建物前の大通り横断歩道を確認",
      alt_dir_05b: "横断歩道を渡り左へ曲がるピンクの矢印",
      cap_dir_05b: "横断歩道を渡ってから左へ進む",
      step5_desc: "大通りの横断歩道の奥に赤い建物が見えます。横断歩道を渡って左へまっすぐ歩いてください。",
      step6_title: "Lotte Rent-a-Car を右折",
      alt_dir_06a: "ピンクの点線円で示された白い Lotte Rent-a-Car 建物と右折矢印",
      cap_dir_06a: "白い建物（Lotte Rent-a-Car）の前を右折",
      alt_dir_06b: "路地先の角にある CAFE GIO を指すピンクの矢印と点線円",
      cap_dir_06b: "路地の角にある CAFE GIO 方向へ進む",
      step6_desc: "白い建物（Lotte Rent-a-Car）が見えたら右折して路地へ入ります。そのまま歩くと角に CAFE GIO が見えます。",
      step7_title: "CAFE GIO を左折して直進",
      alt_dir_07a: "CAFE GIO 看板にピンクの点線円と左折矢印が示された写真",
      cap_dir_07a: "CAFE GIO（ピンクの点線円）前の路地へ左折",
      alt_dir_07b: "正面の白い建物にピンクの点線円と直進矢印が示された写真",
      cap_dir_07b: "正面の白い建物（ピンクの点線円）へ直進",
      step7_desc: "CAFE GIO が見えたら左折して坂を上ります。2枚目の写真の建物が見えたら中央の白い建物へ向かって直進してください。",
      step8_title: "坂道をもう少し上る",
      alt_dir_08: "坂道を上る方向を順番に示す写真",
      alt_dir_08a: "建物の左側にある細い坂道へのピンクの矢印",
      cap_dir_08a: "建物左側の細い坂道へ入る",
      alt_dir_08b: "坂道の上方向を示すピンクの矢印",
      cap_dir_08b: "矢印に沿ってもう少し上る",
      step8_desc: "もうすぐ到着です。1枚目の写真の建物の左側にある細い坂道（矢印方向）を上り、2枚目の写真の矢印に従ってもう少し進んでください。少し上り坂ですが歩きやすい道です。",
      step9_title: "銀色のドアの家と青いドアの家を通過",
      alt_dir_09a: "赤い X マークが付いた銀色のドアの家と右折矢印",
      cap_dir_09a: "赤い X の近隣の家（銀色のドア35番含む）を過ぎて右折",
      alt_dir_09b: "赤い X マークが付いた青いドアの家と路地直進矢印",
      cap_dir_09b: "赤い X の青いドアの家を過ぎて路地へ直進",
      step9_desc: "坂の上に着くと1枚目の写真のような銀色のドアの家（番地: 35）が見えます。1枚目の写真で赤い X マークが付いた近隣のドアを通り過ぎて右折し、細い路地に入ると左手に青いドアの家があります。青いドアの家を左に見て通り過ぎ、細い路地の奥へさらに3歩ほど直進してください。",
      step9_warn: "※ 1枚目の写真で赤い X マークが付いた近隣の家（銀色のドアの家を含む）と2枚目の写真の青いドアの家は、いずれも当宿ではありません。入らないようご注意ください。",
      step10_title: "Moonlight Stay に到着",
      alt_dir_10a: "黄色い点線で示された Moonlight Stay の門正面",
      cap_dir_10a: "青い住所プレート（25-15）と黒い門の外観（黄色い点線部分、看板はすぐ左側にあり2枚目の写真参照）",
      alt_dir_10b: "番地 25-15 と Moonlight Stay の黒い看板",
      cap_dir_10b: "番地 25-15 と Moonlight Stay 看板",
      step10_desc: "Moonlight Stay に到着しました。番地 25-15 の Moonlight Stay 看板が見つかれば正しい場所です。",
      access_title: "入室方法",
      access_lead: "セキュリティのため、門と2つ目の玄関の暗証番号はチェックイン当日に別途ご案内します。",
      step11_title: "門（1つ目のドア）",
      alt_dir_11: "赤い点線円で示された門の電子ロック",
      step11_desc: "電子ロックをタッチして音が鳴ったら、門の暗証番号を入力して開けます。",
      pin1_label: "門の暗証番号",
      step11_warn: "※ 隣に住民の方が住んでいますので、出入りの際は音にご配慮ください。",
      step12_title: "玄関（2つ目のドア）",
      alt_dir_12: "赤い点線円で示された濃いグレーの玄関ドアの電子ロック",
      step12_desc: "電子ロックをタッチして音が鳴ったら、2つ目の暗証番号を入力して開けます。",
      pin2_label: "2つ目の玄関暗証番号",
      pin_notice: "チェックイン当日に別途ご案内します",
      rain_cover_link_note: "※ 暗証番号を入力する前に外側のプラスチックカバーを開け、出入りや門を閉める際は内側と外側の両カバーを必ず閉めてください。",
      rain_cover_link_cta: "雨よけカバーの案内を見る",
      wifi_title: "無料 Wi-Fi",
      wifi_lead: "コピーボタンを押すと ID とパスワードをそのまま入力できます。",
      wifi_ip_note: "※ ルーター本体のシールには IP と記載されています。",
      alt_wifi: "ID と PW シールが貼られた Wi-Fi ルーター",
      cap_wifi: "室内の Wi-Fi ルーターラベル",
      app_title: "家電の使い方",
      app_lead: "必要な家電を選ぶとすぐに案内へ移動できます。",
      sub_boiler: "ボイラー・給湯",
      sub_ac: "エアコン",
      sub_tv: "TV・チューナー",
      sub_induction: "IHコンロ",
      sub_laundry: "洗濯機",
      boiler_title: "ボイラー・給湯",
      alt_boiler: "色分けされた点線円が付いた SiHAS ボイラー操作パネル",
      cap_boiler: "✓ スーパーシングルベッドがある部屋の壁に操作パネルがあります。",
      boiler_leg_power: "<strong>電源 オン/オフ (전원)</strong>（右下の 전원 ボタン）",
      boiler_leg_temp: "<strong>温度表示</strong> 左が現在温度 (현재온도)、右の点線円が設定温度 (설정온도) です。",
      boiler_leg_updown: "<strong>温度調整</strong> 中央の上げる (올림, ▲)・下げる (내림, ▼) ボタンで調整します。冬の推奨は 27°C です。",
      boiler_leg_heat: "<strong>暖房機能 (실내난방)</strong> ランプが点灯すると暖房が稼働します。夏は使用しないでください。",
      boiler_leg_hot: "<strong>給湯専用 (온수전용)</strong> ランプ点灯時はお湯のみ出ます。夏のみこの機能をご使用ください。",
      boiler_warn_1: "※ 説明以外のボタンは絶対に押さないでください。",
      boiler_warn_2: "※ 外出時は暖房をお切りください。ただし冬に外出する際は凍結防止のため 20°C に設定したままにしてください。",
      ac_title: "エアコン (A/C)",
      alt_ac: "色分けされた点線円が付いた LG WHISEN エアコンリモコン",
      cap_ac: "✓ エアコンのリモコンは棚の上にあります。",
      ac_leg_power: "<strong>電源 オン/オフ</strong> オレンジ色のボタンで操作します。",
      ac_leg_temp: "<strong>温度調整 (온도조절 ▲/▼)</strong> 中央の上下ボタンで調整します。",
      ac_leg_wind: "<strong>風量 (바람세기)</strong> このボタンで風量を切り替えます。",
      ac_leg_mode: "<strong>風向きモード</strong> 説明図の丸印は間接風 (간접바람) で、すぐ下に上下スイング (상하바람) ボタンがあります。",
      ac_leg_desired: "<strong>設定温度 (희망)</strong> 画面上部に表示されます。",
      ac_warn: "※ 外出時はエアコンの電源を必ずお切りください。",
      tv_title: "TV・セットトップボックス",
      alt_tv_1: "ピンクの点線で示された TV リモコン電源ボタン",
      cap_tv_1: "① リモコン電源ボタン",
      alt_tv_2: "前面の緑ランプ3つをピンクの点線で表示",
      cap_tv_2: "② 緑ランプ3つ（正常）",
      alt_tv_3: "背面の再起動電源ボタンをピンクの点線で表示",
      cap_tv_3: "③ 背面再起動ボタン",
      tv_li_1: "TV リモコンの電源ボタンを押して電源を入れます。",
      tv_li_2: "2枚目の写真のようにセットトップボックスに<strong>緑のランプが3つ</strong>点灯していれば正常です。",
      tv_li_3: "映らない場合は、背面の電源ボタンを押して再起動してください。",
      ind_title: "IHコンロ（ホットプレート）",
      alt_ind_1: "黄色の点線円で示された電源ボタン",
      cap_ind_1: "① 電源オン/オフ",
      alt_ind_2: "青色の点線円で示された火力調整 + ボタン",
      cap_ind_2: "② + ボタンで火力調整",
      alt_ind_3: "コンロ上の紙袋に赤い禁止マーク",
      cap_ind_3: "③ コンロ上に物を置かない",
      ind_li_1: "電源を入れ、「+」ボタンで火力を調整します。",
      ind_li_2: "使用後は必ず電源を切ってください。",
      ind_warn_1: "※ 火災の危険があるため、使用後は必ず電源をオフにしてください。",
      ind_warn_2: "※ IHコンロの上に物を置かないでください。外出前も電源オフをご確認ください。",
      laundry_title: "洗濯機",
      alt_laundry_1: "洗濯機 ① 電源ボタンのピンク点線表示",
      cap_laundry_1: "① 電源ボタン",
      alt_laundry_2: "ダイヤル ② スピードコース位置のピンク点線表示",
      cap_laundry_2: "② モード選択（スピード / 스피드워시）",
      alt_laundry_3: "洗剤投入口 ③ 左が洗剤、④ 右の青い枠が柔軟剤",
      cap_laundry_3: "③ 洗剤（左）・④ 柔軟剤（右青枠）",
      alt_laundry_4: "シンク下の洗剤と柔軟剤のボトル",
      cap_laundry_4: "洗剤と柔軟剤（シンク下）",
      laundry_li_1: "① 電源ボタンを押して電源を入れます。",
      laundry_li_2: "② ダイヤルを回し、写真2の位置（スピードウォッシュ、스피드워시）に合わせます。",
      laundry_li_3: "③ 左の本洗い用スペース (본세탁용세제) に洗剤、④ 右の青いスペース (섬유유연제) に柔軟剤を入れます。右下（青い枠の下）の予洗い欄は使用しないでください。",
      laundry_li_4: "洗剤と柔軟剤はシンク下の棚に置いてあります。",
      waste_title: "ゴミ・分別案内",
      waste_lead: "ゴミは家の外に置かず、下記の指定場所へまとめてください。チェックアウト後に清掃チームが処理します。",
      sub_general: "一般ゴミ",
      sub_recycle: "リサイクル",
      sub_food: "生ゴミ",
      gen_title: "一般ゴミ",
      gen_bag_label: "ゴミ袋の場所と結び方",
      alt_gen_bag_1: "シンク下の棚に保管された予備のゴミ袋",
      cap_gen_bag_1: "シンク下の棚にある予備袋の場所",
      alt_gen_bag_2: "予備の白い一般ゴミ従量制袋",
      cap_gen_bag_2: "白い従量制ゴミ袋（一般ゴミ用）",
      alt_gen_bag_3: "ゴミ箱の白い袋に描かれた FULL の波線",
      cap_gen_bag_3: "FULL の波線まで溜まったら取り出して結ぶ",
      alt_gen_bag_4: "黄色い点線円と Double tie が表示された二重結びの袋",
      cap_gen_bag_4: "二重結び（Double tie）でしっかり結ぶ",
      gen_bin_label: "玄関前ボックスへの投入",
      alt_gen_bin_1: "① 二重結びで結んだ白いゴミ袋",
      cap_gen_bin_1: "① 二重結びでしっかり結ぶ",
      alt_gen_bin_2: "② General Waste only 表示の玄関前ゴミ箱",
      cap_gen_bin_2: "② 玄関前の一般ゴミ箱（General Waste only）を確認",
      alt_gen_bin_3: "③ 黄色い点線円で示されたボックス内のゴミ袋",
      cap_gen_bin_3: "③ 結んだ袋をボックスの中へ入れる",
      gen_li_1: "ゴミ箱内の<strong>白い袋</strong>に一般ゴミをまとめます。",
      gen_li_2: "いっぱいになったら取り出し、<strong>二重結び</strong>でしっかり縛ってください。",
      gen_li_3: "予備袋はシンク下の棚にあります。切れた場合は近くのコンビニで公式の従量制ゴミ袋（<strong>종량제 봉투・20L</strong>）をご購入いただけます。",
      gen_li_4: "縛った袋は玄関前の<strong>一般ゴミ箱（General Waste）</strong>に入れてください。",
      gen_warn: "※ 一般ゴミを絶対に外に捨てないでください。玄関前のボックスに入れておけば清掃チームが処理します。",
      rec_title: "リサイクル",
      alt_rec_step_1: "① 透明な袋にペットボトルを入れる様子",
      cap_rec_step_1: "① プラスチック・缶を潰して透明な袋へ",
      alt_rec_step_2: "② 結んだ透明なリサイクル袋",
      cap_rec_step_2: "② 透明なリサイクル袋を結ぶ",
      alt_rec_step_3: "③ 黄色い点線円で示された Recycle と Paper の回収箱",
      cap_rec_step_3: "③ 玄関前の Recycle / Paper ボックスへ入れる",
      alt_rec_step_4: "折りたたんだ段ボールを右側の Paper 箱へ入れる様子",
      cap_rec_step_4: "段ボール箱は解体して畳み Paper ボックスへ",
      alt_rec_2: "屋外に積まれた段ボール箱の赤い禁止マーク",
      cap_rec_2: "屋外放置禁止の例",
      rec_li_1: "リサイクルゴミは<strong>透明な袋</strong>に入れてください。",
      rec_li_2: "プラスチック容器や缶はかさばらないよう<strong>潰して</strong>ください。",
      rec_li_3: "段ボール箱は<strong>解体して折りたたんで</strong>右の <strong>Paper</strong> ボックスへ入れてください。",
      rec_li_4: "玄関前・廊下の<strong>リサイクル回収ボックス</strong>に分けて入れてください（プラスチック・缶：左 <strong>Recycle</strong> ／ 畳んだ段ボール箱：右 <strong>Paper</strong>）。",
      rec_warn: "※ リサイクル品を絶対に外に置かないでください。廊下・玄関前の回収ボックスに入れていただければチェックアウト後に分別して処理します。",
      food_title: "生ゴミ",
      alt_food_step_1: "① シンクの排水口から水切りカゴを取り出す様子",
      cap_food_step_1: "① シンクの水切りカゴを取り出す",
      alt_food_step_2: "② 水切りカゴの中身を黒い袋へ移す様子",
      cap_food_step_2: "② カゴの中身を黒い袋へ移す",
      alt_food_step_3: "③ 二重結びで縛った黒い生ゴミ袋",
      cap_food_step_3: "③ 二重結びで縛ってシンク内に置く",
      food_li_1: "生ゴミ専用として<strong>黒い袋</strong>をご使用ください。",
      food_li_2: "シンクの水切りカゴを取り出し、中身をすべて黒い袋に移します。",
      food_li_3: "黒い袋を<strong>二重結び</strong>でしっかり縛り、<strong>シンクの中</strong>に置いてください。",
      food_warn: "※ 生ゴミを絶対に外へ捨てないでください。チェックアウト後に清掃チームが処理します。",
      rules_title: "宿泊ルール ★",
      rules_lead: "設備と備品を大切にお使いいただき、以下のルールをお守りください。",
      rain_title: "外門の雨よけカバーを閉める",
      rain_chk_label: "閉じた状態と開いた状態の比較",
      alt_rain_chk_a: "雨よけカバーを完全に閉じた正しい状態",
      cap_rain_chk_a: "正しい状態：カバーを完全に閉める",
      alt_rain_chk_b: "赤い禁止マークが付いた開いたままのカバー",
      cap_rain_chk_b: "危険な状態：開けっ放し（禁止）",
      rain_step_label: "雨よけカバーの開閉手順",
      alt_rain_step_1: "① 暗証番号入力前にカバーを開ける様子",
      cap_rain_step_1: "① 入力前に外側のカバーを開ける",
      alt_rain_step_2: "② カバーを開けて出入りする様子",
      cap_rain_step_2: "② ドアを開けて出入りする",
      alt_rain_step_3: "③ 黄色い点線円と Close the cover が付いた閉じたカバー",
      cap_rain_step_3: "③ 出入り後は必ず閉める（Close the cover）",
      cap_rain_1: "閉じた状態（1枚目の写真）と開けた危険状態（2枚目の写真）",
      rain_desc: "外出時はドアが確実に閉まっているかご確認ください。外門を開閉する際は、プラスチック製の雨よけカバーを必ず閉めてください。",
      rain_warn: "※ 雨よけカバーを開けたまま閉めると、ドアが閉まらず破損する恐れがあります。",
      slipper_title: "室内は靴・スリッパを脱ぐ",
      alt_slipper: "室内床のスリッパに赤い禁止マーク",
      slipper_desc: "※ 宿泊施設内では靴とスリッパを必ず脱いでください。",
      wipe_title: "ウェットティッシュをトイレに流さない",
      alt_wipe: "ウェットティッシュの投入を禁止する順番写真",
      alt_wipe_a: "トイレ上のウェットティッシュの袋に赤い禁止マーク",
      cap_wipe_a: "袋入りウェットティッシュの投入禁止",
      alt_wipe_b: "トイレ上の取り出したウェットティッシュに赤い禁止マーク",
      cap_wipe_b: "取り出したウェットティッシュの投入禁止",
      wipe_desc: "※ ウェットティッシュはトイレに流さず、ゴミ箱に捨ててください。",
      rule_smoke_title: "禁煙（室内および周辺）",
      rule_smoke_desc: "室内および施設周辺での喫煙は固く禁じられています。※ 違反時はソウル市による過料の対象となります。",
      rule_pet_title: "ペット同伴禁止",
      rule_pet_desc: "ペットは同伴できません。",
      rule_party_title: "パーティー・騒音禁止",
      rule_party_desc: "パーティーや大きな騒音は厳禁です。近隣へのご配慮をお願いします。",
      rule_lock_title: "外出時の施錠・電源オフ",
      rule_lock_desc: "外出前はドアと窓を閉めて施錠し、IHコンロ・エアコンなど全家電の電源をオフにしてください。（冬のボイラーは20°C維持）",
      damage_title: "設備・備品の破損禁止",
      alt_damage_1: "赤い X マークが付いた室内の吸い殻",
      cap_damage_1: "吸い殻の放置・喫煙痕禁止",
      alt_damage_2: "赤い X マークが付いた焦げ・汚れのあるチェック柄寝具",
      cap_damage_2: "寝具の焦げ・汚れ禁止",
      alt_damage_3: "赤い X マークが付いた汚れのある白い寝具",
      cap_damage_3: "白い寝具の汚れ禁止",
      alt_damage_4: "赤い X マークが付いた汚れのある白いカーテン",
      cap_damage_4: "カーテンの汚れ・破損禁止",
      alt_damage_5: "赤い X マークが付いた壁のフックと跡",
      cap_damage_5: "壁紙の傷・無断フック禁止",
      alt_damage_6: "赤い X マークが付いた壁紙の赤い汚れ",
      cap_damage_6: "壁紙の赤い汚れ・落書き禁止",
      alt_damage_7: "赤い X マークが付いた破損した小型家電",
      cap_damage_7: "備え付け家電の破損禁止",
      alt_damage_8: "赤い X マークが付いた欠けたドア枠",
      cap_damage_8: "ドア枠の傷・破損禁止",
      alt_damage_9: "赤い X マークが付いた割れたマグカップ",
      cap_damage_9: "食器・マグカップの破損禁止",
      damage_desc: "室内の設備や備品を破損しないでください。破損が生じた場合、ホストが Airbnb を通じて損害賠償を請求する場合があります。",
      footer_copy: "© 2026 Moonlight Stay · ソウル特別市龍山区西界洞",
      footer_image_copyright: "本ページで使用されている画像の著作権は Chloe に帰属します。© 2026 Chloe. All rights reserved.",
      btn_back_toc: "目次 ↑",
      aria_back_toc: "目次へ戻る",
      lb_zoom_in: "拡大",
      lb_zoom_out: "全体表示",
      lb_close: "閉じる",
      lb_prev: "前へ",
      lb_next: "次へ"
    }
  };

  function getSavedLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get("lang");
      if (qLang && SUPPORTED_LANGS.indexOf(qLang) !== -1) {
        return qLang;
      }
    } catch (e) {
      // Ignore URL parsing issues in restricted environments
    }

    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED_LANGS.indexOf(stored) !== -1) {
        return stored;
      }
    } catch (e) {
      // Ignore localStorage access errors in private/in-app browsers
    }

    return "ko";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage errors
    }

    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    } catch (e) {
      // Ignore history errors (e.g. restricted file:// origins)
    }
  }

  function applyLang(lang) {
    if (SUPPORTED_LANGS.indexOf(lang) === -1) {
      lang = "ko";
    }
    currentLang = lang;
    var dict = I18N[lang];

    document.documentElement.setAttribute("lang", lang);
    document.title = dict.page_title;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta_desc) {
      metaDesc.setAttribute("content", dict.meta_desc);
    }

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (dict[key].indexOf("<") !== -1) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    }

    var altNodes = document.querySelectorAll("[data-i18n-alt]");
    for (var j = 0; j < altNodes.length; j++) {
      var img = altNodes[j];
      var altKey = img.getAttribute("data-i18n-alt");
      if (dict[altKey] !== undefined) {
        img.setAttribute("alt", dict[altKey]);
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
    for (var k = 0; k < ariaNodes.length; k++) {
      var aEl = ariaNodes[k];
      var ariaKey = aEl.getAttribute("data-i18n-aria");
      if (dict[ariaKey] !== undefined) {
        aEl.setAttribute("aria-label", dict[ariaKey]);
      }
    }

    var langBtns = document.querySelectorAll(".lang-btn");
    for (var m = 0; m < langBtns.length; m++) {
      var btn = langBtns[m];
      var isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    }

    var lbCaptionNodes = document.querySelectorAll("[data-lb-title-i18n], [data-lb-desc-i18n], [data-lb-step]");
    for (var n = 0; n < lbCaptionNodes.length; n++) {
      var capEl = lbCaptionNodes[n];
      var stepNum = capEl.getAttribute("data-lb-step") || "";
      var orderTxt = capEl.getAttribute("data-lb-order") || "";
      var tKey = capEl.getAttribute("data-lb-title-i18n");
      var dKey = capEl.getAttribute("data-lb-desc-i18n");
      var tText = tKey && dict[tKey] ? dict[tKey] : "";
      var dText = dKey && dict[dKey] ? dict[dKey] : "";
      var prefix = stepNum;
      if (orderTxt) {
        prefix = prefix ? prefix + " (" + orderTxt + ")" : orderTxt;
      }
      var combined = prefix ? prefix + " · " + tText : tText;
      if (dText) {
        combined = combined ? combined + ": " + dText : dText;
      }
      capEl.setAttribute("data-lb-caption", combined);
    }

    var lbZoomBtn = document.getElementById("lightbox-zoom");
    var lbStage = document.getElementById("lightbox-stage");
    if (lbZoomBtn && lbStage) {
      var zoomedNow = lbStage.classList.contains("is-zoomed");
      lbZoomBtn.textContent = zoomedNow ? dict.lb_zoom_out : dict.lb_zoom_in;
    }

    if (currentLightboxIndex >= 0 && !document.getElementById("lightbox").hidden) {
      updateLightboxView(currentLightboxIndex);
    }
  }

  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 1800);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.left = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text, btn) {
    var dict = I18N[currentLang];
    function onSuccess() {
      btn.textContent = dict.btn_copied;
      btn.classList.add("is-copied");
      showToast(dict.toast_copied);
      window.setTimeout(function () {
        btn.textContent = I18N[currentLang].btn_copy;
        btn.classList.remove("is-copied");
      }, 1600);
    }

    function onFailure() {
      showToast(dict.toast_copy_fail);
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
          if (fallbackCopy(text)) {
            onSuccess();
          } else {
            onFailure();
          }
        });
        return;
      } catch (e) {
        // Fall through to execCommand fallback
      }
    }

    if (fallbackCopy(text)) {
      onSuccess();
    } else {
      onFailure();
    }
  }

  // Lightbox (O-03)
  var lightboxTriggers = [];

  function setLightboxZoom(zoomed) {
    var lbStage = document.getElementById("lightbox-stage");
    var lbZoomBtn = document.getElementById("lightbox-zoom");
    var dict = I18N[currentLang];
    if (!lbStage || !lbZoomBtn) return;
    lbStage.classList.toggle("is-zoomed", zoomed);
    lbZoomBtn.setAttribute("aria-pressed", zoomed ? "true" : "false");
    lbZoomBtn.textContent = zoomed ? dict.lb_zoom_out : dict.lb_zoom_in;
    if (!zoomed) {
      lbStage.scrollTop = 0;
      lbStage.scrollLeft = 0;
    }
  }

  function updateLightboxView(idx) {
    if (idx < 0 || idx >= lightboxTriggers.length) return;
    currentLightboxIndex = idx;
    var trigger = lightboxTriggers[idx];
    var img = trigger.querySelector("img");
    if (!img) return;
    var lbImg = document.getElementById("lightbox-img");
    var lbCap = document.getElementById("lightbox-caption");
    var lbCount = document.getElementById("lightbox-counter");
    var lbCaption = trigger.getAttribute("data-lb-caption") || img.getAttribute("alt") || "";
    setLightboxZoom(false);
    lbImg.setAttribute("src", img.getAttribute("src"));
    lbImg.setAttribute("alt", img.getAttribute("alt") || "");
    lbCap.textContent = lbCaption;
    lbCount.textContent = (idx + 1) + " / " + lightboxTriggers.length;
  }

  function openLightbox(idx, opener) {
    var lb = document.getElementById("lightbox");
    if (!lb) return;
    lastFocusedEl = opener || document.activeElement;
    updateLightboxView(idx);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = document.getElementById("lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var lb = document.getElementById("lightbox");
    if (!lb || lb.hidden) return;
    setLightboxZoom(false);
    lb.hidden = true;
    document.body.style.overflow = "";
    currentLightboxIndex = -1;
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function init() {
    var langBtns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener("click", function () {
        var lang = this.getAttribute("data-lang");
        applyLang(lang);
        saveLang(lang);
      });
    }

    var copyBtns = document.querySelectorAll("[data-copy]");
    for (var j = 0; j < copyBtns.length; j++) {
      copyBtns[j].addEventListener("click", function () {
        var value = this.getAttribute("data-copy");
        copyText(value, this);
      });
    }

    lightboxTriggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
    lightboxTriggers.forEach(function (trigger, idx) {
      trigger.addEventListener("click", function () {
        openLightbox(idx, this);
      });
    });

    var lbClose = document.getElementById("lightbox-close");
    var lbZoom = document.getElementById("lightbox-zoom");
    var lbImg = document.getElementById("lightbox-img");
    var lbStage = document.getElementById("lightbox-stage");
    var lbPrev = document.getElementById("lightbox-prev");
    var lbNext = document.getElementById("lightbox-next");
    var lb = document.getElementById("lightbox");

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbZoom && lbStage) {
      lbZoom.addEventListener("click", function () {
        setLightboxZoom(!lbStage.classList.contains("is-zoomed"));
      });
    }
    if (lbImg && lbStage) {
      lbImg.addEventListener("click", function (ev) {
        ev.stopPropagation();
        setLightboxZoom(!lbStage.classList.contains("is-zoomed"));
      });
    }
    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        var nextIdx = (currentLightboxIndex - 1 + lightboxTriggers.length) % lightboxTriggers.length;
        updateLightboxView(nextIdx);
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", function () {
        var nextIdx = (currentLightboxIndex + 1) % lightboxTriggers.length;
        updateLightboxView(nextIdx);
      });
    }
    if (lb) {
      lb.addEventListener("click", function (ev) {
        if (ev.target === lb || ev.target.classList.contains("lightbox-stage")) {
          closeLightbox();
        }
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (!lb || lb.hidden) return;
      if (ev.key === "Escape") {
        closeLightbox();
      } else if (ev.key === "ArrowLeft") {
        updateLightboxView((currentLightboxIndex - 1 + lightboxTriggers.length) % lightboxTriggers.length);
      } else if (ev.key === "ArrowRight") {
        updateLightboxView((currentLightboxIndex + 1) % lightboxTriggers.length);
      }
    });

    var backToToc = document.getElementById("back-to-toc");
    function updateBackToToc() {
      if (!backToToc) return;
      backToToc.classList.toggle("is-visible", window.scrollY > 260);
    }
    window.addEventListener("scroll", updateBackToToc, { passive: true });
    updateBackToToc();

    applyLang(getSavedLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
