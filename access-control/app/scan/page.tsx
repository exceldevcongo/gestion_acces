'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function ScanPage() {
  const [badgeUid, setBadgeUid] = useState('')
  const [zoneName, setZoneName] = useState('Entrée')
  const [result, setResult] = useState<string | null>(null)

  async function handleScan() {
    setResult(null)
    const res = await fetch('/api/scan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ badgeUid, zoneName }) })
    const data = await res.json()
    if ('granted' in data) setResult(data.granted ? 'Accès autorisé' : 'Accès refusé')
    else setResult(data.error ?? 'Erreur')
  }

  return (
    <main className="container py-8 space-y-4">
      <h1 className="text-xl font-semibold">Scanner un badge</h1>
      <div className="flex gap-2">
        <input className="border rounded px-3 py-2" placeholder="UID du badge" value={badgeUid} onChange={(e) => setBadgeUid(e.target.value)} />
        <input className="border rounded px-3 py-2" placeholder="Nom de la zone" value={zoneName} onChange={(e) => setZoneName(e.target.value)} />
        <Button onClick={handleScan}>Scanner</Button>
      </div>
      {result && <p className="font-medium">{result}</p>}
    </main>
  )
}
