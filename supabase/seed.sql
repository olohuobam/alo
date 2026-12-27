-- ALO seed content (original retellings + traditional proverbs)
-- Run in Supabase SQL Editor after schema.sql

insert into public.stories (title, summary, body, category, culture, country, language, moral, source, status, read_count, like_count) values
  ('How Tortoise Got His Cracked Shell', 'Tortoise talks his way into a feast in the sky — and pays for his greed.', 'Long ago, when animals still spoke the language of people, the birds were invited to a great feast in the sky. Tortoise heard of it and could not sleep. He had no wings, but he had a sweet tongue.

He went from bird to bird. "Friends," he said, "lend me one feather each, and I will speak for all of us at the feast. Who else knows the customs of the sky people as I do?" The birds, charmed, each gave him a feather, and soon Tortoise had wings of many colours.

On the way up, Tortoise said, "It is the custom for guests to take new names for a feast. Mine shall be ''All of You.''" The birds thought nothing of it.

When the hosts set down the food, they said, "This is for all of you." Tortoise stepped forward. "That is my name," he said, and he ate the best of everything while the birds received only scraps.

Angry, each bird took back its feather. Tortoise was left with no wings, high in the sky. He begged Parrot to tell his wife to lay out everything soft from the house so he could land safely. Parrot flew down and told her instead to bring out every hard thing — hoes, pots and stones.

Tortoise jumped. He fell and fell, and landed with a crash that broke his shell into pieces. A healer patched it together, and that is why, to this day, the tortoise''s shell looks cracked and pieced.', 'animals', 'Igbo / Yoruba', 'Nigeria', 'English', 'Greed and trickery may win a meal, but they cost you your friends.', 'Original retelling of a traditional tale', 'published', 0, 0),
  ('Anansi and the Pot of Wisdom', 'Anansi tries to keep all the wisdom of the world for himself.', 'Anansi the spider once gathered all the wisdom in the world into a single clay pot. "If I keep it," he thought, "everyone will have to come to me for advice."

He decided to hide it at the top of a tall tree. He tied the pot to his belly and began to climb, but the pot kept bumping between him and the trunk. He slipped again and again.

His young son, Ntikuma, watched from below. "Father," he called, "why not tie the pot to your back? Then you could hold the tree."

Anansi stopped. He had all the wisdom of the world in a pot, and still a small child had seen what he had missed. In anger and shame he let the pot fall. It smashed on the ground, and the wisdom scattered on the wind to every corner of the earth.

That is why a little wisdom is found in everyone — and why no one should think they own it all.', 'fables', 'Akan (Ashanti)', 'Ghana', 'English', 'No one person holds all the wisdom in the world.', 'Original retelling of a traditional tale', 'published', 0, 0),
  ('Queen Amina of Zazzau', 'The warrior queen remembered for her campaigns and her walled towns.', 'In the oral traditions of the Hausa people, Amina of Zazzau — today''s Zaria — is remembered as a warrior queen of the sixteenth century.

Traditions say she trained with the soldiers of her kingdom from a young age and later led its armies herself. Under her leadership, the stories say, Zazzau extended its influence over trade routes across the region.

She is also credited in tradition with building earthen walls around her military camps. Many old walls in northern Nigeria are still called "ganuwar Amina" — Amina''s walls.

Historians debate the exact dates and details of her life, because much of what we know comes from oral history and later chronicles. But her story remains a powerful symbol of women''s leadership in African history, and today her statue stands in Lagos.', 'legends', 'Hausa', 'Nigeria', 'English', 'Leadership is earned through courage and vision.', 'Original summary of oral tradition', 'published', 0, 0),
  ('Why the Sky Is Far Away', 'Once the sky was close enough to touch — and to eat.', 'In the beginning, the sky hung low over the earth, so low that people could reach up and break off a piece to eat. It tasted rich and sweet, and no one ever had to farm.

The sky asked only one thing: "Take only what you can eat. Do not waste me."

For a long time, people obeyed. But one day, at a great festival, people grew careless. They broke off more than they needed and threw the leftovers onto the rubbish heaps.

The sky grew angry. It warned them once. Still, a greedy woman broke off a huge piece she could not finish, and hid the rest.

That night, the sky rose up, higher and higher, until no hand could reach it. From that day, people had to clear the bush, plant seeds, and work the land to eat.', 'myths', 'Bini / Edo', 'Nigeria', 'English', 'Respect what you are given, or you may lose it.', 'Original retelling of a traditional tale', 'published', 0, 0),
  ('The Battle of Adwa (1896)', 'How Ethiopia defeated an invading Italian army and kept its independence.', 'On 1 March 1896, near the town of Adwa in northern Ethiopia, the forces of Emperor Menelik II and Empress Taytu Betul met an invading Italian army.

Italy had claimed, through a disputed translation of the Treaty of Wuchale, that Ethiopia was its protectorate. Menelik rejected the claim and gathered fighters from across the empire.

The Ethiopian army won a decisive victory. Italy was forced to sign the Treaty of Addis Ababa later that year, recognising Ethiopia''s independence.

Adwa became a symbol of resistance to colonialism across Africa and the African diaspora. It is still commemorated every year in Ethiopia as Adwa Victory Day.', 'history', 'Ethiopian', 'Ethiopia', 'English', null, 'Original historical summary', 'published', 0, 0),
  ('The Hunter and the Talking Skull', 'A hunter finds a skull that speaks — and cannot keep it to himself.', 'A hunter walking through the bush came upon an old skull lying in the grass. Half joking, he asked, "What brought you here?"

To his shock, the skull answered: "Talking brought me here."

The hunter ran to the king. "Your Majesty, I have found a skull that speaks!" The king did not believe him. "Show me," he said. "But if it is a lie, you will pay with your life."

The king''s guards followed the hunter to the skull. The hunter asked again and again, "What brought you here?" But the skull said nothing at all.

The guards carried out the king''s word. When they had gone, the skull spoke at last: "What brought you here?"

And the hunter''s skull answered: "Talking brought me here."', 'folktales', 'Nupe', 'Nigeria', 'English', 'Not everything you see is yours to tell.', 'Original retelling of a traditional tale', 'published', 0, 0);

insert into public.proverbs (text, original_text, language, culture, country, meaning, status) values
  ('However long the night, the dawn will break.', null, 'Hausa', 'Hausa', 'Nigeria', 'Hard times do not last forever.', 'published'),
  ('When the roots of a tree begin to decay, it spreads death to the branches.', null, 'Yoruba', 'Yoruba', 'Nigeria', 'When elders or foundations fail, everyone suffers.', 'published'),
  ('If you want to go fast, go alone. If you want to go far, go together.', null, '—', 'Pan-African', null, 'Teamwork achieves lasting results.', 'published'),
  ('A child who is not embraced by the village will burn it down to feel its warmth.', null, '—', 'Pan-African', null, 'Neglected people may turn destructive; community care matters.', 'published'),
  ('The one who asks questions does not lose their way.', null, 'Akan', 'Akan', 'Ghana', 'Humility and curiosity lead to success.', 'published'),
  ('When two elephants fight, it is the grass that suffers.', null, 'Swahili', 'Swahili', 'Kenya / Tanzania', 'Ordinary people suffer when the powerful clash.', 'published'),
  ('A person is a person through other people.', 'Umuntu ngumuntu ngabantu', 'Zulu', 'Zulu', 'South Africa', 'The spirit of Ubuntu — we are human through our community.', 'published'),
  ('Until the lion learns to write, tales of the hunt will glorify the hunter.', null, '—', 'Pan-African', null, 'History is told by those who record it — tell your own story.', 'published'),
  ('The fly that has no one to advise it follows the corpse into the grave.', null, 'Igbo', 'Igbo', 'Nigeria', 'Those who ignore advice come to ruin.', 'published'),
  ('Return to old watering holes for more than water; friends and dreams are there to meet you.', null, '—', 'Pan-African', null, 'Value your roots and old relationships.', 'published');