const bcrypt = require('bcrypt');
const { sequelize, User, Category, MenuItem, ThemeSetting } = require('../models');

const menuData = [
  { name: 'Chicken Biriyani', description: 'Classic spiced chicken biriyani', price: 220, image_url: 'https://images.unsplash.com/photo-1701579231301', category: 'Biriyani' },
  { name: 'Mutton Biriyani', description: 'Rich mutton dum biriyani', price: 280, image_url: 'https://images.unsplash.com/photo-1626804475297', category: 'Biriyani' },
  { name: 'Beef Biriyani', description: 'Authentic beef biriyani', price: 260, image_url: 'https://images.unsplash.com/photo-1596797038530', category: 'Biriyani' },
  { name: 'Plain Biriyani', description: 'Aromatic plain biriyani rice', price: 160, image_url: 'https://images.unsplash.com/photo-1512058564366', category: 'Biriyani' },
  { name: 'Chicken Thokku Biriyani', description: 'Spicy chicken thokku biriyani', price: 240, image_url: 'https://images.unsplash.com/photo-1563379091339', category: 'Biriyani' },
  { name: 'Mutton Biriyani Combo', description: 'Biriyani + Chicken 65 + Drink', price: 360, image_url: 'https://images.unsplash.com/photo-1536304929831', category: 'Combos' },
  { name: 'Chicken Biriyani Combo', description: 'Biriyani + Chicken 65 + Drink', price: 320, image_url: 'https://images.unsplash.com/photo-1565557623262', category: 'Combos' },
  { name: 'Chicken 65', description: 'Crispy chicken 65', price: 140, image_url: 'https://images.unsplash.com/photo-1603894584373', category: 'Sides' },
  { name: 'Extra Sweet', description: 'Traditional sweet', price: 80, image_url: 'https://images.unsplash.com/photo-1617093727343', category: 'Sides' },
];

async function seed() {
  await sequelize.sync();
  const [admin] = await User.findOrCreate({
    where: { email: 'admin@thalapathybiriyani.com' },
    defaults: { name: 'Super Admin', password: await bcrypt.hash('Admin@123', 10), role: 'SUPER_ADMIN' },
  });

  const catNames = ['Biriyani', 'Combos', 'Sides', 'Desserts'];
  for (const name of catNames) await Category.findOrCreate({ where: { name } });

  const categories = await Category.findAll();
  const cmap = Object.fromEntries(categories.map((c) => [c.name, c.id]));

  for (const item of menuData) {
    await MenuItem.findOrCreate({
      where: { name: item.name },
      defaults: { ...item, category_id: cmap[item.category], stock_quantity: 50, is_available: true },
    });
  }

  await ThemeSetting.findOrCreate({ where: { id: 1 }, defaults: { season: 'summer', festival: null } });

  console.log(`Seed complete. Admin: ${admin.email}`);
}

if (require.main === module) seed().then(() => process.exit(0));
module.exports = seed;
