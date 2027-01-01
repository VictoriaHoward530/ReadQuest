import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

const art = import.meta.env.BASE_URL + 'readquest/'
const buddies = [
  ['Finn', 'the Fox', 'A curious explorer with a heart of gold.', 'Golden tail sparkles', 'spark', '#ffda79'],
  ['Dash', 'the Dragon', 'A brave little dragon who loves a challenge.', 'Tiny rainbow flames', 'flame', '#ffb8a8'],
  ['Luna', 'the Unicorn', 'A gentle dreamer who finds magic everywhere.', 'Shimmering rainbows', 'rainbow', '#f8c4e8'],
  ['Nova', 'the Owl', 'A thoughtful stargazer with big ideas.', 'Floating stars', 'star', '#ddd0fa'],
  ['Axel', 'the Axolotl', 'A bubbly friend who likes to make a splash.', 'Iridescent bubbles', 'bubbles', '#aeecea'],
  ['Ember', 'the Phoenix', 'A bright spirit who always tries again.', 'Glowing feathers', 'feather', '#ffb87d'],
  ['Willow', 'the Fawn', 'A patient woodland friend who helps others grow.', 'Blooming flowers', 'flower', '#ffcbe1'],
  ['Gryffin', 'the Griffin', 'A loyal friend who dreams of soaring high.', 'Golden wind trails', 'wind', '#ffda79'],
  ['Maple', 'the Red Panda', 'A cozy adventurer who loves a good story.', 'Swirling autumn leaves', 'leaf', '#ffb8a8'],
  ['Chroma', 'the Chameleon', 'A colorful artist who sees things differently.', 'Rainbow color transitions', 'spark', '#bce8d5'],
  ['Lumi', 'the Snow Leopard', 'A quiet explorer who finds wonder in the snow.', 'Sparkling snowflakes', 'spark', '#c0e5ff'],
  ['Nori', 'the Narwhal', 'A playful swimmer who lights up the deep sea.', 'Underwater shimmer', 'bubbles', '#c0e5ff'],
] as const

type Question = { prompt: string; options: string[]; correct: number; hint: string; praise: string }
type World = { name: string; intro: string; color: string; title: string; story: string; questions: Question[]; badge: string }
const worlds: World[] = [
  {
    name: 'Enchanted Forest', intro: 'Follow the fireflies into a woodland full of little wonders.', color: '#bce8d5',
    title: 'Finn and the Glowing Seed', badge: 'Patient Explorer',
    story: 'Finn found a tiny golden seed beneath an old oak tree. He planted it beside his favorite reading spot and watered it every morning. For several days, nothing happened. Finn wanted to give up, but his friend Willow encouraged him to keep trying. One morning, Finn discovered a beautiful glowing flower. He smiled and realized that wonderful things sometimes take patience.',
    questions: [
      { prompt: 'What did Finn find beneath the oak tree?', options: ['A golden seed', 'A shiny rock', 'A little book'], correct: 0, hint: 'Look at the first sentence. What tiny thing did Finn plant?', praise: 'You found it! The little golden seed is where the adventure began.' },
      { prompt: 'Why did Willow encourage Finn?', options: ['To help him keep trying', 'To make him stop reading', 'To help him find a different tree'], correct: 0, hint: 'Think about how Finn felt before the flower grew. What did he want to do?', praise: 'That’s right! Willow helped Finn keep going when waiting got hard.' },
      { prompt: 'What lesson did Finn learn?', options: ['Good things sometimes take patience', 'Flowers grow without water', 'Giving up is always best'], correct: 0, hint: 'Read the last sentence again. What helped Finn while he waited?', praise: 'Exactly! Finn kept caring for the seed even when he couldn’t see it grow.' },
    ],
  },
  {
    name: 'Ocean Odyssey', intro: 'Dive past bright coral to a castle beneath the waves.', color: '#aeecea',
    title: 'Axel and the Bubble Trail', badge: 'Ocean Helper',
    story: 'Axel was swimming near the coral castle when he heard a tiny squeak. A young seahorse had lost the way home. Axel noticed a trail of round bubbles rising from behind a purple rock. “My family makes bubbles like those!” said the seahorse. They followed the bubbles and found the family beside a field of waving sea grass. The seahorse thanked Axel for listening.',
    questions: [
      { prompt: 'Who needed help getting home?', options: ['A crab', 'A young seahorse', 'An octopus'], correct: 1, hint: 'Reread the sentence after Axel hears a squeak.', praise: 'Yes! The young seahorse had lost the way home.' },
      { prompt: 'What clue did Axel notice?', options: ['A blue shell', 'A red ribbon', 'A trail of bubbles'], correct: 2, hint: 'What was rising up behind the purple rock?', praise: 'You spotted the clue. The bubbles showed them where to look.' },
      { prompt: 'How did Axel help?', options: ['He listened and followed a clue', 'He swam away', 'He hid behind a rock'], correct: 0, hint: 'Think about what Axel did after hearing the squeak.', praise: 'Exactly. Listening helped Axel learn what the seahorse needed.' },
    ],
  },
  {
    name: 'Galaxy Explorers', intro: 'Travel among twinkling stars and dreamy ringed planets.', color: '#ddd0fa',
    title: 'Nova Maps the Stars', badge: 'Star Mapper',
    story: 'Nova wanted to show Dash a bright comet. But there were so many stars that Dash could not tell where to look. Nova drew a map with three stars in a row. “Start here,” Nova said. Dash looked along the row and saw the comet’s silver tail. The next night, Dash used the map to show a friend. Now they could all share the view.',
    questions: [
      { prompt: 'What did Nova want to show Dash?', options: ['The Moon', 'A rocket', 'A bright comet'], correct: 2, hint: 'Read the first sentence one more time.', praise: 'That’s it! Nova wanted to share the view of a comet.' },
      { prompt: 'What made the map helpful?', options: ['Three stars in a row', 'A drawing of a fox', 'A big purple cloud'], correct: 0, hint: 'What did Nova draw on the map?', praise: 'Right! The row told Dash where to start looking.' },
      { prompt: 'What did Dash do the next night?', options: ['Lost the map', 'Showed a friend the comet', 'Drew a cloud'], correct: 1, hint: 'Look for the sentence that begins “The next night.”', praise: 'You got it! Dash shared something wonderful with a friend.' },
    ],
  },
  {
    name: 'Candy Kingdom', intro: 'Cross a shimmering river to reach the cupcake castles.', color: '#ffb8a8',
    title: 'Maple’s Sweet Bridge', badge: 'Kindness Builder',
    story: 'Maple carried a basket of berry buns to the picnic. At the candy river, the bridge had a gap. Maple tried to fill it with one sugar stick, but the stick was too short. Chroma brought another stick. Together they tied the sticks with licorice and laid them across the gap. The bridge held! At the picnic, Maple saved the biggest bun for Chroma.',
    questions: [
      { prompt: 'What was in Maple’s basket?', options: ['Berry buns', 'Sugar sticks', 'Three apples'], correct: 0, hint: 'What was Maple bringing to the picnic?', praise: 'Yes! Maple had a basket of berry buns to share.' },
      { prompt: 'Why didn’t one sugar stick work?', options: ['It was too sweet', 'It was too short', 'It was too heavy'], correct: 1, hint: 'Think about the size of the gap in the bridge.', praise: 'Right! One stick couldn’t reach across the gap.' },
      { prompt: 'How did the friends fix the bridge?', options: ['They jumped across', 'They built a boat', 'They tied two sticks together'], correct: 2, hint: 'Look for what they did with the licorice.', praise: 'Exactly. Working together helped them make it across.' },
    ],
  },
]

