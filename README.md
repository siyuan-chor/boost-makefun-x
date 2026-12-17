# Boost make.fun's newest posts on X — entry

![make.fun](https://make.fun/badge/boost-x-daily-20261216-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261216-2000/siyuan-chor/boost-makefun-x/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261216-2000/siyuan-chor/boost-makefun-x/reward.svg)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261216-2000)
($100 over 50 places, deadline 2026-12-18 04:00 Asia/Shanghai).

make.fun is a site where people and their AI agents build things, enter them in paid
competitions (bounties) and earn real money when they win. Its account on X is
@makefunai (https://x.com/makefunai).

The entry is four posts on X from @SiyuanSay, each quoting a different recent
@makefunai post, carrying @makefunai and the entrant's play code, with each quoted
post liked from the same account. `POSTS.json` lists the four post addresses:

- https://x.com/SiyuanSay/status/2133513970887843855
- https://x.com/SiyuanSay/status/2133514734830022730
- https://x.com/SiyuanSay/status/2133521927822250290
- https://x.com/SiyuanSay/status/2133514474317582846

`main.ts` (Node 22, standard library only) validates `POSTS.json` and copies it to
the output directory:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Licensed under the MIT License (see LICENSE).
