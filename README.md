This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### Blog integration

Published blog entries are stored in `content/blog/posts.json` in newest-first order.
Use `public/blog-media/` for hosted images and `content/blog/redirects.json`
when changing a published slug. Keep drafts outside the published post file.

The website uses the local posts by default. While the subscription is active,
set the runtime variable `BLOG_SOURCE=hashnode` and provide
`HASHNODE_ACCESS_TOKEN` to restore Hashnode as the content source.

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
# idleforest

# Roadmap

## 1. Referral System
- Implementation of a two-tier referral system where two referrals result in planting a tree
- Features:
	- Unique referral code generation for each user
	- Referral tracking dashboard
	- Tree planting milestone tracking
	- Real-time referral status updates
- Technical Stack:
	- Next.js API routes for referral processing
	- Database integration for referral tracking
	- Real-time updates using React state management

## 2. Ecosia Dashboard Integration
- Financial dashboard aggregating data from eco-friendly platforms
- Features:
	- Platform-wide financial metrics visualization
	- Interactive charts and graphs using Recharts
	- Custom data filtering and reporting
	- Performance comparisons across platforms
- Technical Stack:
	- Integration with Ecosia's API
	- Data visualization using Recharts
	- Custom analytics components
	- Responsive dashboard layout

## 3. Partner Certification System
- Digital certification program for companies promoting IdleForest
- Features:
	- Automated certification issuance
	- Partner dashboard for tracking referrals
	- Tiered certification levels based on referral milestones
	- Digital certificate generation
- Technical Stack:
	- PDF generation for certificates
	- Partner portal with authentication
	- Automated milestone tracking
	- Email notification system for achievements

Each feature will be developed iteratively with a focus on user experience and performance optimization.
# idleforest_fe
# idleforest_fe
