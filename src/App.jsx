import React, { useMemo } from 'react'

// 💍 마요르카 신혼여행 플래너 - 자동 링크 실행 버전 (React + Vite + Tailwind)

const encode = (s) => encodeURIComponent(s)

const gmaps = {
  place: (q) => `https://www.google.com/maps/search/?api=1&query=${encode(q)}`,
  dir: (origin, destination, waypoints = [], travel = 'driving') => {
    const base = `https://www.google.com/maps/dir/?api=1`
    const wp = waypoints.length ? `&waypoints=${encode(waypoints.join('|'))}` : ''
    return `${base}&origin=${encode(origin)}&destination=${encode(destination)}&travelmode=${travel}${wp}`
  },
}

const originDefault = 'Palma de Mallorca'

const itinerary = [
  {
    day: 1,
    title: '팔마 도착 & 올드타운',
    highlights: ['팔마 대성당 (La Seu)', '올드타운 산책 & 카페', '바닷가 레스토랑에서 파에야'],
    tip: '대성당은 오후 석양 타임(17~19시)에 사진이 가장 예뻐요.',
    route: { origin: originDefault, destination: 'Catedral-Basílica de Santa María de Mallorca', travel: 'walking' },
    places: [
      { name: '팔마 대성당', query: 'La Seu Cathedral Palma' },
      { name: '올드타운 카페', query: 'Palma Old Town cafe' },
      { name: '해변 파에야', query: 'seafood paella restaurant Palma waterfront' },
    ],
  },
  {
    day: 2,
    title: '발데모사 & 데이아 드라이브',
    highlights: ['발데모사 마을', '데이아 전망 포인트', '석양 드라이브'],
    tip: '데이아는 노을 전에 도착해 주차 먼저! 좁은 골목이 많아요.',
    route: { origin: originDefault, destination: 'Deià', waypoints: ['Valldemossa'], travel: 'driving' },
    places: [
      { name: '발데모사 마을 중심', query: 'Valldemossa village' },
      { name: '데이아 전망대', query: 'Deia viewpoint' },
      { name: '로컬 레스토랑', query: 'Deia restaurant' },
    ],
  },
  {
    day: 3,
    title: '소예르 레트로 기차 + 포르트 데 소예르',
    highlights: ['팔마-소예르 레트로 기차(편도)', '포르트 데 소예르 항구', '해안 드라이브 복귀'],
    tip: '기차는 편도만, 복귀는 드라이브로 돌아오면 동선이 효율적이에요.',
    route: { origin: 'Palma Estació Intermodal', destination: 'Port de Sóller', waypoints: ['Sóller'], travel: 'transit' },
    places: [
      { name: '소예르 기차역', query: 'Ferrocarril de Sóller Palma' },
      { name: '포르트 데 소예르 해변', query: 'Port de Soller beach' },
      { name: '해산물 맛집', query: 'Port de Soller seafood' },
    ],
  },
  {
    day: 4,
    title: '에스 트렁크(Es Trenc) 비치데이',
    highlights: ['화이트 샌드 비치', '천천히 쉬기', '근처 해산물 맛집'],
    tip: '오전 일찍 주차장 가면 더 한적하고 그늘 자리 확보 가능!',
    route: { origin: originDefault, destination: 'Es Trenc', travel: 'driving' },
    places: [
      { name: 'Es Trenc 주차장', query: 'Es Trenc parking' },
      { name: '비치 바로 앞 바', query: 'Es Trenc beach bar' },
      { name: '근처 식당', query: 'Ses Covetes restaurant' },
    ],
  },
  {
    day: 5,
    title: '팔마 쇼핑 & 마켓',
    highlights: ['올리브오일·소금·세라믹', '현지 마켓', '루프탑에서 작별 한 잔'],
    tip: '공항 수하물 규정에 맞게 액체류(오일) 용량 체크!',
    route: { origin: originDefault, destination: 'Palma de Mallorca Old Town', travel: 'walking' },
    places: [
      { name: '산타 카탈리나 마켓', query: 'Mercat de Santa Catalina' },
      { name: '세라믹 숍', query: 'Palma ceramics shop' },
      { name: '루프탑 바', query: 'Palma rooftop bar' },
    ],
  },
]

