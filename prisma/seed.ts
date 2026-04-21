import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';
import { Prisma, PrismaClient } from '../PrismaApp/generated/prisma/client';

const adapter = new PrismaPg({
	connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
	adapter,
});

const regionData: Prisma.RegionCreateInput[] = [
	{
		subdomain: 'it',
		city: 'New York City',
		preposutional: 'New York City',
		address: '---',
		email: 'nyc@easyum.ru',
		map: 'https://yandex.ru/map-widget/v1/?um=constructor%3Aa4aacec9814255cc0c829ff31e82d10501b2a7ccf06efa03954399d63c9e049b&width=600&height=400&lang=ru_RU&scroll=true',
		metro: '---',
	},
];

export async function main() {
	for (const region of regionData) {
		await prisma.region.upsert({	
			where: { subdomain: region.subdomain },
			update: region,
			create: region,
		});
	}
}
  
main();
