# ALO — Stories of Africa

Folktales, animal tales, legends, fables, history & wars, politics, myths, culture and proverbs.
Users share stories/proverbs, write blog posts on their profile, earn badges and earn money from reads.

**Stack:** Expo (React Native + TypeScript, Expo Router) · Supabase (auth, Postgres, storage) · EAS for App Store / Play Store builds.

## 1. Run it (demo mode — no backend needed)
```bash
npm install
npx expo start
```
Scan the QR with **Expo Go** on your phone. Without `.env` the app runs on built-in demo content.

## 2. Connect Supabase
1. Create a project at supabase.com
2. SQL Editor → paste all of `supabase/schema.sql` → Run
3. `cp .env.example .env` and fill in URL + anon key
4. Restart: `npx expo start -c`
5. Sign up in the app, then make yourself admin:
   ```sql
   update profiles set is_admin = true where username = 'your_username';
   ```
6. Approve submissions: `update stories set status = 'published' where id = '...';` (admin screen is next on the roadmap)

## 3. Ship to the stores
```bash
npm i -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview   # APK to test on phones
eas build --platform all --profile production     # store builds
eas submit --platform ios
eas submit --platform android
```
Needs: Apple Developer account ($99/yr) and Google Play Console ($25 once).
Bundle IDs are set to `com.olohu.alo` in `app.json` — change if you want.

## Structure
```
src/app/(tabs)/   index (home) · explore · create (share) · proverbs · profile
src/app/story/[id].tsx    reader (likes, reads, share)
src/app/category/[slug]   category list
src/app/auth.tsx          sign in / sign up
src/lib/api.ts            data layer (Supabase or demo)
src/lib/seed.ts           demo stories & proverbs (original retellings)
supabase/schema.sql       tables, RLS, badges, earnings, triggers
```

## How earning works (v1)
- Each unique read of a published story → author gets 1 point + ₦5 in `earnings` (pending). Change the 500 (kobo) in `record_read`.
- Publishing → +10 points. Badges auto-award via `check_badges`.
- Payouts: add Paystack/Flutterwave transfers later (Supabase Edge Function).

## Roadmap
- Admin moderation screen
- Audio narration (record/upload) — big for oral tradition
- Local languages (Yoruba, Igbo, Hausa, Swahili, Zulu…)
- Paystack payouts + tips + premium stories
- Offline reading, push notifications (proverb of the day)
- Kids mode
