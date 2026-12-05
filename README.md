# Turbopack emits a Web Worker's raw source to `.next/static/media`

```
npm install
npm run build
find .next/static -name '*.ts'
```

Expected: nothing (only the compiled `turbopack-worker-*.js` chunk).
Actual: `.next/static/media/worker.<hash>.ts`, the worker's source with its comment.
