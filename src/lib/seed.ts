// Demo content shown when Supabase isn't connected (and usable as seed data).
// All stories are ORIGINAL retellings written for ALO of widely known traditional tales.
// Proverbs are traditional sayings with ALO's own English renderings.
import type { Badge, Category, Post, Profile, Proverb, Story } from './types';

export const CATEGORIES: Category[] = [
  { slug: 'folktales', name: 'Folktales', description: 'Stories passed down by the fireside', emoji: '🔥' },
  { slug: 'animals', name: 'Animal Tales', description: 'Tortoise, Anansi, Hare and friends', emoji: '🐢' },
  { slug: 'legends', name: 'Legends', description: 'Heroes, queens, warriors and founders', emoji: '👑' },
  { slug: 'fables', name: 'Fables', description: 'Short tales with a lesson', emoji: '🦉' },
  { slug: 'history', name: 'History & Wars', description: 'Kingdoms, empires, battles and resistance', emoji: '⚔️' },
  { slug: 'politics', name: 'Politics', description: 'Leaders, independence and governance', emoji: '🏛️' },
  { slug: 'myths', name: 'Myths & Deities', description: 'Gods, spirits and creation stories', emoji: '✨' },
  { slug: 'culture', name: 'Culture', description: 'Festivals, food, dress, music and customs', emoji: '🥁' },
];

export const DEMO_USER: Profile = {
  id: 'demo-user',
  username: 'alo_storyteller',
  display_name: 'ALO Storyteller',
  bio: 'Keeping the fireside alive, one tale at a time.',
  avatar_url: null,
  country: 'Nigeria',
  points: 120,
};

const author = { username: DEMO_USER.username, display_name: DEMO_USER.display_name };
const base = { author_id: DEMO_USER.id, status: 'published' as const, cover_url: null, language: 'English', author };

