'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Search, BookOpen, Users, Award, ArrowRight, Send } from 'lucide-react'

type Material = {
  id: number
  title: string
  subject: string | null
  class: string | null
  region: string | null
  link: string | null
  created_at: string
}

export default function Home() {
  const [materials, setMaterials] = useState<Material[]>([])
  const [subject, setSubject] = useState('')
  const [klass, setKlass] = useState('')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  async function fetchMaterials() {
    setLoading(true)
    let query = supabase
      .from('materials')
      .select('*')
      .order('created_at', { ascending: false })
    if (subject) query = query.eq('subject', subject)
    if (klass) query = query.eq('class', klass)
    if (search) query = query.ilike('title', `%${search}%`)
    const { data, error } = await query
    if (error) console.error(error)
    setMaterials((data as Material[]) || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchMaterials()
  }, [subject, klass, search])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Шапка */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md">
              P
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">
              Prada<span className="text-blue-600">EXAM</span>
            </span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-semibold text-slate-600">
            <a href="#" className="hover:text-blue-600 transition-colors">ВсОШ</a>
            <a href="#" className="hover:text-blue-600 transition-colors">ОГЭ</a>
            <a href="#" className="hover:text-blue-600 transition-colors">ЕГЭ</a>
            <a href="#" className="hover:text-blue-600 transition-colors">ВПР</a>
          </nav>
          <a href="#" className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm hover:shadow-md">
            Войти
          </a>
        </div>
      </header>

      {/* Главный контент */}
      <main className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        
        {/* Хиро-блок */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border border-blue-100">
            <Award size={16} /> Более 1400 качественных материалов
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-slate-900 tracking-tight leading-tight">
            Задания и ответы по <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              школьным предметам
            </span>
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
            Находите материалы по предмету, классу и региону: ВсОШ, ОГЭ, ЕГЭ, СтатГрад, ВПР. Всё бесплатно и без регистрации.
          </p>
          
          {/* Поиск и Фильтры */}
          <div className="bg-white p-3 rounded-3xl shadow-xl border border-slate-100 max-w-3xl mx-auto flex flex-col md:flex-row gap-3">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder="Поиск по названию..."
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border-transparent focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 rounded-2xl text-slate-700 font-medium outline-none transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-3">
              <select
                className="bg-slate-50 text-slate-700 font-medium rounded-2xl p-3.5 outline-none cursor-pointer hover:bg-slate-100 transition-colors border border-transparent focus:border-blue-300"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="">Предмет</option>
                <option>Математика</option>
                <option>Русский язык</option>
                <option>География</option>
                <option>Химия</option>
                <option>Физика</option>
                <option>История</option>
                <option>Биология</option>
              </select>
              <select
                className="bg-slate-50 text-slate-700 font-medium rounded-2xl p-3.5 outline-none cursor-pointer hover:bg-slate-100 transition-colors border border-transparent focus:border-blue-300"
                value={klass}
                onChange={(e) => setKlass(e.target.value)}
              >
                <option value="">Класс</option>
                {[3,4,5,6,7,8,9,10,11].map(k => (
                  <option key={k} value={String(k)}>{k}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Статистика */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
              <BookOpen size={28} />
            </div>
            <div>
              <div className="text-3xl font-extrabold text-slate-900">{materials.length}</div>
              <div className="text-sm text-slate-500 font-medium">Материалов</div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
              <Users size={28} />
            </div>
            <div>
              <div className="text-3xl font-extrabold text-slate-900">28</div>
              <div className="text-sm text-slate-500 font-medium">Предметов</div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
              <Award size={28} />
            </div>
            <div>
              <div className="text-3xl font-extrabold text-slate-900">3-11</div>
              <div className="text-sm text-slate-500 font-medium">Классы</div>
            </div>
          </div>
        </div>

        {/* Сетка карточек */}
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Все материалы</h2>
          <span className="text-sm font-medium text-slate-500">Найдено: {materials.length}</span>
        </div>
        
        {loading ? (
          <div className="text-center py-20 text-slate-500 animate-pulse font-medium">Загрузка материалов...</div>
        ) : materials.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
            <p className="text-slate-500 text-lg font-medium">Ничего не найдено.</p>
            <p className="text-slate-400 text-sm mt-1">Попробуйте изменить фильтры или добавить материалы в Supabase.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {materials.map(m => (
              <a
                key={m.id}
                href={m.link || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1.5 hover:border-blue-200 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider">
                      {m.subject || 'Предмет'}
                    </span>
                    {m.region && (
                      <span className="text-xs font-semibold text-slate-400">
                        {m.region}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors leading-snug mb-3">
                    {m.title}
                  </h3>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
                  <span className="text-sm font-semibold text-slate-500 bg-slate-50 px-3 py-1 rounded-lg">
                    {m.class} класс
                  </span>
                  <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Блок Telegram */}
        <div className="mt-20 bg-slate-900 rounded-[2rem] p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          {/* Декоративные круги */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          
          <div className="relative z-10 text-center md:text-left">
            <h3 className="text-3xl font-bold text-white mb-3">Ответы раньше всех</h3>
            <p className="text-slate-300 text-lg">Новые варианты и разборы — сразу в Telegram, без поиска по сайту.</p>
          </div>
         <a href="https://t.me/PradaEXAM" target="_blank" rel="noopener noreferrer" className="relative z-10 bg-blue-500 hover:bg-blue-400 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-lg hover:shadow-blue-500/25 flex items-center gap-2 whitespace-nowrap"><Send size={20} /> Перейти в Telegram
</a>
        </div>
      </main>
    </div>
  )
}