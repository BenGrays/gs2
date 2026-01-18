
import { FoodItem } from './types';

export const MENU_ITEMS: FoodItem[] = [
  // --- RICE MEALS ---
  { id: 'r1', name: 'Party Jollof Rice', description: 'Authentic smoky Ghanaian Jollof cooked with rich tomato gravy.', price: 35.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1628143415174-88463c6c97a5?auto=format&fit=crop&q=80&w=800', popular: true },
  { id: 'r2', name: 'Grilled Chicken & Rice', description: 'Tender spiced grilled chicken leg served with aromatic jasmine rice.', price: 45.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1594221708779-94832f4320d1?auto=format&fit=crop&q=80&w=800' },
  { id: 'r3', name: 'Gb3k3 Waakye', description: 'Special evening-style authentic Waakye served with all the extras.', price: 40.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800', popular: true },
  { id: 'r4', name: 'Coconut Rice & Shrimp', description: 'Aromatic rice cooked in fresh coconut milk with grilled shrimp.', price: 65.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1512058560366-cd24295f7004?auto=format&fit=crop&q=80&w=800' },
  { id: 'r5', name: 'Veggie Jollof Platter', description: 'Our signature Jollof served with fried plantain and salad.', price: 35.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800' },
  { id: 'r6', name: 'Fried Rice & Tilapia', description: 'Vibrant egg-fried rice served with half grilled Tilapia.', price: 75.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800' },
  { id: 'r7', name: 'Seafood Fried Rice', description: 'Egg fried rice tossed with calamari, baby shrimp and white fish.', price: 85.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800' },
  { id: 'r8', name: 'Beef Jollof Supreme', description: 'Spicy Jollof rice served with succulent beef chunks and wele.', price: 55.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1628143415174-88463c6c97a5?auto=format&fit=crop&q=80&w=800' },
  { id: 'r9', name: 'Assorted Meat Fried Rice', description: 'Rich fried rice with beef, sausage, and chicken bits.', price: 60.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800' },
  { id: 'r10', name: 'Waakye Deluxe', description: 'Waakye with double fish, wele, and avocado slices.', price: 65.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800' },
  { id: 'r11', name: 'Curry Rice & Gizzard', description: 'Tumeric rice served with spicy sautéed gizzard.', price: 50.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1594221708779-94832f4320d1?auto=format&fit=crop&q=80&w=800' },
  { id: 'r12', name: 'Spanish Rice & Meatballs', description: 'Tangy tomato rice served with spiced local beef meatballs.', price: 55.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800' },
  { id: 'r13', name: 'Egg Fried Rice & Wings', description: 'Simple fried rice paired with 4 spicy chicken wings.', price: 48.00, category: 'Rice Meals', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800' },

  // --- LOCAL FAVORITES ---
  { id: 'lf1', name: 'Authentic Tuo Zaafi', description: 'Soft millet dough with ayoyo soup and meat stew.', price: 50.00, category: 'Local Favorites', image: 'https://images.unsplash.com/photo-1547592116-c04908a8f89e?auto=format&fit=crop&q=80&w=800', popular: true },
  { id: 'lf2', name: 'Banku & Grilled Tilapia', description: 'Grilled Tilapia with hot Banku and pepper sauce.', price: 85.00, category: 'Local Favorites', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800', popular: true },
  { id: 'lf3', name: 'Goat Tuo Zaafi', description: 'Premium TZ served with tender goat meat and special ayoyo.', price: 75.00, category: 'Local Favorites', image: 'https://images.unsplash.com/photo-1547592116-c04908a8f89e?auto=format&fit=crop&q=80&w=800' },
  { id: 'lf4', name: 'Kokonte & Groundnut Soup', description: 'Brown cassava dough with rich peanut soup and beef.', price: 55.00, category: 'Local Favorites', image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&q=80&w=800' },
  { id: 'lf5', name: 'Fomfom (Specialty)', description: 'Traditional steamed corn dough with salted fish.', price: 45.00, category: 'Local Favorites', image: 'https://images.unsplash.com/photo-1512058560366-cd24295f7004?auto=format&fit=crop&q=80&w=800' },
  { id: 'lf6', name: 'Eba & Egusi Soup', description: 'Cassava grit dough with rich melon seed and spinach stew.', price: 65.00, category: 'Local Favorites', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800' },
  { id: 'lf7', name: 'Banku & Okro Stew', description: 'Rich seafood and meat okro stew with perfectly smooth banku.', price: 60.00, category: 'Local Favorites', image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&q=80&w=800' },
  { id: 'lf8', name: 'Kenkey & Fried Snapper', description: 'Ga Kenkey served with hot pepper sauce and fried snapper.', price: 50.00, category: 'Local Favorites', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800' },
  { id: 'lf9', name: 'Omotuo & Groundnut Soup', description: 'Mashed rice balls served withAssorted meat peanut soup.', price: 60.00, category: 'Local Favorites', image: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&q=80&w=800' },
  { id: 'lf10', name: 'Fufu & Light Soup', description: 'Smooth fufu with spicy goat meat light soup.', price: 70.00, category: 'Local Favorites', image: 'https://images.unsplash.com/photo-1547592116-c04908a8f89e?auto=format&fit=crop&q=80&w=800' },
  { id: 'lf11', name: 'Mpunpuni', description: 'Savory yam porridge cooked with palm oil and dry fish.', price: 40.00, category: 'Local Favorites', image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800' },

  // --- SOUPS ---
  { id: 'sp1', name: 'Light Soup (Goat Meat)', description: 'Traditional aromatic soup with goat meat.', price: 60.00, category: 'Soups', image: 'https://images.unsplash.com/photo-1547592116-c04908a8f89e?auto=format&fit=crop&q=80&w=800', popular: true },
  { id: 'sp2', name: 'Smoked Fish Light Soup', description: 'Spicy tomato soup with local smoked snapper.', price: 55.00, category: 'Soups', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800' },
  { id: 'sp3', name: 'Fisherman Soup', description: 'Rich okra-based soup with mixed sea catch.', price: 90.00, category: 'Soups', image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&q=80&w=800' },
  { id: 'sp4', name: 'Ademe Green Soup', description: 'Nutritious leafy green soup with assorted meat.', price: 50.00, category: 'Soups', image: 'https://images.unsplash.com/photo-1547592116-c04908a8f89e?auto=format&fit=crop&q=80&w=800' },
  { id: 'sp5', name: 'Palmnut Soup (Abenkwan)', description: 'Rich and creamy soup from fresh palm fruit extract.', price: 60.00, category: 'Soups', image: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&q=80&w=800' },
  { id: 'sp6', name: 'Beef & Veggie Soup', description: 'Hearty beef broth with carrots, cabbage and local greens.', price: 45.00, category: 'Soups', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800' },
  { id: 'sp7', name: 'Spicy Chicken Light Soup', description: 'Local chicken simmered in a light, fiery tomato broth.', price: 55.00, category: 'Soups', image: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&q=80&w=800' },
  { id: 'sp8', name: 'Peanut Butter Soup', description: 'Creamy and nutty soup served with assorted meats.', price: 55.00, category: 'Soups', image: 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&q=80&w=800' },

  // --- BEACH YAM ---
  { id: 'y1', name: 'Signature Beach Yam', description: 'Crispy, golden-fried yam sticks.', price: 40.00, category: 'Beach Yam', image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=800', popular: true },
  { id: 'y2', name: 'Beach Yam & Turkey Wings', description: 'Fried yam served with deep fried spicy turkey.', price: 70.00, category: 'Beach Yam', image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=800' },
  { id: 'y3', name: 'Sweet Potato & Gizzard', description: 'Fried sweet potato with grilled gizzard skewers.', price: 60.00, category: 'Beach Yam', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800' },
  { id: 'y4', name: 'Yam Fries & Sausage', description: 'Seasoned yam fries with 2 grilled local sausages.', price: 45.00, category: 'Beach Yam', image: 'https://images.unsplash.com/photo-1594221708779-94832f4320d1?auto=format&fit=crop&q=80&w=800' },
  { id: 'y5', name: 'Loaded Beach Yam', description: 'Fried yam topped with spicy gizzards and shito.', price: 65.00, category: 'Beach Yam', image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=800' },
  { id: 'y6', name: 'Crispy Yam & Pork Belly', description: 'Signature yam served with twice-cooked spicy pork.', price: 75.00, category: 'Beach Yam', image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=800' },
  { id: 'y7', name: 'Sweet Potato Mix', description: 'A mix of regular and sweet potato fries with shito.', price: 40.00, category: 'Beach Yam', image: 'https://images.unsplash.com/photo-1518013391915-e40643a1b2bd?auto=format&fit=crop&q=80&w=800' },

  // --- SIDES & ADD-ONS ---
  { id: 's1', name: 'Spicy Gizzard', description: 'Chicken gizzards in fiery onion sauce.', price: 35.00, category: 'Sides & Add-ons', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800' },
  { id: 's2', name: 'Kelewele (Side)', description: 'Ginger spiced fried ripe plantain.', price: 20.00, category: 'Sides & Add-ons', image: 'https://images.unsplash.com/photo-1547592116-c04908a8f89e?auto=format&fit=crop&q=80&w=800' },
  { id: 's3', name: 'Fried Egg (2)', description: 'Two perfectly fried local eggs.', price: 10.00, category: 'Sides & Add-ons', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=800' },
  { id: 's4', name: 'Extra Grilled Fish', description: 'One extra piece of grilled tilapia.', price: 35.00, category: 'Sides & Add-ons', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800' },
  { id: 's5', name: 'Avocado Slices', description: 'Freshly sliced avocado to garnish any meal.', price: 15.00, category: 'Sides & Add-ons', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=800' },
  { id: 's6', name: 'Macaroni Salad', description: 'Creamy macaroni salad with mixed vegetables.', price: 15.00, category: 'Sides & Add-ons', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800' },
  { id: 's7', name: 'Fried Turkey Wing', description: 'One large, crispy deep-fried turkey wing.', price: 25.00, category: 'Sides & Add-ons', image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=800' },

  // --- DRINKS ---
  { id: 'd1', name: 'Iced Sobolo', description: 'Hibiscus ginger drink, local style.', price: 15.00, category: 'Drinks', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800' },
  { id: 'd2', name: 'Fresh Coconut Water', description: 'Pure water served in the shell.', price: 15.00, category: 'Drinks', image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&q=80&w=800' },
  { id: 'd3', name: 'Lamugin', description: 'Traditional cold ginger and millet drink.', price: 18.00, category: 'Drinks', image: 'https://images.unsplash.com/photo-1544145945-f904253db0ad?auto=format&fit=crop&q=80&w=800' },
  { id: 'd4', name: 'Bissap Royal', description: 'Sobolo infused with mint and strawberry.', price: 20.00, category: 'Drinks', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800' },
  { id: 'd5', name: 'Pineapple & Ginger', description: 'Freshly squeezed pineapple with a ginger kick.', price: 20.00, category: 'Drinks', image: 'https://images.unsplash.com/photo-1621263764496-7503578215ad?auto=format&fit=crop&q=80&w=800' },
  { id: 'd6', name: 'Watermelon Chill', description: '100% natural watermelon juice served ice cold.', price: 20.00, category: 'Drinks', image: 'https://images.unsplash.com/photo-1621263764496-7503578215ad?auto=format&fit=crop&q=80&w=800' },
  { id: 'd7', name: 'Local Malt Guinness', description: 'Refreshing dark malt, local favorite.', price: 15.00, category: 'Drinks', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800' },
];

export const NEWS_POSTS = [
  {
    id: 'n1',
    title: 'The Secret Behind Our Smoky Jollof',
    category: 'Our Stories',
    date: 'Jan 24, 2025',
    image: 'https://images.unsplash.com/photo-1562059390-a761a084768e?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Ever wondered why our Jollof has that perfect smoky flavor? We take you behind the scenes...'
  },
  {
    id: 'n2',
    title: 'New Addition: Gb3k3 Waakye is Here!',
    category: 'On The Menu',
    date: 'Jan 20, 2025',
    image: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&q=80&w=800',
    excerpt: 'We are officially introducing the ultimate evening Waakye experience to our Labadi menu.'
  },
  {
    id: 'n3',
    title: 'Supporting Labadi Youth Football',
    category: 'Community Plate',
    date: 'Jan 15, 2025',
    image: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?auto=format&fit=crop&q=80&w=800',
    excerpt: 'Tuo N Tap is proud to sponsor the local under-17 Labadi Eagles this season.'
  }
];

export const LOCATIONS = [
  {
    id: 'l1',
    name: 'Labadi Flagship',
    address: 'Amon Kotei St, Labadi, Accra',
    phone: '053 755 2633',
    type: 'Main'
  },
  {
    id: 'l2',
    name: 'East Legon',
    address: 'Coming Soon - 2025',
    phone: '-',
    type: 'Express'
  },
  {
    id: 'l3',
    name: 'Spintex Road',
    address: 'Coming Soon - 2025',
    phone: '-',
    type: 'Express'
  }
];

export const CONTACT_INFO = {
  address: 'Amon Kotei St, Labadi, Accra',
  phone: '053 755 2633',
  tagline: 'Food 4 Vibe',
  hours: '9:00 AM - 11:00 PM',
  email: 'hello@tuontap.com',
  socials: {
    tiktok: 'https://www.tiktok.com/@tuo.tap',
    instagram: 'https://www.instagram.com/tuoandtap/',
    whatsapp: 'https://wa.me/233537552633'
  },
  mapLink: 'https://www.google.com/maps/dir//Amon+Kotei+St,+Accra'
};
