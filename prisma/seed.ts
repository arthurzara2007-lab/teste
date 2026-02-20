import { PrismaClient } from '@prisma/client';
import { routeSeeds } from '../data/routes';

const prisma = new PrismaClient();

async function main() {
  await prisma.plan.upsert({ where: { slug: '1-mes' }, update: {}, create: { slug: '1-mes', name: '1 mês', priceBrl: 97.2, durationDays: 30 } });
  await prisma.plan.upsert({ where: { slug: '3-meses' }, update: {}, create: { slug: '3-meses', name: '3 meses', priceBrl: 147.2, durationDays: 90 } });
  await prisma.plan.upsert({ where: { slug: 'vitalicio' }, update: {}, create: { slug: 'vitalicio', name: 'Vitalício', priceBrl: 247.2, isLifetime: true } });

  for (const route of routeSeeds) {
    const up = await prisma.route.upsert({ where: { slug: route.slug }, update: { title: route.title, category: route.category, description: route.description }, create: { slug: route.slug, title: route.title, category: route.category, description: route.description } });
    await prisma.routeStep.deleteMany({ where: { routeId: up.id } });
    await prisma.routeStep.createMany({ data: route.steps.map((s, i) => ({ routeId: up.id, order: i + 1, title: s.title, description: s.description })) });
  }
}

main().finally(() => prisma.$disconnect());