const icons: Record<string, ReactNode> = {
  book: <><path d="M12 6c-3-2.5-6-2.5-9-1.5v14c3-1 6-1 9 1.5 3-2.5 6-2.5 9-1.5v-14C18 3.5 15 3.5 12 6Z"/><path d="M12 6v14"/></>,
  star: <path d="m12 2 2.9 6.2 6.8.8-5 4.7 1.3 6.8-6-3.3-6 3.3 1.3-6.8-5-4.7 6.8-.8L12 2Z"/>,
  spark: <><path d="M12 2c.8 6 2.4 7.7 8 9-5.6 1.3-7.2 3-8 9-.9-6-2.4-7.7-8-9 5.6-1.3 7.1-3 8-9Z"/><path d="M20 15v6m-3-3h6M4 2v4M2 4h4"/></>,
  home: <><path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-7h6v7"/></>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m16 8-2.3 5.7L8 16l2.3-5.7L16 8Z"/></>,
  trophy: <><path d="M7 3h10v6a5 5 0 0 1-10 0V3ZM7 5H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4m-5 3v6m-5 1h10"/></>,
  chart: <><path d="M4 20V10m5 10V5m6 15V12m5 8V3M2 21h20"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  reset: <><path d="M4 11a8 8 0 1 1 1.8 6M4 4v7h7"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></>,
  flame: <path d="M13 2c2 5-1 6 3 9 1-1 2-2 2-4 6 7 3 14-6 14-8 0-10-7-5-12-1 5 3 5 4 2 1-3-1-5 2-9Z"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
  rainbow: <path d="M2 17a10 10 0 0 1 20 0M5 17a7 7 0 0 1 14 0m-11 0a4 4 0 0 1 8 0"/>,
  bubbles: <><circle cx="8" cy="15" r="5"/><circle cx="17" cy="7" r="4"/><circle cx="19" cy="17" r="2"/></>,
  feather: <path d="M3 21 16 8M7 17V9c5-8 11-7 14-6 0 9-3 13-10 14Z"/>,
  flower: <><path d="M12 8C6 0 2 8 8 11c-8 3-3 10 3 5 3 8 10 3 6-2 8-4 2-10-3-5 3-9-5-9-2-1Z"/><circle cx="12" cy="12" r="2"/></>,
  wind: <path d="M3 9h12a3 3 0 1 0-3-3M2 13h17a2 2 0 1 1-2 2M5 17h6a2 2 0 1 1-2 2"/>,
  leaf: <path d="M4 21 16 9M7 18C-1 7 12 4 21 3c0 11-4 18-14 15Z"/>,
}
function Icon({ name, size = 22, className = '' }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>{icons[name] || icons.spark}</svg>
}
function Art({ file, label, className = '' }: { file: string; label: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div role={label ? 'img' : undefined} aria-label={label || undefined} className={`grid place-items-center bg-gradient-to-br from-[#483064] to-[#241634] text-sun ${className}`}><Icon name="spark" size={38} /></div>
    : <img src={`${art}${file}.webp`} alt={label} onError={() => setFailed(true)} draggable={false} className={className} />
}
const primary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl bg-sun px-6 py-3 text-[17px] font-semibold text-[#291636] shadow-[0_4px_0_#b97738] transition hover:bg-[#ffe5a0] active:translate-y-0.5 disabled:cursor-not-allowed disabled:bg-[#49385b] disabled:text-lavender disabled:shadow-none'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-2xl border border-[#785b99] bg-[#302044] px-5 py-2 text-base font-medium text-cream transition hover:bg-[#47305f]'
const panel = 'rounded-[26px] border border-[#4b3563] bg-panel'
const shell = 'mx-auto w-full max-w-[1376px] px-4 sm:px-8 lg:px-12'
const kicker = 'flex items-center gap-2 text-sm font-extrabold tracking-[.15em] uppercase text-lavender'
const titleStyle = 'font-display text-4xl leading-[1.04] font-semibold tracking-[-.025em] sm:text-[56px]'
const key = 'readquest-v1'
type Entry = { id: number; day: string; seconds: number }
type Saved = { buddy: number | null; records: Entry[] }
type Screen = 'welcome' | 'buddy' | 'home' | 'adventures' | 'world' | 'read' | 'celebrate' | 'rewards' | 'progress'
const empty = (): Saved => ({ buddy: null, records: [] })
function load(): Saved {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null') as Saved | null
    if (value && Array.isArray(value.records) && (value.buddy === null || (Number.isInteger(value.buddy) && value.buddy >= 0 && value.buddy < buddies.length))) return value
  } catch { /* Browsing mode may restrict storage. */ }
  return empty()
}
function dayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
}
function currentStreak(records: Entry[]) {
  const dates = new Set(records.map(x => x.day))
  const day = new Date()
  if (!dates.has(dayKey(day))) day.setDate(day.getDate() - 1)
  let count = 0
  while (dates.has(dayKey(day))) { count++; day.setDate(day.getDate() - 1) }
  return count
}
const minutes = (seconds: number) => seconds > 0 && seconds < 60 ? '<1' : String(Math.floor(seconds / 60))
const requirements: Record<number, number> = { 10: 2, 11: 4 }

