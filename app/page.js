import Image from 'next/image';
import NewsCard from './components/NewsCard';

const articles = [
  {
    title: 'Ұлытау саммиті: жаңа экономикалық бағдар мен өңірлік әріптестік',
    summary:
      'Астана төрінде өткен тарихи жиында Еуразия кеңістігіндегі стратегиялық бастамалар талқыланды. Цифрландыру мен жасыл экономикаға бетбұрыс – басты тақырыптардың қатарында.',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
    category: 'Саясат',
    time: '5 минут бұрын',
    location: 'Астана',
    href: '#'
  },
  {
    title: 'Қазақ киносында жаңа толқын: авторлық картиналарға әлем назар аударуда',
    summary:
      'Канн фестиваліндегі тұсаукесерден кейін отандық режиссерлердің жұмыстары халықаралық прокатқа жол тартпақ. Кинематографтағы ұлттық нақыш пен заманауи көзқарас үйлесім тапты.',
    image: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1200&q=80',
    category: 'Мәдениет',
    time: '45 минут бұрын',
    location: 'Алматы',
    href: '#'
  },
  {
    title: 'Алыстағы ауылдың STEM зертханасы: оқушылар NASA-мен бірге жоба жасады',
    summary:
      'Түркістан облысындағы мектеп оқушылары ғарыштық навигация тақырыбында халықаралық стартапқа қосылды. Мемлекеттік грант олардың инновациялық жобасын қолдады.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    category: 'Білім',
    time: '1 сағат бұрын',
    location: 'Түркістан облысы',
    href: '#'
  },
  {
    title: 'Балқаш жағасындағы жел паркі өңірді толық жасыл энергиямен қамтыды',
    summary:
      'Энергетика министрлігі 2030 жылға дейін көмір генерациясын екі есеге қысқартуды көздейді. Жаңа жел турбиналары аймақтағы өнеркәсіптің тұрақты дамуын қамтамасыз етуде.',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    category: 'Экология',
    time: '2 сағат бұрын',
    location: 'Балқаш',
    href: '#'
  }
];

const highlights = [
  {
    title: 'Алматы түнгі марафонына 15 мыңнан астам адам қатысады',
    href: '#'
  },
  {
    title: 'IT-стартаптар қоры жас кәсіпкерлерге 2 млрд теңге бөлді',
    href: '#'
  },
  {
    title: 'Қарағандыда көне түркі жазбалары көрмесі ашылды',
    href: '#'
  },
  {
    title: 'Ауыл шаруашылығында смарт-егіншілік пилоттық режимде іске қосылды',
    href: '#'
  }
];