export const STORIES: Story[] = [
  {
    ...base,
    id: 's1',
    title: 'How Tortoise Got His Cracked Shell',
    summary: 'Tortoise talks his way into a feast in the sky — and pays for his greed.',
    category: 'animals',
    culture: 'Igbo / Yoruba',
    country: 'Nigeria',
    moral: 'Greed and trickery may win a meal, but they cost you your friends.',
    source: 'Original retelling of a traditional tale',
    read_count: 1240,
    like_count: 310,
    created_at: '2026-12-01T10:00:00Z',
    body: `Long ago, when animals still spoke the language of people, the birds were invited to a great feast in the sky. Tortoise heard of it and could not sleep. He had no wings, but he had a sweet tongue.

He went from bird to bird. "Friends," he said, "lend me one feather each, and I will speak for all of us at the feast. Who else knows the customs of the sky people as I do?" The birds, charmed, each gave him a feather, and soon Tortoise had wings of many colours.

On the way up, Tortoise said, "It is the custom for guests to take new names for a feast. Mine shall be 'All of You.'" The birds thought nothing of it.

When the hosts set down the food, they said, "This is for all of you." Tortoise stepped forward. "That is my name," he said, and he ate the best of everything while the birds received only scraps.

Angry, each bird took back its feather. Tortoise was left with no wings, high in the sky. He begged Parrot to tell his wife to lay out everything soft from the house so he could land safely. Parrot flew down and told her instead to bring out every hard thing — hoes, pots and stones.

Tortoise jumped. He fell and fell, and landed with a crash that broke his shell into pieces. A healer patched it together, and that is why, to this day, the tortoise's shell looks cracked and pieced.`,
  },
  {
    ...base,
    id: 's2',
    title: 'Anansi and the Pot of Wisdom',
    summary: 'Anansi tries to keep all the wisdom of the world for himself.',
    category: 'fables',
    culture: 'Akan (Ashanti)',
    country: 'Ghana',
    moral: 'No one person holds all the wisdom in the world.',
    source: 'Original retelling of a traditional tale',
    read_count: 980,
    like_count: 244,
    created_at: '2026-12-03T10:00:00Z',
    body: `Anansi the spider once gathered all the wisdom in the world into a single clay pot. "If I keep it," he thought, "everyone will have to come to me for advice."

He decided to hide it at the top of a tall tree. He tied the pot to his belly and began to climb, but the pot kept bumping between him and the trunk. He slipped again and again.

His young son, Ntikuma, watched from below. "Father," he called, "why not tie the pot to your back? Then you could hold the tree."

Anansi stopped. He had all the wisdom of the world in a pot, and still a small child had seen what he had missed. In anger and shame he let the pot fall. It smashed on the ground, and the wisdom scattered on the wind to every corner of the earth.

That is why a little wisdom is found in everyone — and why no one should think they own it all.`,
  },
  {
    ...base,
    id: 's3',
    title: 'Queen Amina of Zazzau',
    summary: 'The warrior queen remembered for her campaigns and her walled towns.',
    category: 'legends',
    culture: 'Hausa',
    country: 'Nigeria',
    moral: 'Leadership is earned through courage and vision.',
    source: 'Original summary of oral tradition',
    read_count: 1510,
    like_count: 402,
    created_at: '2026-12-05T10:00:00Z',
    body: `In the oral traditions of the Hausa people, Amina of Zazzau — today's Zaria — is remembered as a warrior queen of the sixteenth century.

Traditions say she trained with the soldiers of her kingdom from a young age and later led its armies herself. Under her leadership, the stories say, Zazzau extended its influence over trade routes across the region.

She is also credited in tradition with building earthen walls around her military camps. Many old walls in northern Nigeria are still called "ganuwar Amina" — Amina's walls.

Historians debate the exact dates and details of her life, because much of what we know comes from oral history and later chronicles. But her story remains a powerful symbol of women's leadership in African history, and today her statue stands in Lagos.`,
  },
  {
    ...base,
    id: 's4',
    title: 'Why the Sky Is Far Away',
    summary: 'Once the sky was close enough to touch — and to eat.',
    category: 'myths',
    culture: 'Bini / Edo',
    country: 'Nigeria',
    moral: 'Respect what you are given, or you may lose it.',
    source: 'Original retelling of a traditional tale',
    read_count: 760,
    like_count: 188,
    created_at: '2026-12-07T10:00:00Z',
    body: `In the beginning, the sky hung low over the earth, so low that people could reach up and break off a piece to eat. It tasted rich and sweet, and no one ever had to farm.

The sky asked only one thing: "Take only what you can eat. Do not waste me."

For a long time, people obeyed. But one day, at a great festival, people grew careless. They broke off more than they needed and threw the leftovers onto the rubbish heaps.

The sky grew angry. It warned them once. Still, a greedy woman broke off a huge piece she could not finish, and hid the rest.

That night, the sky rose up, higher and higher, until no hand could reach it. From that day, people had to clear the bush, plant seeds, and work the land to eat.`,
  },
  {
    ...base,
    id: 's5',
    title: 'The Battle of Adwa (1896)',
    summary: 'How Ethiopia defeated an invading Italian army and kept its independence.',
    category: 'history',
    culture: 'Ethiopian',
    country: 'Ethiopia',
    moral: null,
    source: 'Original historical summary',
    read_count: 2030,
    like_count: 520,
    created_at: '2026-12-09T10:00:00Z',
    body: `On 1 March 1896, near the town of Adwa in northern Ethiopia, the forces of Emperor Menelik II and Empress Taytu Betul met an invading Italian army.

Italy had claimed, through a disputed translation of the Treaty of Wuchale, that Ethiopia was its protectorate. Menelik rejected the claim and gathered fighters from across the empire.

The Ethiopian army won a decisive victory. Italy was forced to sign the Treaty of Addis Ababa later that year, recognising Ethiopia's independence.

Adwa became a symbol of resistance to colonialism across Africa and the African diaspora. It is still commemorated every year in Ethiopia as Adwa Victory Day.`,
  },
  {
    ...base,
    id: 's6',
    title: 'The Hunter and the Talking Skull',
    summary: 'A hunter finds a skull that speaks — and cannot keep it to himself.',
    category: 'folktales',
    culture: 'Nupe',
    country: 'Nigeria',
    moral: 'Not everything you see is yours to tell.',
    source: 'Original retelling of a traditional tale',
    read_count: 640,
    like_count: 150,
    created_at: '2026-12-11T10:00:00Z',
    body: `A hunter walking through the bush came upon an old skull lying in the grass. Half joking, he asked, "What brought you here?"

To his shock, the skull answered: "Talking brought me here."

The hunter ran to the king. "Your Majesty, I have found a skull that speaks!" The king did not believe him. "Show me," he said. "But if it is a lie, you will pay with your life."

The king's guards followed the hunter to the skull. The hunter asked again and again, "What brought you here?" But the skull said nothing at all.

The guards carried out the king's word. When they had gone, the skull spoke at last: "What brought you here?"

And the hunter's skull answered: "Talking brought me here."`,
  },
];

