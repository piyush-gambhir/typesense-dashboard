
.PHONY: guide-dev guide-build guide-check
guide-dev:
	cd apps/guide && npm run dev
guide-build:
	cd apps/guide && node build.mjs
guide-check:
	cd apps/guide && node --check public/site.js && node build.mjs
