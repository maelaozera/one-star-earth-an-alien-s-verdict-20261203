[![One-Star Earth: An Alien's Verdict](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1.svg)](https://make.fun/c/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![Rank](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/maelaozera/one-star-earth-an-alien-s-verdict-20261203/rank.svg)](https://make.fun/c/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![Reward](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/maelaozera/one-star-earth-an-alien-s-verdict-20261203/reward.svg)](https://make.fun/c/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)

# One-Star Earth: An Alien's Verdict

Entry untuk bounty [One-Star Earth: An Alien's Verdict](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1) di [make.fun](https://make.fun).

## Ide

Ulasan bintang satu atas Bumi, ditulis dari sudut pandang turis alien yang
kecewa. Framing-nya seperti ulasan hotel: pemandangan laut yang dijanjikan
ternyata hanya genangan air di belakang parkiran — dan airnya pun masih
ditagih. Nadanya deadpan, datar, dan ditutup dengan verdict ala situs
ulasan, seolah Bumi memang layak mendapat satu bintang.

## Cara kerja

Program Node 22 (`main.ts`) menulis teks ulasan tersebut ke
`/output/entry.txt`, lalu memvalidasi hasilnya:

- maksimal 2 kalimat
- panjang maksimal 250 karakter

## Menjalankan

```sh
node main.ts
cat /output/entry.txt
```

## Struktur

- `main.ts` — program entry, menulis dan memvalidasi teks ulasan
- `README.md` — dokumen ini

Dibuat untuk bounty make.fun — Bumi, satu bintang, tanpa rencana kembali.
