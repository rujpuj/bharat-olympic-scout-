"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import {
  Activity,
  ArrowRight,
  Bell,
  Brain,
  CalendarCheck,
  MapPin,
  Medal,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";

const PipelineChart = dynamic(() => import("@/components/scout-charts").then((mod) => mod.PipelineChart), {
  ssr: false,
  loading: () => <div className="h-full rounded-md bg-slate-100" />
});

const SportMixChart = dynamic(() => import("@/components/scout-charts").then((mod) => mod.SportMixChart), {
  ssr: false,
  loading: () => <div className="h-full rounded-md bg-slate-100" />
});

const athletes = [
  {
    name: "Aarav Kumar",
    event: "400m",
    location: "Bhiwani, Haryana",
    score: 94,
    tag: "Elite Watchlist",
    note: "State meet timing improved 8.2% in 6 months"
  },
  {
    name: "Meera Devi",
    event: "Archery",
    location: "Dumka, Jharkhand",
    score: 88,
    tag: "High Potential",
    note: "Exceptional grouping under low-equipment conditions"
  },
  {
    name: "Tenzin Norbu",
    event: "Boxing",
    location: "Leh, Ladakh",
    score: 82,
    tag: "Development Track",
    note: "High endurance profile and coach recommendation"
  }
];

const regions = [
  { name: "Haryana", x: "30%", y: "34%", athletes: 236, intensity: "bg-orange-500" },
  { name: "Jharkhand", x: "58%", y: "54%", athletes: 184, intensity: "bg-emerald-500" },
  { name: "Kerala", x: "42%", y: "82%", athletes: 126, intensity: "bg-sky-500" },
  { name: "Assam", x: "76%", y: "45%", athletes: 98, intensity: "bg-amber-400" }
];

