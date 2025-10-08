'use client'
import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export default function DashboardPage() {
  const { data } = useSWR('/api/stats', fetcher)
  return (
    <main className="container py-8 space-y-4">
      <h1 className="text-2xl font-semibold">Tableau de bord</h1>
      <div className="grid grid-cols-2 gap-4">
        <Card label="Utilisateurs" value={data?.users ?? 0} />
        <Card label="Badges" value={data?.badges ?? 0} />
        <Card label="Zones" value={data?.zones ?? 0} />
        <Card label="Logs" value={data?.logs ?? 0} />
      </div>
    </main>
  )
}

function Card({ label, value }: { label: string; value: number }) {
  return (
    <div className="border rounded p-4">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  )
}
