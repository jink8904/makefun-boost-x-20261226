# makefun-boost-x-20261226

[![make.fun · boost-x-daily-20261226-2000](https://make.fun/badge/boost-x-daily-20261226-2000.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261226-2000/jink8904/makefun-boost-x-20261226/rank.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261226-2000/jink8904/makefun-boost-x-20261226/reward.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)

Entry repository for the make.fun Boost X daily bounty. It keeps the list of
submitted X post links in `POSTS.json` and ships a small checker, `main.ts`,
that sanity-checks that list before submission: one to four entries, each a
non-empty http(s) URL, with no duplicates.

## Usage

Requires Node.js 22.18 or newer. No dependencies and no network access.

```sh
node main.ts
```

On success it prints each post link numbered, followed by the total count,
and exits with status 0. Invalid input prints an error and exits non-zero.
`POSTS.json` is the source of truth for the entry; the checker only reads
it and never modifies it.

## Posts

- https://x.com/yanethbal/status/2136961740680409494
-  https://x.com/yanethbal/status/2136975130714886299
-  https://x.com/yanethbal/status/2136990267819569410
-  https://x.com/yanethbal/status/2137004816044019749
