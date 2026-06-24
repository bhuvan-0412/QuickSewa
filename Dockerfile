# ============================================================
# QuickSewa — Production Multi-Stage Dockerfile
#
# Node.js version: 22-alpine (Active LTS, matches CI and local)
# Build output:    Static export via next build (output: "export")
# Served by:       serve@14 (pinned, pre-installed, no npx at runtime)
#
# Stages:
#   deps    → Install all dependencies (reproducible via npm ci)
#   builder → Compile Next.js static export
#   runner  → Minimal image with only static files + serve binary
# ============================================================

# ============================================================
# Stage 1: deps — reproducible dependency install
# ============================================================
FROM node:22-alpine AS deps
WORKDIR /app

# Suppress Husky and any other lifecycle hooks that require
# a developer environment. CI=true also satisfies the is-ci guard.
ENV HUSKY=0 \
    CI=true

COPY package.json package-lock.json ./

# npm ci: exact lockfile install, no mutations, fails on mismatch.
# All deps (including dev) needed here for the build stage.
RUN npm ci

# ============================================================
# Stage 2: builder — compile the static export
# ============================================================
FROM node:22-alpine AS builder
WORKDIR /app

ENV HUSKY=0 \
    CI=true \
    NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1

# Reuse the already-installed node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# next build with output:"export" writes to /app/out
RUN npm run build

# ============================================================
# Stage 3: runner — minimal production image
#
# Contains ONLY:
#   - Static files from /app/out
#   - public/ assets
#   - next.config.js
#   - serve (HTTP server, pinned version, no npx at runtime)
#
# Does NOT contain:
#   - node_modules (except serve's own deps)
#   - Source code
#   - Dev tools
#   - Secrets
# ============================================================
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME="0.0.0.0" \
    HUSKY=0 \
    NEXT_TELEMETRY_DISABLED=1

# Least-privilege: run as non-root system user
RUN addgroup --system --gid 1001 nodejs \
 && adduser  --system --uid 1001 nextjs

# Install serve as the only runtime dependency.
# --omit=dev: excludes devDependencies (modern replacement for --only=production)
# --ignore-scripts: prevents any lifecycle hooks from running (belt-and-suspenders)
# serve is declared separately to pin the exact version in the image.
RUN npm install --global serve@14 --ignore-scripts

# Copy only the compiled static output and public assets
COPY --from=builder --chown=nextjs:nodejs /app/out    ./out
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost:3000 || exit 1

# serve -s: single-page app mode (handles client-side routing fallbacks)
CMD ["serve", "-s", "out", "-l", "3000"]
