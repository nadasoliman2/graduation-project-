'use client'

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
  BarChart, Bar,
} from 'recharts'
import { DollarSign, Users, Clock, Star } from "lucide-react";
/* ── brand colors ── */
export const dynamic = 'force-dynamic'
const C = {
  main:    '#11A4D4',
  light:   '#e6f6fc',
  mid:     '#7dd3f0',
  dark:    '#0b7fa6',
  darker:  '#085e7a',
  green:   '#10b981',
  amber:   '#f59e0b',
  blue:    '#3b82f6',
}

/* ── data ── */
const growthData = [
  { m:'Jan', bookings:320, sessions:400 },
  { m:'Feb', bookings:380, sessions:450 },
  { m:'Mar', bookings:350, sessions:420 },
  { m:'Apr', bookings:420, sessions:500 },
  { m:'May', bookings:460, sessions:540 },
  { m:'Jun', bookings:520, sessions:600 },
  { m:'Jul', bookings:500, sessions:580 },
  { m:'Aug', bookings:560, sessions:640 },
  { m:'Sep', bookings:590, sessions:670 },
  { m:'Oct', bookings:630, sessions:720 },
  { m:'Nov', bookings:680, sessions:760 },
]
const apptData = [
  { name:'Consultation', value:45, color: C.main },
  { name:'Diagnostics',  value:25, color: C.mid  },
  { name:'Follow-up',    value:30, color: '#cce9f5' },
]

const doctors = [
  { initials:'AH', name:'Dr. Ahmed', rating:4.9, label:'EXCEPTIONAL', patients:52, color: C.main },
  { initials:'HZ', name:'Dr. Hamza', rating:4.8, label:'EXCELLENT',   patients:28, color: C.amber },
  { initials:'SR', name:'Dr. Sarah', rating:4.7, label:'RELIABLE',    patients:24, color: C.blue },
]

const depts = [
  { name:'Dermatology',    pct:92 },
  { name:'Internal Medicine', pct:85 },
  { name:'Cardiology',     pct:78 },
]

/* ── sparkline data for stat cards ── */
const revenueSparkline = [
  { v:65 }, { v:72 }, { v:68 }, { v:85 }, { v:90 }, { v:95 }, { v:100 }, { v:92 }, { v:110 }, { v:115 }, { v:128 }
]

const patientsSparkline = [
  { v:65 }, { v:72 }, { v:70 }, { v:85 }, { v:88 }, { v:92 }, { v:95 }, { v:98 }, { v:100 }, { v:105 }, { v:110 }
]

const efficiencySparkline = [
  { v:85 }, { v:82 }, { v:88 }, { v:75 }, { v:72 }, { v:68 }, { v:75 }, { v:80 }, { v:85 }, { v:78 }, { v:82 }
]