export default function Home() {
  return (
    <main>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16">
        <section className="relative overflow-hidden rounded-[3rem] border border-[color:var(--border)] bg-[color:var(--surface)]/90 px-10 py-16 shadow-[0_30px_70px_rgba(6,9,20,0.65)]">
          <div className="absolute -left-20 top-10 h-60 w-60 rounded-full bg-[color:var(--accent-soft)] blur-3xl" />
          <div className="absolute -right-16 bottom-12 h-48 w-48 rounded-full bg-[rgba(62,113,255,0.3)] blur-3xl" />
          <div className="relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[rgba(255,202,99,0.15)] px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-[color:var(--accent)] shadow-[0_0_30px_rgba(255,202,99,0.2)]">
                ЖАҢАЛЫҚТАР АГЕНТТІГІ
              </span>
              <h1 className="text-5xl font-bold leading-tight text-[color:var(--text-primary)] text-shadow-hero">
                Қазақ рухын сездірген соңғы оқиғалар мен эксклюзив репортаждар
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-[color:var(--text-secondary)]">
                KazInform — ұлттық болмыс пен заманауи трендті тоғыстырған жаңалықтар платформасы. Күн сайынғы аналитика, авторлық сұхбаттар және интерактивті лентамен танысыңыз.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button className="rounded-full bg-[color:var(--accent)] px-6 py-3 text-sm font-semibold text-[#0d111f] shadow-[0_18px_45px_rgba(255,202,99,0.4)] transition hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(255,202,99,0.35)]">
                  Басты жаңалықтар
                </button>
                <button className="rounded-full border border-[color:var(--border)]/60 bg-transparent px-6 py-3 text-sm font-semibold text-[color:var(--text-primary)] transition hover:-translate-y-1 hover:border-[color:var(--accent-soft)]">
                  Тікелей эфир
                </button>
              </div>
            </div>
            <div className="relative h-[380px] w-full overflow-hidden rounded-[2.5rem] border border-[rgba(255,255,255,0.08)] bg-black/30">
              <Image
                src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80"
                alt="KazInform Studio"
                fill
                priority
                className="object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,12,25,0.8)] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-[rgba(255,255,255,0.1)] bg-[rgba(15,19,35,0.75)]/80 p-5 backdrop-blur">
                <p className="text-sm font-semibold text-[color:var(--accent)]">LIVE • QAZAQ</p>
                <p className="mt-2 text-lg font-semibold text-[color:var(--text-primary)]">
                  «Ұлытау саммиті» тақырыбындағы арнайы талдау эфирде
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-[color:var(--text-secondary)]">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[color:var(--accent)]" />
                    Тікелей эфир • 12:45
                  </div>
                  <span>Модератор: Әлия Сәрсен</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {articles.map((article, index) => (
              <NewsCard key={article.title} article={article} accentIndex={index} />
            ))}
          </div>
          <aside className="flex flex-col gap-8 rounded-[2.5rem] border border-[color:var(--border)] bg-[color:var(--surface)]/70 p-8 shadow-[0_20px_60px_rgba(5,8,18,0.55)]">
            <div>
              <h2 className="text-2xl font-semibold text-[color:var(--text-primary)] text-shadow">
                Айдарлар
              </h2>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-[color:var(--accent)]">
                {['Саясат', 'Экономика', 'Мәдениет', 'Білім', 'Технология', 'Әлеумет'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[color:var(--accent-soft)] px-4 py-2 transition hover:-translate-y-1 hover:bg-[color:var(--accent-soft)]/30"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-[color:var(--border)] bg-[rgba(20,24,40,0.75)]/70 p-6 shadow-[0_25px_70px_rgba(9,12,25,0.45)]">
              <h3 className="text-xl font-semibold text-[color:var(--text-primary)] text-shadow mb-4">
                Қысқаша жаңалықтар
              </h3>
              <ul className="space-y-4 text-sm text-[color:var(--text-secondary)]">
                {highlights.map((item) => (
                  <li key={item.title} className="group flex items-start gap-3 border-b border-[rgba(255,255,255,0.05)] pb-4 last:border-none">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[color:var(--accent)]" />
                    <a
                      href={item.href}
                      className="flex-1 transition duration-300 group-hover:text-[color:var(--accent)] group-hover:text-shadow-soft"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-[color:var(--border)] bg-[rgba(36,38,54,0.6)] p-6">
              <h3 className="text-xl font-semibold text-[color:var(--text-primary)] text-shadow">
                Подкасттар
              </h3>
              <div className="mt-5 space-y-5 text-sm text-[color:var(--text-secondary)]">
                <div className="flex items-center justify-between rounded-2xl border border-[rgba(255,255,255,0.05)] bg-[rgba(15,19,35,0.65)] px-4 py-3">
                  <div>
                    <p className="font-semibold text-[color:var(--text-primary)] text-shadow-soft">
                      «Жасампаздық диктант»
                    </p>
                    <p>Жастар саясаты және инновациялық экожүйелер</p>
                  </div>
                  <button className="rounded-full border border-[color:var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[color:var(--accent)]">
                    Тыңдау
                  </button>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-[rgba(255,255,255,0.05)] bg-[rgba(15,19,35,0.65)] px-4 py-3">
                  <div>
                    <p className="font-semibold text-[color:var(--text-primary)] text-shadow-soft">
                      «Киелі қадам»
                    </p>
                    <p>Ұлттық құндылық және заманауи қоғам</p>
                  </div>
                  <button className="rounded-full border border-[color:var(--accent-soft)] px-4 py-2 text-xs font-semibold text-[color:var(--accent)]">
                    Тыңдау
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