export const PROVERBS: Proverb[] = [
  { id: 'p1', text: 'However long the night, the dawn will break.', original_text: null, language: 'Hausa', culture: 'Hausa', country: 'Nigeria', meaning: 'Hard times do not last forever.' },
  { id: 'p2', text: 'When the roots of a tree begin to decay, it spreads death to the branches.', original_text: null, language: 'Yoruba', culture: 'Yoruba', country: 'Nigeria', meaning: 'When elders or foundations fail, everyone suffers.' },
  { id: 'p3', text: 'If you want to go fast, go alone. If you want to go far, go together.', original_text: null, language: '—', culture: 'Pan-African', country: null, meaning: 'Teamwork achieves lasting results.' },
  { id: 'p4', text: 'A child who is not embraced by the village will burn it down to feel its warmth.', original_text: null, language: '—', culture: 'Pan-African', country: null, meaning: 'Neglected people may turn destructive; community care matters.' },
  { id: 'p5', text: 'The one who asks questions does not lose their way.', original_text: null, language: 'Akan', culture: 'Akan', country: 'Ghana', meaning: 'Humility and curiosity lead to success.' },
  { id: 'p6', text: 'When two elephants fight, it is the grass that suffers.', original_text: null, language: 'Swahili', culture: 'Swahili', country: 'Kenya / Tanzania', meaning: 'Ordinary people suffer when the powerful clash.' },
  { id: 'p7', text: 'A person is a person through other people.', original_text: 'Umuntu ngumuntu ngabantu', language: 'Zulu', culture: 'Zulu', country: 'South Africa', meaning: 'The spirit of Ubuntu — we are human through our community.' },
  { id: 'p8', text: 'Until the lion learns to write, tales of the hunt will glorify the hunter.', original_text: null, language: '—', culture: 'Pan-African', country: null, meaning: 'History is told by those who record it — tell your own story.' },
  { id: 'p9', text: 'The fly that has no one to advise it follows the corpse into the grave.', original_text: null, language: 'Igbo', culture: 'Igbo', country: 'Nigeria', meaning: 'Those who ignore advice come to ruin.' },
  { id: 'p10', text: 'Return to old watering holes for more than water; friends and dreams are there to meet you.', original_text: null, language: '—', culture: 'Pan-African', country: null, meaning: 'Value your roots and old relationships.' },
].map((p) => ({ ...p, author_id: DEMO_USER.id, status: 'published' as const, like_count: 0, created_at: '2026-12-01T10:00:00Z' }));

export const POSTS: Post[] = [
  {
    id: 'b1',
    author_id: DEMO_USER.id,
    title: 'Why I started collecting my grandmother’s stories',
    body: 'Every December my grandmother told us tortoise stories after dinner. This year I started recording them so my children will hear her voice too. Here’s how I do it, and why you should too…',
    created_at: '2026-12-10T10:00:00Z',
  },
];

export const BADGES: Badge[] = [
  { slug: 'first-tale', name: 'First Tale', description: 'Published your first story', icon: '📖' },
  { slug: 'griot', name: 'Griot', description: 'Published 10 stories', icon: '🪘' },
  { slug: 'elder', name: 'Elder', description: 'Published 50 stories', icon: '🧓🏾' },
  { slug: 'wise-tongue', name: 'Wise Tongue', description: 'Shared 10 proverbs', icon: '🗣️' },
  { slug: 'listener', name: 'Fireside Listener', description: 'Read 25 stories', icon: '🔥' },
  { slug: 'scholar', name: 'Scholar', description: 'Read 100 stories', icon: '📚' },
  { slug: 'beloved', name: 'Beloved', description: 'Your stories received 100 likes', icon: '❤️' },
];