const opportunities = [
  "SAI regional trial: Athletics U17",
  "Khelo India scholarship review",
  "District coach mentorship block",
  "Equipment grant priority queue"
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffaf2]">
      <section className="field-track relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-[#06038d]/28" />
        <div className="relative mx-auto grid min-h-[86vh] max-w-7xl grid-cols-1 gap-8 px-5 pb-10 pt-6 lg:grid-cols-[1fr_420px] lg:px-8">
          <header className="col-span-full flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative grid h-11 w-11 place-items-center rounded-md bg-white text-[#06038d] shadow-panel">
                <span className="chakra-ring absolute inset-1 rounded-full opacity-20" />
                <Medal className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-white">Bharat Olympic Scout AI</p>
                <p className="text-xs text-white/75">National talent intelligence network</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="border-white/35 bg-white/10 text-white hover:bg-white/20" aria-label="Notifications">
                <Bell className="h-4 w-4" />
              </Button>
              <Button className="bg-white text-[#06038d] hover:bg-white/90">
                <Search className="h-4 w-4" />
                Scout
              </Button>
            </div>
          </header>

          <div className="flex max-w-3xl flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex w-fit items-center gap-2 rounded-md bg-white/18 px-3 py-2 text-sm font-medium text-white ring-1 ring-white/35">
                <Sparkles className="h-4 w-4 text-[#ff9933]" />
                AI-ranked scouting from school to state level
              </div>
              <h1 className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl">
                Discover India&apos;s Next Olympic Champions
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/86">
                Identify high-potential athletes, match them with trials and scholarships, and keep their growth visible to coaches, federations, and families.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button className="bg-[#ff9933] text-white hover:bg-[#e47712]">
                  <Target className="h-4 w-4" />
                  Run Scout Scan
                </Button>
                <Button variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
                  View Watchlist
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
            className="self-end rounded-lg bg-white p-4 text-[#06038d] shadow-panel ring-1 ring-[#ff9933]/20"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold">Live Talent Radar</h2>
                <p className="text-sm text-slate-500">1,900 athletes processed this month</p>
              </div>
              <Activity className="h-5 w-5 text-[#138808]" />
            </div>
            <div className="relative h-72 overflow-hidden rounded-md bg-slate-100">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(6,3,141,0.18),transparent_24%),linear-gradient(180deg,#fff1df_0%,#ffffff_44%,#e8f7ec_100%)]" />
              <div className="absolute left-[28%] top-[20%] h-44 w-32 rounded-[55%_45%_60%_40%] border-2 border-emerald-700/35" />
              <div className="absolute left-[43%] top-[32%] h-36 w-36 rounded-[45%_55%_42%_58%] border-2 border-orange-600/35" />
              <div className="absolute left-[62%] top-[22%] h-24 w-28 rounded-[50%_35%_60%_45%] border-2 border-[#06038d]/35" />
              <div className="chakra-ring absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20" />
              {regions.map((region) => (
                <div key={region.name} className="absolute" style={{ left: region.x, top: region.y }}>
                  <span className={`block h-4 w-4 rounded-full ${region.intensity} ring-4 ring-white/80`} />
                  <span className="mt-2 block whitespace-nowrap rounded-md bg-white px-2 py-1 text-xs font-semibold text-[#06038d] shadow">
                    {region.name} - {region.athletes}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto -mt-8 grid max-w-7xl grid-cols-2 gap-3 px-5 lg:grid-cols-4 lg:px-8">
        {[
          ["Athletes Indexed", "48,230", Users],
          ["AI Shortlisted", "3,814", Brain],
          ["Trial Matches", "1,126", CalendarCheck],
          ["Coach Referrals", "742", Trophy]
        ].map(([label, value, Icon]) => (
          <div key={label as string} className="rounded-lg border border-[#ff9933]/20 bg-white p-5 shadow-panel">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-[#138808]/10 text-[#138808]">
              <Icon className="h-5 w-5" />
            </div>
            <p className="text-2xl font-bold text-[#06038d]">{value as string}</p>
            <p className="text-sm text-slate-500">{label as string}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div className="rounded-lg border border-[#ff9933]/20 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#06038d]">AI Watchlist</h2>
              <p className="text-sm text-slate-500">Ranked by performance, growth rate, consistency, and access gap</p>
            </div>
            <Button variant="outline" className="border-[#06038d]/20 text-[#06038d] hover:bg-[#06038d]/5">
              <TrendingUp className="h-4 w-4" />
              Export
            </Button>
          </div>
          <div className="space-y-3">
            {athletes.map((athlete) => (
              <div key={athlete.name} className="grid gap-4 rounded-md border border-[#138808]/15 bg-gradient-to-r from-white via-white to-[#fff4e8] p-4 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-[#06038d]">{athlete.name}</h3>
                    <span className="rounded-md bg-[#ff9933]/12 px-2 py-1 text-xs font-semibold text-[#b35400]">{athlete.tag}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    {athlete.event} - <MapPin className="inline h-3.5 w-3.5" /> {athlete.location}
                  </p>
                  <p className="mt-2 text-sm text-slate-700">{athlete.note}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-[#138808]" style={{ width: `${athlete.score}%` }} />
                  </div>
                  <span className="w-10 text-right text-lg font-bold text-[#138808]">{athlete.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#ff9933]/20 bg-white p-5">
          <h2 className="text-xl font-bold text-[#06038d]">Opportunity Match</h2>
          <p className="text-sm text-slate-500">Next best actions for shortlisted athletes</p>
          <div className="mt-5 space-y-3">
            {opportunities.map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-md bg-[#fff7ed] p-3">
                <span className="grid h-8 w-8 place-items-center rounded-md bg-[#138808]/10 text-sm font-bold text-[#138808]">{index + 1}</span>
                <p className="text-sm font-medium text-slate-800">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-md bg-[#06038d]/5 p-4">
            <p className="text-sm font-semibold text-[#06038d]">Motivation Agent</p>
            <p className="mt-1 text-sm leading-6 text-slate-700">
              Sends weekly progress nudges, parent-friendly updates, and coach-reviewed goals to reduce early dropout.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 pb-10 lg:grid-cols-2 lg:px-8">
        <div className="rounded-lg border border-[#ff9933]/20 bg-white p-5">
          <h2 className="text-xl font-bold text-[#06038d]">Scouting Pipeline</h2>
          <div className="mt-5 h-72">
            <PipelineChart />
          </div>
        </div>

        <div className="rounded-lg border border-[#ff9933]/20 bg-white p-5">
          <h2 className="text-xl font-bold text-[#06038d]">Sport Discovery Mix</h2>
          <div className="mt-5 h-72">
            <SportMixChart />
          </div>
        </div>
      </section>
    </main>
  );
}
