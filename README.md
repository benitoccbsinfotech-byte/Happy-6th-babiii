# Six Months of Us — And Still Counting

An interactive digital love letter and romantic keepsake celebrating a 6th monthsary on **December 13, 2026 (12:00 AM Asia/Manila)**.

## Personalizing Your Website

Everything you need to customize is centralized in **`src/config/siteConfig.ts`**:

- **Names & Dates**: Update `senderName`, `recipientName`, `relationshipStartDate`, and `monthsaryDate` (keep the `+08:00` offset for Philippine Time).
- **Messages**: Edit `countdown`, `openingEnvelope`, `hero`, `counter`, `secretLetter`, `monthsaryLetter`, and `finalSurprise`.

## Disabling Developer Preview Mode Before Sharing

By default, `developerPreviewMode` is set to `true` in `src/config/siteConfig.ts` so you can test the Countdown, Envelope, and Full Letter before December 13, 2026 using the small **Preview** switcher in the bottom-right corner.

Before sharing the live link with your girlfriend:

1. Open `src/config/siteConfig.ts`.
2. Change:
   ```ts
   developerPreviewMode: false,
   ```
3. Commit and redeploy. Once disabled, the website stays locked on the countdown screen (`"Something special is coming."`) until December 13, 2026 at 12:00 AM Philippine Time (`Asia/Manila`), then automatically unlocks the envelope screen and remains unlocked afterward.

## Running Locally

```bash
npm install
npm run dev
```

Run the time-calculation unit tests:

```bash
npx --yes tsx --test src/utils/timeManila.test.ts
```

Build for production:

```bash
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com).
3. Keep the default Vite settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.
