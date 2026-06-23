import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@hainanhardware.com'
  const adminPassword = process.env.ADMIN_PASSWORD || 'change-me-immediately'
  const adminName = process.env.ADMIN_NAME || 'HAINAN Admin'

  const hashedPassword = await bcrypt.hash(adminPassword, 12)

  const admin = await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: hashedPassword,
      name: adminName,
    },
  })
  console.log(`Admin user: ${admin.email}`)

  const categoryData = [
    { name: 'Drawer System', slug: 'drawer-system', description: 'Premium drawer solutions for modern kitchens', order: 1 },
    { name: 'Kitchen System', slug: 'kitchen-system', description: 'Complete kitchen organizer solutions', order: 2 },
    { name: 'Lift Up Solutions', slug: 'lift-up-solutions', description: 'Gas lift mechanisms for overhead cabinets', order: 3 },
    { name: 'Furniture Hinges', slug: 'furniture-hinges', description: 'Soft-close and concealed hinges', order: 4 },
    { name: 'Drawer Runners', slug: 'drawer-runners', description: 'Ball bearing and telescopic slides', order: 5 },
    { name: 'Easy Fitting Solutions', slug: 'easy-fitting-solutions', description: 'Quick-fit hardware and locks', order: 6 },
    { name: 'Save Space Solutions', slug: 'save-space-solutions', description: 'Space-saving furniture mechanisms', order: 7 },
    { name: 'Sliding System', slug: 'sliding-system', description: 'Wardrobe and partition sliding doors', order: 8 },
    { name: 'Aluminium Profile System', slug: 'aluminium-profile-system', description: 'Premium aluminium profiles and handles', order: 9 },
    { name: 'Wardrobe Accessories', slug: 'wardrobe-accessories', description: 'Luxury wardrobe fittings and accessories', order: 10 },
  ]

  for (const cat of categoryData) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description, order: cat.order },
      create: cat,
    })
    console.log(`Category: ${cat.name}`)
  }

  await prisma.siteSettings.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      contactEmail: 'info@hainanhardware.com',
      contactPhone: '+91 98765 43210',
      contactAddress: 'HAINAN Hardware, Industrial Area, India',
    },
  })

  console.log('Seed complete!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })