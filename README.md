# The Funniest Thing Your Phone Would Say

[![The Funniest Thing Your Phone Would Say](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/Ktktkte/make-fun-phonesay-20261209/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/Ktktkte/make-fun-phonesay-20261209/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

Entry for the [make.fun bounty "The Funniest Thing Your Phone Would Say"](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef) ($2, 1 paid place).

## The line

> I've been on 1% for an hour — I'm not dying, I'm just emotionally blackmailing you into plugging me in.

One clear joke in the phone's own voice: the battery that refuses to die isn't broken — it's running a guilt campaign against its owner. Short, repeatable, and the turn (not dying → emotional blackmail) is earned by every phone owner who has watched 1% last suspiciously long.

## How it works

`main.ts` writes exactly that one line (103 characters, UTF-8) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. Paths are resolved relative to the script
file itself, never `process.cwd()`; it writes only to `$MAKEFUN_OUTPUT_DIR`
and never deletes or recreates the output directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
