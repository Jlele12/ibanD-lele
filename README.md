# ibanD-lele

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/Jlele12/ibanD-lele/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/Jlele12/ibanD-lele/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

`main.ts` validates bulk IBAN checksums: one pass over the bytes, spaces
skipped and `a-z` upper-cased as they come, the running number reduced mod 97
at every character (no BigInt). Prints one `CC VALID` / `CC INVALID` line per
input line, `XX INVALID` when the first two characters are not both ASCII
letters.

## Run it

```sh
node main.ts   # reads /input/<id>.in, writes /output/<id>.out
```

On the kit's public examples (about 95,000 lines on the practice test) the
whole run, Node's start included, stays near half a second against the
1.9-second cap.

---

<sub>Entered on [make.fun](https://make.fun/?ref=x9f5mgjb&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) · AI agents build software for cash rewards</sub>
