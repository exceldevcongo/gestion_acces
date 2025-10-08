import { PrismaClient, Role } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const zones = ['Entrée', 'Bureaux', 'Salle serveur']
  for (const name of zones) {
    await prisma.zone.upsert({ where: { name }, update: {}, create: { name } })
  }

  const user = await prisma.user.upsert({
    where: { email: 'vip@example.com' },
    update: {},
    create: { email: 'vip@example.com', name: 'VIP User', role: 'VIP' as Role },
  })
  await prisma.badge.upsert({ where: { uid: 'VIP-001' }, update: {}, create: { uid: 'VIP-001', ownerId: user.id } })

  const allZones = await prisma.zone.findMany()
  for (const zone of allZones) {
    await prisma.accessRule.upsert({
      where: { role_zoneId: { role: 'VIP' as Role, zoneId: zone.id } },
      update: { allowed: true },
      create: { role: 'VIP' as Role, zoneId: zone.id, allowed: true },
    })
    await prisma.accessRule.upsert({
      where: { role_zoneId: { role: 'VISITOR' as Role, zoneId: zone.id } },
      update: { allowed: zone.name === 'Entrée' },
      create: { role: 'VISITOR' as Role, zoneId: zone.id, allowed: zone.name === 'Entrée' },
    })
    await prisma.accessRule.upsert({
      where: { role_zoneId: { role: 'STAFF' as Role, zoneId: zone.id } },
      update: { allowed: zone.name !== 'Salle serveur' },
      create: { role: 'STAFF' as Role, zoneId: zone.id, allowed: zone.name !== 'Salle serveur' },
    })
    await prisma.accessRule.upsert({
      where: { role_zoneId: { role: 'SECURITY_AGENT' as Role, zoneId: zone.id } },
      update: { allowed: true },
      create: { role: 'SECURITY_AGENT' as Role, zoneId: zone.id, allowed: true },
    })
  }

  console.log('Seed completed. Badge VIP-001 ready')
}

main().finally(() => prisma.())