const satisfactionSparkline = [
  { v:70 }, { v:75 }, { v:78 }, { v:82 }, { v:85 }, { v:88 }, { v:90 }, { v:92 }, { v:95 }, { v:98 }, { v:100 }
]
const callDurationSparkline = [
  { v: 15 },
  { v: 18 },
  { v: 20 },
  { v: 17 },
  { v: 22 },
  { v: 19 },
  { v: 21 },
]
const bookingTrendData = [
    { month:'Jan', sessions:45, bookings:18 },
  { month:'Feb', sessions:60, bookings:25 },
  { month:'Mar', sessions:55, bookings:22 },
  { month:'Apr', sessions:80, bookings:35 },
  { month:'May', sessions:95, bookings:48 },
  { month: 'Jun', bookings: 20, sessions: 30 },
  { month: 'Jul', bookings: 30, sessions: 50 },
  { month: 'Aug', bookings: 10, sessions: 40 },
  { month: 'Sep', bookings: 15, sessions: 20 },
  { month: 'Oct', bookings: 40, sessions: 10 },
  { month: 'Nov', bookings: 30, sessions: 60 },
]
/* ── stat cards ── */
const stats = [
  {
    label: 'Avg Call Duration per Patient',
    value: '6m 32s',
    change: '+4.2%',
    up: true,
    sub: 'This week',
    icon: Clock,
    iconBg: '#fef3c7',
    chartData: callDurationSparkline,
    chartColor: C.amber,
  },

  {
    label: 'Completed Bookings',
    value: '38',
    change: '+8%',
    up: true,
    sub: 'This week',
    icon: Star,
    iconBg: '#fef9c3',
    chartData: satisfactionSparkline,
    chartColor: C.green,
  },

  {
    label: 'Avg Booking Time',
    value: '2m 10s',
    change: '-5%',
    up: true,
    sub: 'From chat start',
    icon: Clock,
    iconBg: '#e0f2fe',
    chartData: efficiencySparkline,
    chartColor: C.main,
  },

  {
    label: 'Patient Satisfaction',
    value: '4.9 / 5.0',
    change: '+0.8%',
    up: true,
    sub: '★★★★★',
    icon: Star,
    iconBg: '#fef9c3',
    chartData: satisfactionSparkline,
    chartColor: C.green,
  },
]
/* ── custom tooltip ── */
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;

  return (
    <div style={{
      background:'#fff',
      border:'1px solid #cce9f5',
      borderRadius:10,
      padding:'10px 14px',
      fontSize:12,
    }}>
      <p style={{ fontWeight:600 }}>{label}</p>

      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }}>
          {p.dataKey === 'bookings'
            ? `Bookings: ${p.value}`
            : `Sessions: ${p.value}`}
        </p>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div style={{ minHeight:'100vh', background:'#f8fafb' }}>
      {/* ── Topbar ── */}
   
      <div className="page-content animate-fadeIn" style={{ padding:'2.5rem 3rem 3rem', background:'#f8fafb' }}>

        {/* ── Stat Cards ── */}
        <div style={{
          display:'grid', gridTemplateColumns:'repeat(4,1fr)',
          gap:'1.5rem', marginBottom:'2.5rem',
        }}>
          {stats.map(s => {
          const Icon = s.icon;
          return(
            <div key={s.label} className="stat-card" style={{ background:'#fff', border:'1px solid #e1e8ed', borderRadius:'14px', padding:'1.75rem', transition:'all 0.2s', display:'flex', flexDirection:'column' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'1.25rem' }}>
                <div style={{
                  width:50, height:50, borderRadius:14,
                  background: s.iconBg,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:'1.5rem',
                  boxShadow:'0 2px 8px rgba(17,164,212,0.08)',
                }}>
                  {Icon && <Icon />}
                </div>
                <span style={{
                  fontSize:'0.72rem', fontWeight:700, padding:'4px 10px',
                  borderRadius:'20px',
                  background: s.up ? '#d1fae5' : '#fee2e2',
                  color: s.up ? '#059669' : '#dc2626',
                }}>{s.change}</span>
              </div>
              <p style={{ margin:'0 0 6px', fontSize:'0.74rem', color:'#4a8099', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.08em' }}>
                {s.label}
              </p>
              <p style={{ margin:0, fontSize:'2rem', fontWeight:800, color:'#0c2a36', letterSpacing:'-0.8px', lineHeight:'1.1' }}>
                {s.value}
              </p>
              <p style={{ margin:'8px 0 0', fontSize:'0.75rem', color:'#6b7d8f', fontWeight:400 }}>{s.sub}</p>
              
              {/* mini bar chart */}
              <div style={{ marginTop:'1.25rem', flex:1, display:'flex', alignItems:'flex-end' }}>
                <ResponsiveContainer width="100%" height={50}>
                  <BarChart data={s.chartData} margin={{ top:5, right:0, left:0, bottom:0 }}>
                    <Bar 
                      dataKey="v" 
                      fill={s.chartColor}
                      radius={[2, 2, 0, 0]}
                      isAnimationActive={false}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
    )})}
        </div>

        {/* ── Growth Chart ── */}
       <div className="bg-white p-6 rounded-2xl shadow-sm" style={{marginBottom:'2.5rem'}}>
  <div className="flex items-center justify-between mb-4">
    <div>
      <h2 className="text-lg font-semibold text-gray-800">
        Chatbot Booking Performance
      </h2>
      {/* <p className="text-sm text-gray-500">
        Chatbot sessions vs completed bookings
      </p> */}
    </div>

    <div className="flex items-center gap-4 text-sm">
      <div className="flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-[#11A4D4]"></span>
        <span>Bookings</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-[#7DD3FC]"></span>
        <span>Chatbot Sessions</span>
      </div>
    </div>
  </div>

  <ResponsiveContainer width="100%" height={320}>
  <AreaChart data={bookingTrendData}>
  <defs>
    <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#11A4D4" stopOpacity={0.4}/>
      <stop offset="95%" stopColor="#11A4D4" stopOpacity={0}/>
    </linearGradient>

    <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#7DD3FC" stopOpacity={0.3}/>
      <stop offset="95%" stopColor="#7DD3FC" stopOpacity={0}/>
    </linearGradient>
  </defs>

  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
  <XAxis dataKey="month" />
  <YAxis />
  <Tooltip />

  <Area
    type="monotone"
    dataKey="bookings"
    stroke="#11A4D4"
    strokeWidth={3}
    fill="url(#colorBookings)"
    dot={false}
  />

  <Area
    type="monotone"
    dataKey="sessions"
    stroke="#7DD3FC"
    strokeWidth={2}
    fill="url(#colorSessions)"
    dot={false}
  />
</AreaChart>
  </ResponsiveContainer>
</div>
        {/* ── Bottom 3 cols ── */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'1.5rem' }}>

          {/* Department Utilization */}
          <div style={{ background:'#fff', border:'1px solid #e1e8ed', borderRadius:'14px', padding:'2rem' }}>
            <h2 style={{ margin:'0 0 1.5rem', fontSize:'1rem', fontWeight:700, color:'#0c2a36', letterSpacing:'-0.3px' }}>
              Department Utilization
            </h2>
            {depts.map(d => (
              <div key={d.name} style={{ marginBottom:'1.5rem' }}>
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.84rem', marginBottom:'8px' }}>
                  <span style={{ color:'#0c2a36', fontWeight:500 }}>
                    {d.name}
                  </span>
                  <span style={{ color: C.main, fontWeight:700, fontSize:'0.9rem' }}>{d.pct}%</span>
                </div>
                <div style={{ height:'8px', background:'#e1e8ed', borderRadius:'99px', overflow:'hidden' }}>
                  <div style={{ height:'100%', background:`linear-gradient(90deg,${C.mid},${C.main})`, width:`${d.pct}%`, borderRadius:'99px', transition:'width 1s ease' }}/>
                </div>
              </div>
            ))}

            {/* mini bar indicators */}
            <div style={{
              marginTop:'2rem', padding:'1rem 1.25rem',
              background:'#f8fafb', borderRadius:12,
              border:'1px solid #e1e8ed',
            }}>
              <p style={{ margin:'0 0 1rem', fontSize:'0.75rem', color:'#6b7d8f', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em' }}>
                CAPACITY STATUS
              </p>
              {depts.map(d => (
                <div key={d.name} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:'10px' }}>
                  <div style={{
                    width:8, height:8, borderRadius:'50%', flexShrink:0,
                    background: d.pct > 90 ? '#10b981' : d.pct > 80 ? C.main : C.mid,
                  }}/>
                  <span style={{ fontSize:'0.8rem', color:'#4a8099', flex:1 }}>{d.name}</span>
                  <span style={{ fontSize:'0.8rem', fontWeight:600, color:'#0c2a36' }}>
                    {d.pct > 90 ? 'High' : d.pct > 80 ? 'Normal' : 'Moderate'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Doctor Productivity */}
          <div style={{ background:'#fff', border:'1px solid #e1e8ed', borderRadius:'14px', padding:'2rem' }}>
            <h2 style={{ margin:'0 0 1.5rem', fontSize:'1rem', fontWeight:700, color:'#0c2a36', letterSpacing:'-0.3px' }}>
              Doctor Productivity
            </h2>
            {doctors.map(d => (
              <div key={d.name} style={{
                display:'flex', alignItems:'center', gap:14,
                marginBottom:'1rem',
                padding:'12px 14px', borderRadius:12,
                background:'#f8fafb', border:'1px solid #e1e8ed',
                transition:'all 0.15s',
              }}>
                <div style={{ width:44, height:44, borderRadius:'50%', background: d.color, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:'0.85rem', flexShrink:0 }}>
                  {d.initials}
                </div>
                <div style={{ flex:1 }}>
                  <p style={{ margin:0, fontSize:'0.87rem', fontWeight:600, color:'#0c2a36' }}>
                    {d.name}
                  </p>
                  <p style={{ margin:'4px 0 0', fontSize:'0.75rem', color:'#6b7d8f' }}>
                    {d.patients} patients today
                  </p>
                </div>
                <div style={{ textAlign:'right', flexShrink:0 }}>
                  <p style={{ margin:0, fontSize:'0.95rem', fontWeight:800, color:'#0c2a36' }}>
                    ★ {d.rating}
                  </p>
                  <p style={{ margin:'2px 0 0', fontSize:'0.65rem', fontWeight:700, color: d.color, letterSpacing:'0.08em', textTransform:'uppercase' }}>
                    {d.label}
                  </p>
                </div>
              </div>
            ))}
            <button style={{
              width:'100%', marginTop:'1.25rem',
              padding:'12px', borderRadius:10,
              border:`1.5px solid ${C.main}`,
              background:'transparent', color: C.main,
              fontWeight:600, fontSize:'0.85rem', cursor:'pointer',
              transition:'all 0.15s',
            }}
            onMouseOver={e => {
              (e.target as HTMLButtonElement).style.background = C.light;
              (e.target as HTMLButtonElement).style.boxShadow = '0 2px 8px rgba(17,164,212,0.12)';
            }}
            onMouseOut={e => {
              (e.target as HTMLButtonElement).style.background = 'transparent';
              (e.target as HTMLButtonElement).style.boxShadow = 'none';
            }}>
              View All Staff →
            </button>
          </div>

          {/* Appointment Types Donut */}
          <div style={{ background:'#fff', border:'1px solid #e1e8ed', borderRadius:'14px', padding:'2rem' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem' }}>
              <h2 style={{ margin:0, fontSize:'1rem', fontWeight:700, color:'#0c2a36', letterSpacing:'-0.3px' }}>
                Appointment Types
              </h2>
              <span style={{ fontSize:'1.5rem', color:'#6b7d8f', cursor:'pointer', lineHeight:1 }}>⋯</span>
            </div>

            <div className="donut-wrap" style={{ width:'100%', justifyContent:'center' }}>
              <PieChart width={190} height={190}>
                <Pie
                  data={apptData}
                  cx={95} cy={95}
                  innerRadius={58} outerRadius={88}
                  dataKey="value"
                  startAngle={90} endAngle={-270}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {apptData.map((entry, i) => <Cell key={i} fill={entry.color}/>)}
                </Pie>
              </PieChart>
              <div className="donut-center">
                <p style={{ margin:0, fontSize:'1.55rem', fontWeight:800, color:'#0c2a36', letterSpacing:'-0.5px' }}>
                  100
                </p>
                <p style={{ margin:0, fontSize:'0.62rem', color:'#4a8099', fontWeight:600, letterSpacing:'0.05em' }}>
                  TOTAL BOOKINGS
                </p>
              </div>
            </div>

            <div style={{ marginTop:'1.25rem' }}>
              {apptData.map(a => (
                <div key={a.name} style={{
                  display:'flex', justifyContent:'space-between',
                  alignItems:'center', fontSize:'0.83rem',
                  padding:'10px 12px', borderRadius:10,
                  marginBottom:'8px', background:'#f8fafb',
                }}>
                  <span style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <span style={{ width:10, height:10, borderRadius:'50%', background: a.color, display:'inline-block', flexShrink:0 }}/>
                    <span style={{ color:'#0c2a36', fontWeight:500 }}>{a.name}</span>
                  </span>
                  <span style={{ fontWeight:700, color: C.main, fontSize:'0.9rem' }}>{a.value}%</span>
                </div>
              ))}
            </div>

            {/* quick stats */}
            <div style={{
              marginTop:'1.5rem', padding:'1rem 1.25rem',
              background: C.light, borderRadius:12,
              display:'flex', justifyContent:'space-between', alignItems:'center',
            }}>
              <div style={{ textAlign:'center' }}>
                <p style={{ margin:0, fontSize:'1.1rem', fontWeight:800, color: C.main }}>562</p>
                <p style={{ margin:'4px 0 0', fontSize:'0.7rem', color:'#6b7d8f', fontWeight:500 }}>Consults</p>
              </div>
              <div style={{ width:1, height:30, background:'#cce9f5' }}/>
              <div style={{ textAlign:'center' }}>
                <p style={{ margin:0, fontSize:'1.1rem', fontWeight:800, color: C.main }}>312</p>
                <p style={{ margin:'4px 0 0', fontSize:'0.7rem', color:'#6b7d8f', fontWeight:500 }}>Diagnostics</p>
              </div>
              <div style={{ width:1, height:30, background:'#cce9f5' }}/>
              <div style={{ textAlign:'center' }}>
                <p style={{ margin:0, fontSize:'1.1rem', fontWeight:800, color: C.main }}>374</p>
                <p style={{ margin:'4px 0 0', fontSize:'0.7rem', color:'#6b7d8f', fontWeight:500 }}>Follow-up</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
