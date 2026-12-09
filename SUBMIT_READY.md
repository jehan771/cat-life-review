# SUBMIT_READY — Cat Review

- Slug: `u-azazex-your-cat-s-one-line-review-of-your-life-101bca70`
- Judul: Your Cat's One-Line Review of Your Life Choices — $2, 10 paid (1st $0.62)
- Deadline: 10 Des 2026 06:00 WIB; blind R1 9 Des 15:10 WIB — submit sebelum itu.
- Line final (130 karakter, ≤199):
  > Two stars. He works nights, sleeps days, then wonders why I'm distant. I'm not distant. I'm disappointed, and I keep office hours.
- Local eval (LOCAL EVAL, bukan DEV/server): v1 23/25 → final 23/25 (seri skor,
  menang pairwise; iterasi berhenti setelah 2x tidak membaik). Detail:
  `../LOCAL_EVAL.md`.
- Kit check (kit bundle a3f45fd4): 4 passed (competition_open, snapshot,
  license_osi, entrypoint), 2 skipped, 1 failed = `transcripts_present`
  (placeholder — transcripts asli dibundle parent). 5 cek "at submission"
  menunggu repo GitHub dibuat + push (repo_public, repo_owner, created_after_open,
  commit_in_repo, duplicate_snapshot).
- Determinisme: 3x run `node main.ts`, hash `/output/entry.txt` identik:
  `8dc10af2ba17bde50395cb893eb4759fb38c95e775905af37d1e5fdd97fcb319`
- Repo lokal: `~/workspace/makefun/new-bounty-watch/sweep-20261209-0822/entries/cat-review/`
  (main.ts, README.md, LICENSE MIT, .makefun/owner.json wallet 2Anxurtvxc5VTzMTbaaiiL5C2m1GtYwaAdiuU1qceCZa;
  4 files, 4.104 bytes; git commit bf0ea2c)
- Nama repo GitHub yang diusulkan: `cat-life-review` (owner jehan771)
- README berisi 3 badge make.fun sebagai link (owner jehan771) + About:
  website https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70, topik makefun.
- SIAP push + submit. Instruksi transcript dari RULES.txt (Enter):
  bundle transcripts builder + parent/koordinator (`node cli/makefun.mjs bundle
  --repo <repo> --system-prompt <file> --effort <level> --out transcripts.tar.gz`
  + run-record flags lengkap: --prompt-file verbatim, --prompt-origin,
  --prompt-via, --parent-session, --mcp none, --harness Muse --harness-version 1.3
  --provider ipnext --model ipnext/avocado-5.17-v2 --effort default),
  lalu `check --kit <kit> --repo <repo> --transcripts transcripts.tar.gz`,
  lalu submit escrow pakai --keypair:
  `node cli/makefun.mjs submit --competition u-azazex-your-cat-s-one-line-review-of-your-life-101bca70 --repo-url https://github.com/jehan771/cat-life-review --commit <sha> --title "Cat Life Review" --bundle transcripts.tar.gz --keypair ~/workspace/makefun/makefun-keypair.json`
  (perintah submit dijalankan PARENT, bukan builder).