function Meter({ value, total, label, color = 'bg-mint' }: { value: number; total: number; label: string; color?: string }) {
  return <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={Math.min(value, total)} className="h-3 overflow-hidden rounded-full bg-[#48345f]"><div className={`h-full rounded-full transition-[width] duration-500 ${color}`} style={{ width: `${Math.min(100, value / total * 100)}%` }} /></div>
}
function Particles({ buddy = 0, celebration = false }: { buddy?: number; celebration?: boolean }) {
  const [,,,, symbol, color] = buddies[buddy]
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    {Array.from({ length: celebration ? 24 : 9 }, (_, i) => <span key={i} className={`absolute animate-magic drop-shadow-[0_0_6px_currentColor] ${[1, 2, 9].includes(buddy) ? '[&>svg]:animate-spectrum' : ''}`} style={{ left: `${7 + (i * 29) % 87}%`, top: `${25 + (i * 19) % 66}%`, color: celebration ? ['#ffda79', '#ffb8a8', '#bce8d5', '#ddd0fa'][i % 4] : color, animationDelay: `${i * .17}s`, '--flight': `${i % 2 ? -20 : 20}px` } as CSSProperties}><Icon name={celebration ? (i % 3 === 0 ? 'spark' : 'star') : symbol} size={12 + (i * 7) % 17} /></span>)}
  </div>
}
function SectionHead({ tag, title, subtitle, icon = 'spark' }: { tag: string; title: string; subtitle?: string; icon?: string }) {
  return <div className="mb-7 sm:mb-9"><div className={kicker}><Icon name={icon} size={17} />{tag}</div><h1 className={`${titleStyle} mt-2`}>{title}</h1>{subtitle && <p className="mt-3 max-w-xl text-base leading-relaxed text-lavender sm:text-lg">{subtitle}</p>}</div>
}
function BuddyCard({ index, selected, locked, compact, onClick }: { index: number; selected?: boolean; locked?: boolean; compact?: boolean; onClick?: () => void }) {
  const [name, kind, description, effect] = buddies[index]
  const card = <>
    <div className="relative overflow-hidden">
      <Art key={index} file={`buddies-${index}`} label={compact ? '' : `${name} ${kind}, illustrated`} className={`w-full object-cover ${compact ? 'aspect-[1.15]' : 'aspect-[1.18]'} ${locked ? 'brightness-[.73] saturate-[.66]' : ''} transition duration-300 group-hover:scale-105`} />
      {selected && <><Particles buddy={index} /><span className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-sun text-night"><Icon name="check" size={19} /></span></>}
      {locked && <span className="absolute top-2 right-2 grid size-8 place-items-center rounded-full bg-night text-cream"><Icon name="lock" size={16} /></span>}
      {index === 0 && !selected && !compact && <span className="absolute bottom-2 left-2 rounded-full bg-[#261437] px-2.5 py-1 text-xs font-extrabold text-sun">READQUEST MASCOT</span>}
    </div>
    <div className={compact ? 'px-2 py-2.5 text-center' : 'p-3.5 sm:p-4'}>
      <span className={`block leading-tight font-medium text-cream ${compact ? 'text-base sm:text-lg' : 'text-lg sm:text-[21px]'}`}>{name} {kind}</span>
      {!compact && <><span className="mt-1.5 block font-sans text-sm leading-snug text-lavender">{description}</span>{(locked || selected) && <span className="mt-2.5 block font-sans text-sm font-extrabold text-sun">{locked ? `Read ${requirements[index]} stories to unlock` : effect}</span>}</>}
    </div>
  </>
  const style = `group block w-full overflow-hidden rounded-[20px] border text-left transition ${selected ? 'border-sun bg-[#39284b] ring-2 ring-sun' : 'border-[#543b6d] bg-panel'} ${onClick ? 'hover:-translate-y-0.5 hover:border-sun' : ''}`
  return onClick ? <button type="button" aria-pressed={compact ? undefined : !!selected} className={style} onClick={onClick}>{card}</button> : <div className={`${style} font-display`}>{card}</div>
}

export default function App() {
  const [saved, setSaved] = useState(load)
  const [screen, setScreen] = useState<Screen>(() => saved.buddy === null ? 'welcome' : 'home')
  const [picked, setPicked] = useState<number | null>(saved.buddy)
  const [buddyReturn, setBuddyReturn] = useState<Screen>('home')
  const [worldId, setWorldId] = useState(0)
  const [attempt, setAttempt] = useState<{ id: number; step: number; answer: number | null } | null>(null)
  const [reward, setReward] = useState(0)
  const [now, setNow] = useState(() => new Date())
  const time = useRef({ id: 0, ms: 0 })
  const content = useRef<HTMLElement>(null)
  const questionHeading = useRef<HTMLHeadingElement>(null)
  const resetDialog = useRef<HTMLDialogElement>(null)
  const touched = useRef(false)
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(saved)) } catch { /* Keep the session playable. */ } }, [saved])
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    if (!touched.current) return
    window.scrollTo(0, 0)
    content.current?.focus({ preventScroll: true })
  }, [screen])
  const step = attempt?.step ?? -1
  useEffect(() => {
    if (screen === 'read' && step >= 0) questionHeading.current?.focus({ preventScroll: true })
  }, [screen, step])
  useEffect(() => {
    if (screen !== 'read' || step !== -1) return
    let start = document.hidden ? null : Date.now()
    const tally = () => {
      if (start !== null) time.current.ms += Date.now() - start
      start = null
    }
    const visibility = () => { if (document.hidden) tally(); else if (start === null) start = Date.now() }
    document.addEventListener('visibilitychange', visibility)
    return () => { tally(); document.removeEventListener('visibilitychange', visibility) }
  }, [screen, step, worldId])

  function go(next: Screen) { touched.current = true; setScreen(next) }
  function pickBuddy(index?: number, back: Screen = 'home') {
    setPicked(index ?? saved.buddy); setBuddyReturn(back); go('buddy')
  }
  function openStory(id: number) {
    if (attempt?.id !== id) {
      time.current = { id, ms: 0 }
      setAttempt({ id, step: -1, answer: null })
    }
    setWorldId(id); go('read')
  }
  function finish() {
    const already = saved.records.some(record => record.id === worldId)
    const gained = already ? 0 : 15
    setReward(gained)
    if (gained) {
      const entry = { id: worldId, day: dayKey(new Date()), seconds: Math.max(1, Math.round(time.current.ms / 1000)) }
      setSaved(old => old.records.some(record => record.id === worldId) ? old : { ...old, records: [...old.records, entry] })
    }
    setAttempt(null); go('celebrate')
  }
  function reset() {
    resetDialog.current?.close()
    setSaved(empty()); setPicked(null); setAttempt(null); setWorldId(0); setReward(0)
    time.current = { id: 0, ms: 0 }
    go('welcome')
  }
  const count = saved.records.length
  const stars = count * 15
  const buddy = saved.buddy ?? 0
  const buddyName = buddies[buddy][0]
  const storyDone = (id: number) => saved.records.some(x => x.id === id)
  const today = dayKey(now)
  const daily = saved.records.filter(x => x.day === today).reduce((sum, x) => sum + x.seconds, 0)
  const weekDays = Array.from({ length: 7 }, (_, i) => { const date = new Date(now); date.setDate(date.getDate() - i); return dayKey(date) })
  const weekly = saved.records.filter(x => weekDays.includes(x.day)).reduce((sum, x) => sum + x.seconds, 0)
  const total = saved.records.reduce((sum, x) => sum + x.seconds, 0)
  const streak = currentStreak(saved.records)
  const nextId = attempt?.id ?? worlds.findIndex((_, i) => !storyDone(i))
  const dailyId = worlds.findIndex((_, i) => !storyDone(i))
  const world = worlds[worldId]
  const question = world.questions[step]
  const answer = attempt?.answer ?? null
  const correct = question && answer === question.correct
  const nav = [
    { name: 'Home', icon: 'home', target: saved.buddy === null ? 'welcome' : 'home', active: ['welcome', 'home', 'buddy'] },
    { name: 'Adventures', icon: 'compass', target: 'adventures', active: ['adventures', 'world', 'read'] },
    { name: 'Rewards', icon: 'trophy', target: 'rewards', active: ['rewards', 'celebrate'] },
    { name: 'My Progress', icon: 'chart', target: 'progress', active: ['progress'] },
  ] as const
  const worldCards = () => <div className="grid grid-cols-1 gap-4 min-[450px]:grid-cols-2 lg:grid-cols-4">
    {worlds.map((item, i) => <button key={item.name} onClick={() => { setWorldId(i); go('world') }} className={`${panel} group relative isolate flex min-h-[216px] flex-col justify-end overflow-hidden p-4 text-left transition hover:-translate-y-1 hover:border-lavender sm:p-5`}>
      <Art file={`worlds-${i}`} label="" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-[#150d22] via-[#150d22]/75 to-transparent" />
      <span className="mb-1 text-sm font-sans font-extrabold uppercase tracking-wide" style={{ color: item.color }}>{storyDone(i) ? 'Story complete' : '1 story quest'}</span>
      <span className="flex items-center justify-between gap-2 text-[23px] leading-tight font-semibold">{item.name}<Icon name={storyDone(i) ? 'check' : 'arrow'} size={20} /></span>
    </button>)}
  </div>
  const badges = () => <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{worlds.map((item, i) => <div key={item.title} className={`${panel} flex min-h-36 flex-col items-center justify-center gap-2 p-3 text-center`}>
    <span className={`grid size-13 place-items-center rounded-[18px] border ${storyDone(i) ? 'border-sun/50 bg-sun/15 text-sun' : 'border-[#674b83] bg-[#322247] text-lavender'}`}><Icon name={storyDone(i) ? 'trophy' : 'lock'} size={25} /></span>
    <span className="font-display text-lg leading-tight">{item.badge}</span><span className="text-sm text-lavender">{storyDone(i) ? 'Earned!' : 'Not earned yet'}</span>
  </div>)}</div>
  const unlocks = () => <div className="grid gap-3 md:grid-cols-2">{[10, 11].map(i => <div key={i} className={`${panel} flex items-center gap-4 p-3 sm:p-4`}>
    <Art file={`buddies-${i}`} label="" className={`size-20 shrink-0 rounded-xl object-cover sm:size-24 ${count < requirements[i] ? 'brightness-[.75]' : ''}`} />
    <div className="min-w-0 flex-1"><h3 className="flex items-center gap-2 text-xl font-medium">{buddies[i][0]} {buddies[i][1]} <Icon name={count >= requirements[i] ? 'check' : 'lock'} size={17} /></h3>
      <p className="mt-1 mb-2 text-sm text-lavender">{count >= requirements[i] ? 'Unlocked! Ready to join your adventures.' : `${count} / ${requirements[i]} stories completed`}</p>
      <Meter value={count} total={requirements[i]} label={`${buddies[i][0]} unlock progress`} />
    </div>
  </div>)}</div>

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_50%_33%,#211331_0%,#150e25_66%)]">
      <header className="border-b border-[#39294e] bg-[#1b112b]">
        <div className={`${shell} flex min-h-[73px] items-center justify-between gap-3`}>
          <button onClick={() => go(saved.buddy === null ? 'welcome' : 'home')} aria-label="ReadQuest home" className="flex min-h-12 items-center gap-2.5 rounded-xl">
            <span className="relative grid size-10 place-items-center rounded-[13px] border border-[#8963bc] bg-[linear-gradient(145deg,#9466cb,#563382)] text-sun shadow-[0_0_18px_#7d4abb55]"><Icon name="book" size={23} /><Icon name="spark" size={13} className="absolute -top-1 -right-1 fill-[#8753bb]" /></span>
            <span className="text-[29px] leading-none font-semibold tracking-[-.04em] text-cream sm:text-[33px]">Read<span className="text-sun">Quest</span></span>
          </button>
          <div className="flex items-center gap-2 sm:gap-4">
            <button onClick={() => go('rewards')} aria-label={`${stars} stars, view rewards`} className="flex min-h-11 items-center gap-2 rounded-full border border-[#59436b] bg-[#2b1b3f] px-3.5 text-base font-medium text-sun"><Icon name="star" size={18} className="fill-sun" /><span>{stars}<span className="hidden sm:inline"> stars</span></span></button>
            <button onClick={() => resetDialog.current?.showModal()} className="flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-sm font-medium text-lavender hover:text-cream" aria-label="Reset demo"><Icon name="reset" size={17} /><span className="hidden min-[430px]:inline">Reset demo</span></button>
          </div>
        </div>
      </header>

      <main ref={content} tabIndex={-1} className={`${shell} pt-5 pb-[116px] outline-none sm:pt-7`}>
        {screen === 'welcome' && <>
          <section className="relative isolate overflow-hidden rounded-[26px] border border-[#654982] bg-[#221130] shadow-[0_16px_52px_#0d071770] sm:rounded-[32px]">
            <Art file="forest" label="Finn the fox discovers a glowing storybook in an enchanted forest" className="absolute inset-x-0 top-0 -z-30 h-[58%] w-full object-cover object-[76%_57%] sm:inset-y-0 sm:left-auto sm:h-full sm:w-[77%] sm:object-[center_61%]" />
            <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#21112f] from-[42%] via-[#21112f]/10 via-[66%] to-transparent sm:bg-[linear-gradient(90deg,#231333_0%,#231333_22%,#231333ec_28%,#23133325_56%,transparent_70%)]" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
              {[[53, 22], [57, 68], [90, 16], [86, 69], [65, 27], [95, 46], [49, 51], [72, 85]].map(([left, top], i) => <span key={i} className={`absolute animate-drift text-[#fff1aa] drop-shadow-[0_0_7px_#ffc551] ${i % 3 ? 'size-[3px] rounded-full bg-current' : ''}`} style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${i * -.47}s` }}>{i % 3 === 0 && <Icon name="spark" size={11} />}</span>)}
            </div>
            <div className="relative z-10 flex min-h-[580px] flex-col justify-end px-5 pt-[265px] pb-7 min-[480px]:px-8 sm:min-h-[502px] sm:max-w-[58%] sm:justify-center sm:py-12 sm:pl-10 lg:pl-[63px] xl:pr-8">
              <div className="mb-4 flex w-fit items-center gap-2 rounded-full border border-[#8f6bb0] bg-[#39234c] px-3.5 py-1.5 text-xs font-extrabold tracking-[.14em] text-[#f1dcff] uppercase sm:mb-5"><Icon name="spark" size={15} className="text-sun" /> The magic starts here</div>
              <h1 className="text-[clamp(2.65rem,8vw,3.75rem)] leading-[.99] font-semibold tracking-[-.032em] sm:text-[clamp(3.05rem,6.05vw,5.5rem)]">Little readers.<br /><span className="text-sun">Big adventures.</span></h1>
              <p className="mt-4 max-w-[355px] text-base leading-[1.55] font-semibold text-lavender sm:mt-5 sm:text-[18px]">Pick a magical buddy, explore enchanted worlds, and discover the wonder in every story.</p>
              <button onClick={() => pickBuddy()} className={`${primary} mt-6 w-fit sm:mt-7 sm:min-h-[55px] sm:px-7`}><Icon name="book" size={22} /> Get Started <Icon name="arrow" size={20} className="ml-1" /></button>
            </div>
            <div className="absolute right-4 bottom-4 hidden items-center gap-2 rounded-full border border-sun/45 bg-[#221232]/95 px-3.5 py-1.5 font-display text-sm text-sun sm:flex"><Icon name="spark" size={14} /> Finn the Fox</div>
          </section>
          <section className="mt-8 sm:mt-10" aria-labelledby="meet-heading">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 sm:mb-5">
              <div><p className={kicker}><Icon name="spark" size={16} className="text-sun" /> Find your sidekick</p><h2 id="meet-heading" className="mt-1.5 text-[30px] leading-tight font-semibold tracking-tight sm:text-[38px]">Meet your reading buddies</h2></div>
              <button onClick={() => pickBuddy()} className="flex min-h-11 items-center gap-2 rounded-xl text-base font-medium text-[#e9d2ff] hover:text-sun">Meet all buddies <Icon name="arrow" size={18} /></button>
            </div>
            <div className="grid grid-cols-2 gap-3 min-[420px]:grid-cols-3 sm:grid-cols-6 sm:gap-4">{buddies.slice(0, 6).map((_, i) => <BuddyCard key={i} index={i} compact onClick={() => pickBuddy(i)} />)}</div>
          </section>
        </>}

        {screen === 'buddy' && <section>
          <SectionHead tag="Choose your reading buddy" title="Every adventure needs a buddy!" subtitle="Choose a magical friend to join your reading journey." />
          <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-4">
            {buddies.map(([name], index) => {
              const locked = index >= 10 && count < requirements[index]
              return <BuddyCard key={name} index={index} selected={picked === index} locked={locked} onClick={locked ? undefined : () => setPicked(index)} />
            })}
          </div>
          <div className={`${panel} sticky bottom-[80px] z-20 mt-6 flex flex-wrap items-center justify-between gap-2 bg-[#251735] px-4 py-2.5 shadow-[0_-5px_28px_#140b25aa] sm:bottom-[84px]`}>
            <p aria-live="polite" className="text-sm font-bold text-lavender sm:text-base">{picked === null ? 'Choose a buddy to continue.' : `${buddies[picked][0]} is ready to read with you!`}</p>
            <button className={primary} disabled={picked === null} onClick={() => { if (picked !== null) { setSaved(old => ({ ...old, buddy: picked })); go(buddyReturn) } }}>Continue <Icon name="arrow" size={19} /></button>
          </div>
        </section>}

        {screen === 'home' && <>
          <section className={`${panel} relative isolate flex min-h-[315px] flex-col justify-end overflow-hidden px-5 pt-[200px] pb-7 sm:justify-center sm:p-10 lg:p-12`}>
            <Art file="forest" label="" className="absolute inset-0 -z-20 h-full w-full object-cover object-[74%_57%] sm:left-auto sm:w-4/5" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#241335] from-[39%] to-transparent sm:bg-[linear-gradient(90deg,#241335_18%,#241335da_40%,transparent_79%)]" />
            <div className={kicker}><Icon name="spark" size={18} className="text-sun" /> Your next chapter</div>
            <h1 className={`${titleStyle} mt-2`}>Hello, brave reader!</h1>
            <div className="mt-3 flex max-w-lg items-center gap-3"><Art key={buddy} file={`buddies-${buddy}`} label="" className="size-11 rounded-full object-cover ring-1 ring-sun" /><p className="text-base font-bold text-lavender sm:text-lg">{buddyName} is ready for another adventure with you.</p></div>
            <button onClick={() => openStory(Math.max(0, nextId))} className={`${primary} mt-6 w-fit`}><Icon name="book" /> {nextId < 0 ? 'Reread Finn’s Story' : 'Continue Reading'} <Icon name="arrow" size={18} /></button>
          </section>
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
            <div className={`${panel} col-span-2 p-4 md:col-span-1`}><h2 className="flex items-center gap-2 text-xl"><Icon name="target" className="text-mint" /> Daily reading goal</h2><p className="mt-1 mb-2 text-sm text-lavender">{minutes(daily)} / 5 minutes today</p><Meter value={daily} total={300} label="Daily reading goal in seconds" /></div>
            <div className={`${panel} p-4`}><h2 className="flex items-center gap-2 text-xl"><Icon name="flame" className="text-peach" /> Reading streak</h2><p className="mt-2 font-display text-2xl font-medium">{streak} {streak === 1 ? 'day' : 'days'}</p></div>
            <div className={`${panel} p-4`}><h2 className="flex items-center gap-2 text-xl"><Icon name="star" className="text-sun" /> Earned stars</h2><p className="mt-2 font-display text-2xl font-medium">{stars} stars</p></div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <div className={`${panel} flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5`}><div><p className={kicker}>Daily reading challenge</p><h2 className="mt-1 text-xl">{dailyId < 0 ? 'All story quests complete!' : worlds[dailyId].title}</h2></div><button className={secondary} onClick={() => openStory(Math.max(0, dailyId))}>{dailyId < 0 ? 'Read again' : 'Read story'} <Icon name="arrow" size={17} /></button></div>
            <div className={`${panel} p-4 sm:p-5`}><p className={kicker}>Next buddy reward</p><h2 className="mt-1 mb-2 text-xl">{count < 2 ? `Unlock Lumi · ${count}/2 stories` : count < 4 ? `Unlock Nori · ${count}/4 stories` : 'All reading buddies unlocked!'}</h2><Meter value={count} total={count < 2 ? 2 : 4} label="Next buddy reward progress" color="bg-sun" /></div>
          </div>
          <h2 className="mt-8 mb-4 text-3xl font-semibold">Explore adventure worlds</h2>{worldCards()}
        </>}

        {screen === 'adventures' && <><SectionHead tag="The story atlas" title="Adventure worlds" subtitle="Where will your next story take you? Choose a world to find its reading quest." icon="compass" />{worldCards()}</>}

        {screen === 'world' && <>
          <button className={`${secondary} mb-4`} onClick={() => go('adventures')}><Icon name="back" size={18} /> All worlds</button>
          <section className={`${panel} relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden p-5 sm:min-h-[370px] sm:p-9`}>
            <Art key={worldId} file={`worlds-${worldId}`} label="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#170d23] via-[#170d23]/80 to-transparent" />
            <p className={kicker} style={{ color: world.color }}><Icon name="compass" size={18} /> Adventure world</p><h1 className={`${titleStyle} mt-2`}>{world.name}</h1><p className="mt-3 text-base font-bold text-cream sm:text-lg">{world.intro}</p>
          </section>
          <div className={`${panel} mt-5 flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6`}><div><p className={kicker}><Icon name="book" size={18} /> {storyDone(worldId) ? 'Story completed' : 'Reading quest'}</p><h2 className="mt-2 text-2xl font-medium">{world.title}</h2><p className="mt-1 text-sm text-lavender">One short story · Three questions</p></div><button className={primary} onClick={() => openStory(worldId)}>{attempt?.id === worldId ? 'Continue Reading' : storyDone(worldId) ? 'Read Again' : 'Start Reading'} <Icon name="arrow" size={18} /></button></div>
        </>}

        {screen === 'read' && <section className="mx-auto max-w-[850px]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><button className={secondary} onClick={() => go('world')}><Icon name="back" size={18} /> {world.name}</button><span className="text-sm font-extrabold text-lavender">{step < 0 ? 'Read the story' : `Question ${step + 1} of 3`}</span></div>
          <Meter value={step < 0 ? 0 : step + (correct ? 2 : 1)} total={4} label="Reading challenge progress" color="bg-sun" />
          <div className={`${panel} mt-5 overflow-hidden`}>
            {step < 0 ? <>
              <Art key={worldId} file={worldId === 0 ? 'seed' : `worlds-${worldId}`} label={worldId === 0 ? 'Finn and Willow discover a glowing flower beneath the oak tree' : world.name} className="aspect-[2.1] w-full object-cover sm:aspect-[2.7]" />
              <div className="p-5 sm:p-9"><div className={kicker}><Icon name="book" size={19} /> Story time</div><h1 className="mt-2 text-3xl font-semibold sm:text-5xl">{world.title}</h1><p className="mt-5 text-lg leading-[1.8] text-cream sm:text-[21px]">{world.story}</p><button className={`${primary} mt-6`} onClick={() => setAttempt({ id: worldId, step: 0, answer: null })}>I’m ready! <Icon name="arrow" size={19} /></button></div>
            </> : question && <div className="p-5 sm:p-8">
              <div className={kicker}><Icon name="spark" size={18} className="text-sun" /> Think about the story</div>
              <h1 tabIndex={-1} ref={questionHeading} className="mt-2 text-3xl leading-tight font-semibold outline-none sm:text-[39px]">{question.prompt}</h1>
              <div className="mt-5 grid gap-2.5">{question.options.map((option, i) => <button key={option} aria-pressed={answer === i} aria-disabled={correct && answer !== i ? true : undefined} onClick={() => { if (!correct) setAttempt({ id: worldId, step, answer: i }) }} className={`flex min-h-[56px] items-center gap-3 rounded-2xl border px-3 py-2.5 text-left text-lg transition sm:px-4 ${answer === i ? (correct ? 'border-mint bg-[#273e39] text-mint' : 'border-peach bg-[#472b40] text-peach') : 'border-[#654d83] bg-[#302043] text-cream hover:border-lavender'}`}><span className="grid size-8 shrink-0 place-items-center rounded-full bg-night text-sm font-semibold">{String.fromCharCode(65 + i)}</span>{option}{answer === i && correct && <Icon name="check" size={20} className="ml-auto" />}</button>)}</div>
              <div role="status" className="mt-4 flex items-start gap-3 rounded-2xl bg-[#302043] p-3 sm:p-4"><Art key={buddy} file={`buddies-${buddy}`} label="" className="size-11 shrink-0 rounded-full object-cover" /><div><p className="font-display text-lg font-medium">{buddyName} says:</p><p className="text-[15px] leading-relaxed text-lavender">{answer === null ? 'Take your time. You can look back at the story if you need a clue!' : correct ? question.praise : `Good try! ${question.hint} You can try again.`}</p></div></div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><details className="min-w-0 flex-1 rounded-xl text-lavender"><summary className="min-h-11 w-fit cursor-pointer py-2.5 text-base font-bold">Look back at the story</summary><p className="py-2 text-base leading-relaxed">{world.story}</p></details>{correct && <button className={primary} onClick={() => step === 2 ? finish() : setAttempt({ id: worldId, step: step + 1, answer: null })}>{step === 2 ? 'Finish Challenge' : 'Next Question'} <Icon name="arrow" size={18} /></button>}</div>
            </div>}
          </div>
        </section>}

        {screen === 'celebrate' && <section className={`${panel} relative isolate mx-auto max-w-[840px] overflow-hidden bg-[radial-gradient(ellipse_at_50%_25%,#60427b,#271638_67%)] px-5 py-9 text-center sm:py-12`}>
          <Particles buddy={buddy} celebration />
          <div className="relative mx-auto w-fit"><Art key={buddy} file={`buddies-${buddy}`} label={`${buddyName}, your reading buddy`} className="size-36 rounded-full border-4 border-sun object-cover shadow-[0_0_36px_#ffda7970] sm:size-44" /><span className="absolute right-0 bottom-0 grid size-12 place-items-center rounded-full bg-sun text-night"><Icon name="trophy" size={26} /></span></div>
          <p className={`${kicker} relative mt-6 justify-center text-sun`}><Icon name="spark" size={18} /> Story quest complete</p><h1 className={`${titleStyle} relative mt-2`}>You kept going!</h1>
          <p className="relative mx-auto mt-4 max-w-[430px] text-lg leading-relaxed text-lavender">{buddyName} is proud of the way you thought about the story and stuck with each question. That’s what great readers do!</p>
          <div className="relative mt-6 flex flex-wrap justify-center gap-3"><span className="flex min-h-12 items-center gap-2 rounded-2xl border border-sun/50 bg-night px-4 font-display text-lg text-sun"><Icon name="star" /> {reward ? `+${reward} stars earned` : 'Story practice complete'}</span><span className="flex min-h-12 items-center gap-2 rounded-2xl border border-mint/50 bg-night px-4 font-display text-lg text-mint"><Icon name="trophy" /> {world.badge}</span></div>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3"><button className={primary} onClick={() => go(saved.buddy === null ? 'adventures' : 'home')}>Continue Adventure <Icon name="arrow" size={19} /></button><button className={secondary} onClick={() => go('progress')}>View My Progress</button></div>
        </section>}

        {screen === 'rewards' && <section>
          <SectionHead tag="Your treasure chest" title="Reading rewards" subtitle="Every finished quest adds a badge and 15 stars to your collection." icon="trophy" />
          <div className={`${panel} mb-7 flex flex-wrap items-center justify-between gap-4 bg-[linear-gradient(110deg,#392454,#251735)] p-5 sm:p-7`}><div><p className={kicker}><Icon name="star" size={18} className="text-sun" /> Star collection</p><p className="mt-1 font-display text-4xl font-semibold text-sun">{stars} stars</p></div><button className={primary} onClick={() => go('adventures')}>Find a Story <Icon name="arrow" size={18} /></button></div>
          <h2 className="mb-3 text-2xl font-semibold">Achievement badges</h2>{badges()}
          <h2 className="mt-7 mb-3 text-2xl font-semibold">Buddy milestones</h2>{unlocks()}
        </section>}

        {screen === 'progress' && <section>
          <SectionHead tag="Your reading journal" title="My Progress" subtitle="Look how far you’ve read! Every little chapter counts." icon="chart" />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[
            ['book', 'Stories completed', `${count}`, 'text-mint'],
            ['clock', 'Reading minutes', minutes(total), 'text-lavender'],
            ['flame', 'Reading streak', `${streak} ${streak === 1 ? 'day' : 'days'}`, 'text-peach'],
            ['star', 'Total stars earned', `${stars}`, 'text-sun'],
          ].map(([icon, label, value, color]) => <div key={label} className={`${panel} p-4 sm:p-5`}><Icon name={icon} className={color} /><p className={`mt-2 font-display text-3xl font-semibold ${color}`}>{value}</p><p className="mt-1 text-sm font-bold text-cream">{label}</p></div>)}</div>
          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            <div className={`${panel} p-5`}><h2 className="flex items-center gap-2 text-2xl font-medium"><Icon name="target" className="text-mint" /> Weekly reading goal</h2><p className="mt-2 mb-3 text-base text-lavender">{minutes(weekly)} / 15 minutes in the last 7 days</p><Meter value={weekly} total={900} label="Weekly reading goal in seconds" /></div>
            <div className={`${panel} flex flex-wrap items-center gap-3 p-4 sm:p-5`}><Art key={buddy} file={`buddies-${buddy}`} label="" className="size-16 rounded-xl object-cover" /><div className="mr-auto"><p className="text-sm font-bold text-lavender">Your reading buddy</p><h2 className="text-xl font-medium">{saved.buddy === null ? 'No buddy chosen yet' : `${buddyName} ${buddies[buddy][1]}`}</h2></div><button onClick={() => pickBuddy(undefined, 'progress')} className={secondary}>{saved.buddy === null ? 'Choose Reading Buddy' : 'Change Reading Buddy'}</button></div>
          </div>
          <h2 className="mt-7 mb-3 text-2xl font-semibold">Achievement badges</h2>{badges()}
          <h2 className="mt-7 mb-3 text-2xl font-semibold">Unlock new buddies</h2>{unlocks()}
          <p className="mt-6 text-sm text-lavender">This demo keeps your progress on this device. No account needed.</p>
        </section>}
      </main>

      <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-0 z-30 border-t border-[#543d6c] bg-[#1d132e]/98 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_35px_#0f081c66] backdrop-blur-md">
        <div className="mx-auto grid max-w-[640px] grid-cols-4 gap-1 px-2 py-2 sm:gap-5">
          {nav.map(({ name, icon, target, active }) => {
            const isActive = (active as readonly Screen[]).includes(screen)
            return <button key={name} onClick={() => go(target)} aria-current={isActive ? 'page' : undefined} className={`relative flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-[15px] px-1 text-sm leading-none font-medium transition ${isActive ? 'bg-[#3a264e] text-sun' : 'text-lavender hover:bg-[#302040] hover:text-cream'}`}><Icon name={icon} size={21} />{name}</button>
          })}
        </div>
      </nav>

      <dialog ref={resetDialog} aria-labelledby="reset-title" className={`${panel} fixed inset-0 m-auto w-[calc(100%-32px)] max-w-md p-6 text-cream backdrop:bg-[#0d0719bb]`}>
        <h2 id="reset-title" className="text-3xl font-semibold">Reset demo?</h2><p className="mt-3 leading-relaxed text-lavender">This clears your chosen buddy, reading progress, stars, and badges on this device so you can start a new adventure.</p>
        <div className="mt-5 flex flex-wrap gap-3"><button autoFocus onClick={() => resetDialog.current?.close()} className={secondary}>Keep My Progress</button><button onClick={reset} className={primary}>Reset Demo</button></div>
      </dialog>
    </div>
  )
}
