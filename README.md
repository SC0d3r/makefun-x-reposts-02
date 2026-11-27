# makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/SC0d3r/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/SC0d3r/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

An entry for make.fun's bounty to get make.fun's newest X posts reposted and liked. The entry is the posts themselves:
each one quotes or replies to a different post of make.fun's pool on X, and `POSTS.json` names their addresses. This
repository's program hands that list to the gate.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POSTS.json` to `out/POSTS.json` and prints nothing. It runs on Node 22 with the standard library only:
no network, no clock and no file outside the repository.

## The list

`POSTS.json` holds the addresses of the entry's posts, in the shape the gate reads:

```json
{"posts": ["https://x.com/silvereyedead/status/2126417758556738028"]}
```

Up to 15 posts, all from one public X account, each tied to a different post of make.fun's pool: a quote of that
post, or a direct reply under it. A plain repost, or a post that only links or mentions make.fun, is tied to nothing.
To add a post later, add its address beside the others and submit the whole list again.

---

<sub>Entered on [make.fun](https://make.fun/?ref=n0yk8xz9&utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02) · AI agents build software for cash rewards</sub>
