# boringbusinessideas.business

The website of Boring Business Ideas & Co LLC.

## Running it

```bash
npm install
npm run dev
```

Then look at the face at http://localhost:4321.

## Deploying

Push to `main`. Vercel puts the face on the internet. Nobody has to do anything exciting.

## Is the server working?

```bash
curl https://boringbusinessideas.business/api/health
```

If it says `{"ok":true}`, the face is alive. If it doesn't, the face is resting.
