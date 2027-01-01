import { defineApp } from 'convex/server';
import { v } from 'convex/values';

const app = defineApp({
  env: {
    NEXT_PUBLIC_CONVEX_URL: v.optional(v.string()),
  },
});

export default app;