function Card({ children }) {
  return <div className="rounded-2xl bg-white shadow-md p-5 border border-gray-100">{children}</div>
}

function SectionTitle({ title }) {
  return <h2 className="text-xl font-semibold mb-3">{title}</h2>
}

export default function App() {
  const allDirections = useMemo(
    () =>
      itinerary
        .filter((d) => !!d.route)
        .map((d) => gmaps.dir(d.route?.origin || originDefault, d.route.destination, d.route?.waypoints || [], d.route?.travel || 'driving')),
    []
  )

  const openAll = () => {
    allDirections.forEach((u, i) => setTimeout(() => window.open(u, '_blank'), i * 200))
  }

  const openSearches = (places) => {
    places.forEach((p, i) => setTimeout(() => window.open(gmaps.place(p.query), '_blank'), i * 150))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-900 text-white py-6 text-center">
        <h1 className="text-2xl font-bold">💍 마요르카 신혼여행 플래너 · 자동 실행</h1>
        <p className="text-sm opacity-90 mt-1">동선 · 꿀팁 · 지도 링크를 한 번에 열어보세요</p>
      </header>

      <main className="max-w-4xl mx-auto p-4 space-y-4">
        <Card>
          <SectionTitle title="빠른 실행" />
          <div className="flex flex-wrap gap-2">
            <button onClick={openAll} className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-500">
              🗺️ 모든 일자 경로 한 번에 열기
            </button>
            <a className="px-4 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500" href={gmaps.place('Mallorca romantic restaurants')} target="_blank" rel="noreferrer">
              🍽️ 로맨틱 레스토랑 검색 열기
            </a>
            <a className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500" href={gmaps.place('Mallorca sunset spots')} target="_blank" rel="noreferrer">
              🌅 석양 명소 검색 열기
            </a>
          </div>
          <p className="text-xs text-gray-500 mt-2">팁: 브라우저 팝업 차단을 해제하면 여러 탭이 더 잘 열려요.</p>
        </Card>

        {itinerary.map((d) => (
          <Card key={d.day}>
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <div className="text-sm text-gray-500">Day {d.day}</div>
                <div className="text-lg font-semibold">{d.title}</div>
              </div>
              {d.route && (
                <button
                  onClick={() =>
                    window.open(
                      gmaps.dir(d.route.origin || originDefault, d.route.destination, d.route.waypoints || [], d.route.travel || 'driving'),
                      '_blank'
                    )
                  }
                  className="px-3 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-500"
                >
                  🚗 당일 경로 열기
                </button>
              )}
            </div>

            <ul className="list-disc pl-5 mt-3 space-y-1">
              {d.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>

            <div className="mt-3 rounded-xl bg-amber-100 text-amber-900 p-3 text-sm">
              <strong>TIP:</strong> {d.tip}
            </div>

            {d.places && (
              <div className="mt-3 flex flex-wrap gap-2">
                <button onClick={() => openSearches(d.places)} className="px-3 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500">
                  🔎 추천 장소 모두 열기
                </button>
                {d.places.map((p, i) => (
                  <a
                    key={i}
                    className="px-3 py-2 rounded-xl bg-gray-800 text-white hover:bg-gray-700"
                    target="_blank"
                    rel="noreferrer"
                    href={gmaps.place(p.query)}
                    title={p.query}
                  >
                    📍 {p.name}
                  </a>
                ))}
              </div>
            )}
          </Card>
        ))}

        <Card>
          <SectionTitle title="커스터마이즈" />
          <p className="text-sm text-gray-700">
            출발지(숙소)를 바꾸고 싶다면 코드 상단의 <code>originDefault</code> 값을 원하는 주소로 변경하세요.
            예: <code>const originDefault = 'Hotel Saratoga, Palma'</code>
          </p>
          <p className="text-xs text-gray-500 mt-1">경로 URL은 구글 지도 공식 파라미터(api=1, origin, destination, waypoints, travelmode)를 사용합니다.</p>
        </Card>

        <footer className="text-center text-xs text-gray-400 py-6">✈️ Have a sweet honeymoon in Mallorca!</footer>
      </main>
    </div>
  )
}
