// Written by scripts/build-themes.mjs from @lumis-sh/themes 0.4.9: change that and run `npm run themes`.
// The themes' authors and licenses: licenses/NOTICE.md.

/** A theme per line: its id, name, appearance and colors, in the order `palette.ts` reads them. */
export const THEME_LINES = `adwaita_dark|Adwaita Dark|dark|1d1d20 deddda 5e5e5e ffa348 4e9a06 5bc8af 4e57ba 5bc8af deddda deddda ffa348 ed333b d38b09 4e9a06 7d8ac7
adwaita_light|Adwaita Light|light|ffffff 504e55 77767b c64600 4e9a06 218787 4e57ba 218787 504e55 504e55 4e9a06 ed333b d38b09 4e9a06 4e57ba
arctic|Arctic|dark|1e1e1e d4d4d4 6a9955 569cd6 dcdcaa ce9178 b5cea8 4ec9b0 9cdcfe d4d4d4 569cd6 f14c4c cca700 4ec9b0 3794ff
aura_dark|Aura Dark|dark|15141b edecee 6d6d6d a277ff ffca85 61ffca 61ffca 82e2ff e0e2ea f694ff a277ff ffc0b9 fce094 b3f6c0 82e2ff
aura_dark_soft_text|Aura Dark Soft Text|dark|15141b edecee 6d6d6d a277ff ffca85 61ffca 61ffca 82e2ff e0e2ea f694ff a277ff ffc0b9 fce094 b3f6c0 82e2ff
aura_soft_dark|Aura Soft Dark|dark|21202e edecee 6d6d6d a277ff ffca85 61ffca 61ffca 82e2ff e0e2ea f694ff a277ff ffc0b9 fce094 b3f6c0 82e2ff
aura_soft_dark_soft_text|Aura Soft Dark Soft Text|dark|21202e bdbdbd 6d6d6d 8464c6 c7a06f 54c59f 54c59f 6cb2c7 e0e2ea c17ac8 8464c6 ffc0b9 fce094 b3f6c0 6cb2c7
aurora|Aurora|dark|181030 ddd0f4 6189bb c4a2ff 66d9ef 1abc9c fd9720 67d5b5 e7c3fb 7aa6da c4a2ff dc143c fd9720 67d5b5 66d9ef
bamboo_light|Bamboo Light|light|fafae0 3a4238 6f4c05 8a4adf 1745d5 27850b df5926 a77b00 3a4238 838781 8a4adf df5926 a77b00 27850b 1745d5
bamboo_multiplex|Bamboo Multiplex|dark|232923 ece1c0 dcbf84 a09af8 409cdc 81af58 ef9946 ceba49 ece1c0 818781 a09af8 f0716b ceba49 81af58 409cdc
bamboo_vulgaris|Bamboo Vulgaris|dark|252623 f1e9d2 e2c792 aaaaff 57a5e5 8fb573 ff9966 dbb651 f1e9d2 838781 aaaaff ff9966 dbb651 8fb573 57a5e5
carbonfox|Carbonfox|dark|161616 f2f4f8 6e6f70 be95ff 8cb6ff 25be6a 3ddbd9 08bdba dfdfe0 b6b8bb be95ff ee5396 e0af68 25be6a 8cb6ff
catppuccin_frappe|Catppuccin Frappe|dark|303446 c6d0f5 949cbb ca9ee6 8caaee a6d189 ef9f76 e5c890 c6d0f5 949cbb ca9ee6 e78284 e5c890 a6d189 8caaee
catppuccin_latte|Catppuccin Latte|light|eff1f5 4c4f69 7c7f93 8839ef 1e66f5 40a02b fe640b df8e1d 4c4f69 7c7f93 8839ef d20f39 df8e1d 40a02b 1e66f5
catppuccin_macchiato|Catppuccin Macchiato|dark|24273a cad3f5 939ab7 c6a0f6 8aadf4 a6da95 f5a97f eed49f cad3f5 939ab7 c6a0f6 ed8796 eed49f a6da95 8aadf4
catppuccin_mocha|Catppuccin Mocha|dark|1e1e2e cdd6f4 9399b2 cba6f7 89b4fa a6e3a1 fab387 f9e2af cdd6f4 9399b2 cba6f7 f38ba8 f9e2af a6e3a1 89b4fa
citruszest|Citruszest|dark|121212 bfbfbf 659b75 28c9ff 1affa3 b2f3ac fff2b3 ffaa54 f9f9f9 ff7431 28c9ff ff5454 fff2b3 b2f3ac 28c9ff
cobalt2|Cobalt2|dark|111111 e0e0e0 b0b1b0 ee82ee ffff00 008000 ff0000 ee82ee e0e0e0 e0e2ea ee82ee ff0000 fce094 008000 6cb6e8
cyberdream_dark|Cyberdream Dark|dark|16181a ffffff 7b8496 ffbd5e 5ea1ff 5eff6c ffbd5e bd5eff ffffff ffffff ffbd5e ff6e5e ffbd5e 5eff6c 5ea1ff
cyberdream_light|Cyberdream Light|light|ffffff 16181a 7b8496 d17c00 0057d1 008b0c d17c00 a018ff 16181a 16181a d17c00 d11500 997b00 008b0c 0057d1
darkvoid|Darkvoid|dark|1c1c1c c0c0c0 585858 f1f1f1 e1e1e1 d1d1d1 b2d8d8 a1a1a1 b1b1b1 e6e6e6 7fa1c3 dea6a0 e0af68 b3f6c0 7fa1c3
dawnfox|Dawnfox|light|faf4ed 575279 9893a5 907aa9 295e73 618774 d7827e ea9d34 575279 625c87 295e73 d7827e ea9d34 3f7a2e 295e73
dayfox|Dayfox|light|f6f2ee 3d2b5a 837a72 6e33ce 223d90 396847 955f61 ac5402 352c24 643f61 6e33ce a5222f ac5402 3f7a2e 223d90
deepwhite|Deepwhite|light|faf2eb 1a1918 66635d 1a1918 1a1918 1a1918 1a1918 a6006f 1a1918 1a1918 a6006f c4322e 8f5e15 3f7a2e 2f6fb0
doom_one_dark|Doom One Dark|dark|282c34 bbc2cf 5b6268 51afef c678dd 98be65 da8548 ecbe7b c678dd 51afef 51afef ffc0b9 fce094 b3f6c0 51afef
doom_one_light|Doom One Light|light|fafafa 383a42 9ca0a4 e45649 a626a4 50a14f da8548 986801 a626a4 e45649 a626a4 e45649 986801 50a14f 007373
dracula|Dracula|dark|282a36 f8f8f2 6272a4 ff79c6 50fa7b f1fa8c bd93f9 a4ffff f8f8f2 f8f8f2 ff79c6 ff5555 f1fa8c b3f6c0 8be9fd
dracula_soft|Dracula Soft|dark|292a35 f6f6f5 70747f e48cc1 87e58e e8eda2 baa0e8 bcf4f5 f6f6f5 f6f6f5 e48cc1 dd6e6b e8eda2 87e58e a7dfef
duckbones|Duckbones|dark|0e101a ebefc0 5a5f7b 795ccc ebefc0 aeb18d aeb18d 898fb1 c6caa1 6d759d 795ccc e03600 e39500 8cc265 00a3cb
duskfox|Duskfox|dark|232136 e0def4 817c9c c4a7e7 65b1cd a3be8c ea9a97 f6c177 e0def4 cdcbe0 c4a7e7 f0a4a2 f6c177 8cc265 65b1cd
edge_aura|Edge Aura|dark|2b2d37 c5cdd9 758094 d38aea 6cb6eb a0c980 a0c980 deb974 ec7279 758094 d38aea ec7279 deb974 a0c980 6cb6eb
edge_dark|Edge Dark|dark|2c2e34 c5cdd9 758094 d38aea 6cb6eb a0c980 a0c980 deb974 ec7279 758094 d38aea ec7279 deb974 a0c980 6cb6eb
edge_light|Edge Light|light|fafafa 4b505b 8790a0 b05ccc 5079be 608e32 608e32 be7e05 d05858 8790a0 b05ccc d05858 be7e05 608e32 5079be
edge_neon|Edge Neon|dark|2b2d3a c5cdd9 758094 d38aea 6cb6eb a0c980 a0c980 deb974 ec7279 758094 d38aea ec7279 deb974 a0c980 6cb6eb
eldritch|Eldritch|dark|212337 ebfafa 7081d0 37f499 f265b5 f1fc79 f16c75 04d1f9 04d1f9 abb4da 37f499 f16c75 f7c67f 37f499 04d1f9
embark|Embark|dark|1e1c31 cbe3e7 8a889d a1efd3 f48fb1 ffe6b3 f2b482 d4bfff e0e2ea abf8f7 a1efd3 ffc0b9 ffe6b3 b3f6c0 91ddff
everblush|Everblush|dark|141b1e dadada 404749 c47fd5 e57474 8ccf7e e5c76b e5c76b b3b9b8 b3b9b8 c47fd5 e57474 e5c76b b3f6c0 67b0e8
everforest_dark|Everforest Dark|dark|2d353b d3c6aa 859289 e67e80 a7c080 83c092 d699b6 dbbc7f d3c6aa d3c6aa a7c080 e67e80 dbbc7f 83c092 6cb6e8
everforest_light|Everforest Light|light|fdf6e3 5c6a72 939f91 f85552 8da101 35a77c df69ba dfa000 5c6a72 5c6a72 8da101 f85552 dfa000 35a77c 2f6fb0
flexoki_dark|Flexoki Dark|dark|100f0f cecdc3 575653 879a39 da702c 3aa99f 8b7ec8 879a39 4385be 878580 879a39 d14d41 d0a215 3aa99f 4385be
flexoki_light|Flexoki Light|light|fffcf0 100f0f b7b5ac 66800b bc5215 24837b 5e409d 66800b 205ea6 6f6e69 66800b af3029 ad8301 24837b 205ea6
flow_dark|Flow Dark|dark|1b2328 b9c7d0 4e6574 db7079 70afdb 728fa1 dbdb70 70afdb b9c7d0 a670db 70afdb db7079 dbdb70 8cc265 70afdb
flow_light|Flow Light|light|d7dfe4 728fa1 a3b6c2 ba5e66 5e94ba 5e7b8d 86862d 5e94ba 728fa1 8c5eba 5e94ba ba5e66 86862d 3f7a2e 5e94ba
fluoromachine_delta|Fluoromachine Delta|dark|2b2233 efeffd 925393 ff67d4 edff98 d598ff 98fffb c0ff98 efeffd efeffd ff67d4 ff98b3 ffd298 c0ff98 6cb6e8
fluoromachine_fluoromachine|Fluoromachine Fluoromachine|dark|200933 8ba7a7 495495 fc199a ffcc00 af6df9 af6df9 af6df9 61e2ff af6df9 fc199a fe4450 ffcc00 72f1b8 61e2ff
fluoromachine_retrowave|Fluoromachine Retrowave|dark|262335 f8f8f8 495495 72f1b8 ffcc00 ff8b39 fe4450 ff7edb f8f8f8 af6df9 72f1b8 fe4450 ffcc00 72f1b8 61e2ff
forestbones_dark|Forestbones Dark|dark|2c343a e7dcc4 6e7b85 a9c181 e7dcc4 ada28b ada28b 7fbcb4 c6baa0 7b8e9d a9c181 e67c7f ddbd7f a9c181 6cb6e8
forestbones_light|Forestbones Light|light|faf3e1 4f5b62 9a9071 8da200 4f5b62 73848d 73848d 3a94c4 63727a 92865b 8da200 f85550 dea000 3f7a2e 3a94c4
github_dark|GitHub Dark|dark|0d1117 e6edf3 8b949e ff7b72 d2a8ff a5d6ff 79c0ff ffa657 e6edf3 e6edf3 d2a8ff f85149 ffa657 3fb950 2f81f7
github_dark_colorblind|GitHub Dark Colorblind|dark|0d1117 c9d1d9 8b949e ec8e2c d2a8ff a5d6ff 79c0ff fdac54 c9d1d9 c9d1d9 ec8e2c f0716b fdac54 8cc265 58a6ff
github_dark_dimmed|GitHub Dark Dimmed|dark|22272e adbac7 768390 f47067 dcbdfb 96d0ff 6cb6ff f69d50 adbac7 adbac7 dcbdfb e5534b f69d50 57ab5a 539bf5
github_dark_high_contrast|GitHub Dark High Contrast|dark|0a0c10 f0f3f6 bdc4cc ff9492 dbb7ff addcff 91cbff ffb757 f0f3f6 f0f3f6 dbb7ff ff6a69 ffb757 09b43a 409eff
github_dark_tritanopia|GitHub Dark Tritanopia|dark|0d1117 c9d1d9 8b949e ff7b72 d2a8ff a5d6ff 79c0ff ffa198 c9d1d9 c9d1d9 d2a8ff f85149 e0af68 8cc265 58a6ff
github_light|GitHub Light|light|ffffff 1f2328 57606a cf222e 6639ba 0a3069 0550ae 953800 1f2328 1f2328 6639ba d1242f 953800 1a7f37 0969da
github_light_colorblind|GitHub Light Colorblind|light|ffffff 1b1f24 57606a b35900 6639ba 0a3069 0550ae 8a4600 1b1f24 1b1f24 b35900 d1242f 8a4600 3f7a2e 0969da
github_light_high_contrast|GitHub Light High Contrast|light|ffffff 010409 4b535d a0111f 512598 032563 023b95 702c00 010409 010409 512598 d1242f 702c00 055d20 0349b4
github_light_tritanopia|GitHub Light Tritanopia|light|ffffff 1b1f24 57606a cf222e 6639ba 0a3069 0550ae a40e26 1b1f24 1b1f24 6639ba d1242f 8f5e15 3f7a2e 0969da
gruber_darker|Gruber Darker|dark|181818 e4e4e4 cc8c3c ffdd33 96a6c8 73d936 9e95c7 95a99f f4f4ff 9e95c7 ffdd33 f43841 ffdd33 b3f6c0 6cb6e8
gruvbox_baby|Gruvbox Baby|dark|282828 ebdbb2 665c54 fb4934 eebd35 98971a b16286 8ec07c 7fa2ac ebdbb2 eebd35 ffc0b9 fce094 b3f6c0 6cb6e8
gruvbox_dark|Gruvbox Dark|dark|282828 ebdbb2 928374 fb4934 b8bb26 b8bb26 d3869b fabd2f ebdbb2 fe8019 b8bb26 fb4934 fabd2f 8cc265 6cb6e8
gruvbox_dark_hard|Gruvbox Dark Hard|dark|1d2021 ebdbb2 928374 fb4934 b8bb26 b8bb26 d3869b fabd2f ebdbb2 fe8019 b8bb26 fb4934 fabd2f 8cc265 6cb6e8
gruvbox_dark_soft|Gruvbox Dark Soft|dark|32302f ebdbb2 928374 fb4934 b8bb26 b8bb26 d3869b fabd2f ebdbb2 fe8019 b8bb26 fb4934 fabd2f 8cc265 6cb6e8
gruvbox_light|Gruvbox Light|light|fbf1c7 3c3836 928374 9d0006 79740e 79740e 8f3f71 b57614 3c3836 af3a03 79740e 9d0006 b57614 3f7a2e 2f6fb0
gruvbox_light_hard|Gruvbox Light Hard|light|f9f5d7 3c3836 928374 9d0006 79740e 79740e 8f3f71 b57614 3c3836 af3a03 79740e 9d0006 b57614 3f7a2e 2f6fb0
gruvbox_light_soft|Gruvbox Light Soft|light|f2e5bc 3c3836 928374 9d0006 79740e 79740e 8f3f71 b57614 3c3836 af3a03 79740e 9d0006 b57614 3f7a2e 2f6fb0
gruvbox_material_dark|Gruvbox Material Dark|dark|282828 d4be98 928374 ea6962 a9b665 89b482 d3869b d8a657 d4be98 d4be98 a9b665 ea6962 d4be98 8cc265 6cb6e8
gruvbox_material_light|Gruvbox Material Light|light|fbf1c7 654735 928374 c14a4a 6c782e 4c7a5d 945e80 b47109 654735 654735 6c782e c14a4a b47109 3f7a2e 2f6fb0
horizon_dark|Horizon Dark|dark|1c1e26 bbbbbb 4c4d53 a86ec9 24a1ad e4a88a f09483 fac29a e95678 6c6d71 a86ec9 ffc0b9 fac29a b3f6c0 24a1ad
horizon_light|Horizon Light|light|fdf0ed 06060c 989290 8a31b9 1d8991 f6661e f77d26 f77d26 06060c 333333 8a31b9 590008 f77d26 005523 1d8991
hybrid|Hybrid|dark|1d1f21 c5c8c6 707880 b294bb 81a2be b5bd68 de935f 70c0b1 c5c8c6 c5c8c6 81a2be a54242 e7c547 70c0b1 7aa6da
iceberg|Iceberg|dark|161821 c6c8d1 6b7089 84a0c6 a3adcb 89b8c2 a093c7 84a0c6 c6c8d1 c6c8d1 84a0c6 e27878 e2a478 b3f6c0 84a0c6
jellybeans|Jellybeans|dark|141414 e8e8d4 878787 b2d1f0 facf7a 9aae6b cf694a ffba66 e8e8d4 668799 b2d1f0 ffc0b9 fce094 b3f6c0 b2d1f0
kanagawa_dragon|Kanagawa Dragon|dark|181616 c5c9c5 737c73 8992a7 8ba4b0 8a9a7b a292a3 8ea4a2 c5c9c5 9e9b93 6cb6e8 c34043 b6927b 8cc265 6cb6e8
kanagawa_lotus|Kanagawa Lotus|light|f2ecbc 545464 8a8980 624c83 4d699b 6f894e b35b79 597b75 545464 4e8ca2 624c83 d7474b cc6d00 6f894e 4d699b
kanagawa_paper_dark|Kanagawa Paper Dark|dark|1f1f28 dcd7ba 727169 a292a3 859fac 8a9a7b a292a3 8ea49e c4b28a 9e9b93 6cb6e8 c4746e c4b28a 8cc265 6cb6e8
kanagawa_paper_light|Kanagawa Paper Light|light|e1e1de 616569 92928b 947992 5c8388 6a7d66 947992 5c8388 6a7893 77746c 2f6fb0 a36360 a1805e 3f7a2e 2f6fb0
kanagawa_wave|Kanagawa Wave|dark|1f1f28 dcd7ba 727169 957fb8 7e9cd8 98bb6c d27e99 7aa89f dcd7ba 9cabca 957fb8 c34043 ffa066 98bb6c 7e9cd8
kanagawabones|Kanagawabones|dark|1f1f28 ddd8bb 696977 ddd8bb ddd8bb a29e89 a29e89 9797a5 bbb79e 7d7d8d 7eb3c9 e46a78 e5c283 8cc265 7eb3c9
lackluster|Lackluster|dark|101010 cccccc 3a3a3a 666666 deeeed 708090 aaaaaa aaaaaa cccccc 7a7a7a 6cb6e8 d70000 e0af68 8cc265 6cb6e8
lackluster_hack|Lackluster Hack|dark|101010 cccccc 3a3a3a 666666 deeeed 708090 aaaaaa aaaaaa cccccc 7a7a7a 6cb6e8 d70000 e0af68 8cc265 6cb6e8
lackluster_mint|Lackluster Mint|dark|101010 cccccc 3a3a3a 666666 deeeed 708090 aaaaaa 789978 cccccc 7a7a7a 6cb6e8 d70000 e0af68 8cc265 6cb6e8
matte_black|Matte Black|dark|121212 eaeaea 8a8a8d 059669 dc2626 eaeaea efbf04 fbbf24 d97706 8a8a8d 059669 dc2626 fbbf24 10b981 6cb6e8
melange_dark|Melange Dark|dark|292522 ece1d7 c1a78e e49b5d ebc06d a3a9ce cf9bc2 7b9695 ece1d7 8b7449 e49b5d e49b5d ebc06d 8cc265 6cb6e8
melange_light|Melange Light|light|f1f1f1 54433a 7d6658 bc5c00 a06d00 465aa4 904180 739797 54433a cca478 bc5c00 c4322e a06d00 3f7a2e 465aa4
mellifluous_alduin|Mellifluous Alduin|dark|1c1c1c dfdfaf 87875f 878787 875f5f ffdf87 af5f00 af875f dfdfaf 878787 af5f00 ac5c5c ffdf87 8cc265 6cb6e8
mellifluous_dark|Mellifluous Dark|dark|1a1a1a dadada 737246 cbaa88 a8a1be bfaf8e b99bb5 bfad9d dadada bfad9d cbaa88 be7c7d aa8a69 8cc265 6cb6e8
mellifluous_kanagawa_dragon|Mellifluous Kanagawa Dragon|dark|181616 d7d4d4 737c73 8992a7 8ba4b0 c4b28a b6927b 8ea4a2 d7d4d4 9e9b93 c4b28a b96a65 c4b28a 8cc265 6cb6e8
mellifluous_light|Mellifluous Light|light|e7e7e7 1b1b1b 969555 a16927 5a418a 9c792a 863e7f 926f4e 1b1b1b 686868 a16927 c7414e 9c792a 3f7a2e 2f6fb0
mellifluous_mountain|Mellifluous Mountain|dark|0f0f0f dbdbdb 575757 aca98a 8f8aac 8aac8b c6a679 aca98a dbdbdb ac8a8c c6a679 f0716b 9d7e52 8cc265 6cb6e8
mellifluous_tender|Mellifluous Tender|dark|282828 eeeeee 757575 73cef4 b3deef d3b987 ffc24b 73cef4 eeeeee b3deef 73cef4 f08894 dba019 8cc265 73cef4
mellow|Mellow|dark|161617 c9c7cd 757581 aca1cf c1c0d4 90b99f e29eca b9aeda c9c7cd 9998a8 e29eca ffc0b9 e6b99d b3f6c0 6cb6e8
mfd_amber|MFD Amber|dark|0f0c08 cc9944 382818 ffbb55 cc9944 cc9944 cc9944 cc9944 cc9944 cc9944 ffbb55 ffc0b9 cc9944 b3f6c0 6cb6e8
mfd_blackout|MFD Blackout|dark|000000 24282c 181c20 24282c 24282c 24282c 24282c 24282c 24282c 24282c 6cb6e8 ffc0b9 e0af68 b3f6c0 6cb6e8
mfd_dark|MFD Dark|dark|1e2d1e 8a9b70 3a4a3a a0b180 8a9b70 8a9b70 8a9b70 8a9b70 8a9b70 8a9b70 6cb6e8 ffc0b9 e0af68 b3f6c0 6cb6e8
mfd_default|MFD Default|light|7a8b69 1e2d1e 5a6b49 0d1d0d 1e2d1e 1e2d1e 1e2d1e 1e2d1e 1e2d1e 1e2d1e 2f6fb0 590008 8f5e15 005523 2f6fb0
mfd_flir|MFD FLIR|dark|181818 909090 404040 909090 a8a8a8 909090 909090 a8a8a8 909090 909090 6cb6e8 ffc0b9 e0af68 b3f6c0 6cb6e8
mfd_flir_bh|MFD FLIR BH|light|b8b8b8 505050 909090 505050 383838 505050 505050 383838 505050 505050 2f6fb0 590008 8f5e15 005523 2f6fb0
mfd_flir_fusion|MFD FLIR Fusion|dark|1a0a20 c08840 503060 c08840 e8c050 c08840 c08840 e8c050 c08840 c08840 c08840 ffc0b9 e8c050 b3f6c0 6cb6e8
mfd_flir_rh|MFD FLIR RH|dark|181818 909090 404040 909090 c03838 909090 909090 c03838 909090 909090 6cb6e8 c03838 e0af68 b3f6c0 6cb6e8
mfd_gbl_dark|MFD GBL Dark|dark|004f3a 02b582 01694a 009a70 02b582 02b582 02b582 02b582 02b582 02b582 009a70 ffc0b9 e0af68 b3f6c0 6cb6e8
mfd_gbl_light|MFD GBL Light|light|02b582 004f3a 009a70 01694a 004f3a 004f3a 004f3a 004f3a 004f3a 004f3a 01694a 590008 8f5e15 005523 2f6fb0
mfd_hud|MFD HUD|dark|060c06 55bb55 1a3018 77dd77 55bb55 55bb55 55bb55 55bb55 55bb55 55bb55 77dd77 ffc0b9 e0af68 77dd77 6cb6e8
mfd_lumon|MFD Lumon|dark|0a1520 5ac8d8 1a3848 a0f0ff 90f0ff 5ac8d8 5ac8d8 5ac8d8 5ac8d8 5ac8d8 a0f0ff ffc0b9 e0af68 b3f6c0 a0f0ff
mfd_mono|MFD Mono|dark|08080c d0d0d8 282830 f0f0ff d0d0d8 d0d0d8 d0d0d8 d0d0d8 d0d0d8 d0d0d8 6cb6e8 ffc0b9 e0af68 b3f6c0 6cb6e8
mfd_nvg|MFD NVG|dark|162014 78b858 4a7a3a 90d868 78b858 78b858 78b858 78b858 78b858 78b858 90d868 ffc0b9 e0af68 b3f6c0 6cb6e8
mfd_paper|MFD Paper|light|bbc5b7 002611 8a9a88 001008 002611 002611 002611 002611 002611 002611 2f6fb0 590008 8f5e15 005523 2f6fb0
mfd_scarlet|MFD Scarlet|dark|0c0404 cc5545 3a1812 dd6655 cc5545 cc5545 cc5545 cc5545 cc5545 cc5545 6cb6e8 ffc0b9 e0af68 b3f6c0 6cb6e8
mfd_stealth|MFD Stealth|dark|0d1410 7a9a7a 253828 9abb9a 7a9a7a 7a9a7a 7a9a7a 7a9a7a 7a9a7a 7a9a7a 6cb6e8 ffc0b9 e0af68 b3f6c0 6cb6e8
miasma|Miasma|dark|222222 d7c483 666666 5f875f 78834b 685742 78824b 78834b d7c483 d7c483 78834b ffc0b9 d7c483 b3f6c0 6cb6e8
midnight|Midnight|dark|080c10 b5bdc5 878d96 a665d0 c8b670 e0a076 5080ff 0ab6ba 9ac6e0 b5bdc5 a665d0 fa4d56 c8b670 8cc265 9ac6e0
molokai|Molokai|dark|1b1d1e f8f8f2 7e8e91 66d9ef a6e22e e6db74 ae81ff 66d9ef f8f8f2 fd971f 66d9ef ff4a44 cd9731 b3f6c0 6796e6
monokai|Monokai|dark|26292c f8f8f0 9ca0a4 f92672 a6e22e e6db74 ae81ff 66d9ef f8f8f0 f8f8f0 f92672 ffc0b9 fce094 b3f6c0 66d9ef
monokai_nightasty_dark|Monokai Nightasty Dark|dark|2b2b2b ffffff 8a8a8a fc1a70 a4e400 ffff87 af87ff 62d8f1 ffffff fc1a70 fc1a70 ff005f ff9700 a4e400 0087ff
monokai_nightasty_light|Monokai Nightasty Light|light|ffffff 333333 7f7f7f ff004b 4fb000 ff8f00 6054d0 00b3e3 333333 ff004b ff004b ff004b ff8f00 4fb000 0087ff
monokai_pro|Monokai Pro|dark|26292c fff1f3 72696a ff6188 a9dc76 ffd866 ab9df2 78dce8 fff1f3 fff1f3 a9dc76 ffc0b9 fce094 b3f6c0 78dce8
monokai_pro_dark|Monokai Pro Dark|dark|2d2a2e fcfcfa 727072 ff6188 a9dc76 ffd866 ab9df2 78dce8 fcfcfa ff6188 a9dc76 ff6188 ffd866 a9dc76 78dce8
monokai_pro_machine|Monokai Pro Machine|dark|2d2a2e fcfcfa 727072 ff6188 a9dc76 ffd866 ab9df2 78dce8 fcfcfa ff6188 a9dc76 ff6188 ffd866 a9dc76 78dce8
monokai_pro_ristretto|Monokai Pro Ristretto|dark|2d2a2e fcfcfa 727072 ff6188 a9dc76 ffd866 ab9df2 78dce8 fcfcfa ff6188 a9dc76 ff6188 ffd866 a9dc76 78dce8
monokai_pro_spectrum|Monokai Pro Spectrum|dark|2d2a2e fcfcfa 727072 ff6188 a9dc76 ffd866 ab9df2 78dce8 fcfcfa ff6188 a9dc76 ff6188 ffd866 a9dc76 78dce8
monokai_soda|Monokai Soda|dark|26292c f6f6ec 72696a f3005f 97e023 dfd561 9c64fe 78dce8 f6f6ec f6f6ec f3005f ffc0b9 fce094 b3f6c0 78dce8
moonfly|Moonfly|dark|080808 c6c6c6 949494 cf87e8 74b2ff c6c684 de935f 36c692 c6c6c6 c6c6c6 cf87e8 ff5d5d e3c78a 8cc85f 74b2ff
neobones_dark|Neobones Dark|dark|0f191f c6d5cf 536977 c6d5cf c6d5cf 939e99 939e99 6e99b2 a7b3ae 5b7e94 6e99b2 de6e7c b77e64 8cc265 6e99b2
neobones_light|Neobones Light|light|e5ede6 202e18 878d88 202e18 202e18 476038 476038 495c4c 364a2a 7b837c 286486 a8334c 944927 3f7a2e 286486
neofusion|Neofusion|dark|06101e 66def9 22536f fd5e3a 35b5ff 35b5ff fa7a61 fd5e3a 66def9 fd5e3a 35b5ff fa7a61 e0af68 8cc265 35b5ff
neomodern_gyokuro_dark|Neomodern Gyokuro Dark|dark|1b1c1d afb0a6 6b6b67 799475 61765e a69e6f d6a9b3 afbfac afb0a6 b08c7d a69e6f e3878a e0af68 8cc265 6cb6e8
neomodern_gyokuro_light|Neomodern Gyokuro Light|light|dbdcde 434435 85856d 4a6a45 61875a 595430 69293c 2f3e2c 434435 785341 69293c cd6d72 8f5e15 3f7a2e 4d5c9c
neomodern_hojicha_dark|Neomodern Hojicha Dark|dark|171614 aea09f 4f4c4c 8a7f76 6e665e b0a582 ab836c 8a879c aea09f 5a6458 6cb6e8 a16666 ab836c 8cc265 6cb6e8
neomodern_hojicha_light|Neomodern Hojicha Light|light|e8e4dd 6c433f c29b9b 7f6956 9a836a 534b31 825b41 675d99 6c433f 76966e 675d99 de7977 825b41 3f7a2e 2f6fb0
neomodern_iceclimber_dark|Neomodern Iceclimber Dark|dark|171719 a0a0af 61616a 8a88d1 87a1e6 90aba0 cfa18c b9b8e3 a0a0af 6e6da7 8a88d1 e1848c cfa18c 8cc265 87a1e6
neomodern_iceclimber_light|Neomodern Iceclimber Light|light|e3e3e4 494984 8a8aaf 544fc5 294c8d 385148 5f4030 2f2a89 494984 7573c1 544fc5 ce6f78 8f5e15 3f7a2e 294c8d
neomodern_moon_dark|Neomodern Moon Dark|dark|151515 a2a2ad 4c4c57 7a8aa6 626e85 777d77 b39066 6d748c a2a2ad 575d70 b39066 dc827b b39066 8cc265 6e7daa
neomodern_moon_light|Neomodern Moon Light|light|e6e6e6 48487e a1a1c0 506689 6781ad 5e795e 6f5532 6778aa 48487e 8191be 506689 ce7670 6f5532 3f7a2e 506689
neomodern_roseprime_dark|Neomodern Rosé Prime Dark|dark|141517 c4b6c5 666068 5f86b0 c4959c c9aa95 a18877 9bbdb8 c4b6c5 9594d4 5f86b0 df8386 e0af68 8cc265 5f86b0
neomodern_roseprime_light|Neomodern Rosé Prime Light|light|e5e6e8 4c314d a580af 446f98 7f3947 533f2f 785c46 2c423f 4c314d 4845bc 446f98 d17075 8f5e15 3f7a2e 446f98
neosolarized|NeoSolarized|dark|002b36 839496 586e75 719e07 268bd2 2aa198 2aa198 b58900 839496 cb4b16 719e07 dc322f b58900 b3f6c0 268bd2
neosolarized2_dark|NeoSolarized 2 Dark|dark|002b36 839496 586e75 dc322f b58900 859900 d33682 b58900 268bd2 839496 b58900 dc322f b58900 b3f6c0 268bd2
neosolarized2_light|NeoSolarized 2 Light|light|fdf6e3 002b36 657b83 dc322f b58900 859900 d33682 b58900 268bd2 002b36 b58900 dc322f b58900 005523 268bd2
neovim_dark|Neovim Dark|dark|14161b e0e2ea 9b9ea4 e0e2ea 8cf8f7 b3f6c0 e0e2ea e0e2ea e0e2ea e0e2ea 8cf8f7 ffc0b9 fce094 b3f6c0 6cb6e8
neovim_light|Neovim Light|light|e0e2ea 14161b 4f5258 14161b 007373 005523 14161b 14161b 14161b 14161b 007373 590008 6b5300 005523 007373
night_owl|Night Owl|dark|021727 d6deeb 637777 c792ea 82aaff ecc48d f78c6c ffcb8b d7dbe0 d6deeb c792ea ef5350 fce094 b3f6c0 82aaff
nightfly|Nightfly|dark|011627 c3ccdc 7c8f8f c792ea 82aaff ecc48d f78c6c 21c7a8 c3ccdc c3ccdc c792ea fc514e e3d18a a1cd5e 82aaff
nightfox|Nightfox|dark|192330 cdcecf 738091 9d79d6 86abdc 81b29a f4a261 dbc074 dfdfe0 aeafb0 9d79d6 c94f6d dbc074 8cc265 86abdc
nord|Nord|dark|2e3440 d8dee9 616e88 81a1c1 88c0d0 a3be8c b48ead 81a1c1 d8dee9 eceff4 81a1c1 bf616a ebcb8b b3f6c0 81a1c1
nordbones|Nordbones|dark|2f3541 ebeef3 737c90 81a1c1 87bfce 9eafc9 8fbcba 5e81ab ebeef3 818eab 81a1c1 c1616a e0af68 8cc265 5e81ab
nordern|Nordern|dark|2e3440 e5e9f0 5c6881 81a1c1 88c0d0 a3be8c b48ead 88c0d0 e5e9f0 81a1c1 81a1c1 bf616a ebcb8b 8cc265 81a1c1
nordfox|Nordfox|dark|2e3440 cdcecf 60728a b48ead 8cafd2 a3be8c c9826b ebcb8b e5e9f0 abb1bb 8cafd2 bf616a ebcb8b 8cc265 8cafd2
nordic|Nordic|dark|242933 c0c8d8 4c566a d08770 88c0d0 a3be8c be9db8 ebcb8b c0c8d8 c0c8d8 88c0d0 c5727a ebcb8b 8cc265 88c0d0
obscure|Obscure|dark|161617 c9c7cd 8b8693 8787bf 6a8cbc 90b99f b882a5 bc9781 c9c7cd b4b1ba 8787bf ffc0b9 bc9781 b3f6c0 6a8cbc
oceanic_next|Oceanic Next|dark|1b2b34 d8dee9 65737e c594c5 6699cc 99c794 f99157 fac863 cdd3de 62b3b2 6699cc ffc0b9 fce094 b3f6c0 6699cc
ofirkai|Ofirkai|dark|1f1f19 f8f8f0 9ca0a4 f92672 66d9ef e6db74 ae81ff a6e22e f8f8f0 ffd121 f92672 ffc0b9 fce094 b3f6c0 66d9ef
oldworld|Old World|dark|161617 c9c7cd 8b8693 aca1cf 92a2d5 90b99f e29eca e6b99d c9c7cd 8b8693 92a2d5 ffc0b9 e6b99d b3f6c0 92a2d5
oldworld_cooler|Old World Cooler|dark|161617 c8c7cd 888693 a1a1cf 92b3d5 90b995 e29edb e6a79d c8c7cd 888693 92b3d5 ffc0b9 e0af68 b3f6c0 92b3d5
oldworld_oled|Old World OLED|dark|000000 c9c7cd 8b8693 aca1cf 92a2d5 90b99f e29eca e6b99d c9c7cd 8b8693 92a2d5 ffc0b9 e6b99d b3f6c0 92a2d5
one_monokai|One Monokai|dark|282c34 abb2bf 676e7b 56b6c2 98c379 e5c07b c678dd 61afef abb2bf e06c75 56b6c2 f75f5f e5c07b b3f6c0 61afef
onedark|One Dark|dark|282c34 abb2bf 7f848e c678dd 61afef 98c379 d19a66 e5c07b e06c75 c678dd c678dd e06c75 e5c07b 98c379 61afef
onedark_cool|One Dark Cool|dark|242b38 a5b0c5 546178 ca72e4 5ab0f6 97ca72 d99a5e ebc275 a5b0c5 7d899f ca72e4 ef5f6b ebc275 97ca72 5ab0f6
onedark_darker|One Dark Darker|dark|1f2329 a0a8b7 535965 bf68d9 4fa6ed 8ebd6b cc9057 e2b86b a0a8b7 7a818e bf68d9 e55561 e2b86b 8ebd6b 4fa6ed
onedark_deep|One Dark Deep|dark|1a212e 93a4c3 455574 c75ae8 41a7fc 8bcd5b dd9046 efbd5d 93a4c3 6c7d9c c75ae8 f65866 efbd5d 8bcd5b 41a7fc
onedark_light|One Dark Light|light|fafafa 383a42 a0a1a7 a626a4 4078f2 50a14f c18401 986801 383a42 818387 a626a4 e45649 c18401 50a14f 4078f2
onedark_warm|One Dark Warm|dark|2c2d30 b1b4b9 646568 c27fd7 68aee8 99bc80 c99a6e dfbe81 b1b4b9 8b8d91 c27fd7 e16d77 dfbe81 99bc80 68aee8
onedark_warmer|One Dark Warmer|dark|232326 a7aab0 5a5b5e bb70d2 57a5e5 8fb573 c49060 dbb671 a7aab0 818387 bb70d2 de5d68 dbb671 8fb573 57a5e5
onedarkpro_dark|One Dark Pro Dark|dark|000000 abb2bf 7f848e d55fde 61afef 89ca78 d19a66 e5c07b ef596f d55fde d55fde ffc0b9 e5c07b 89ca78 61afef
onedarkpro_vivid|One Dark Pro Vivid|dark|282c34 abb2bf 7f848e d55fde 61afef 89ca78 d19a66 e5c07b ef596f d55fde d55fde ffc0b9 e5c07b 89ca78 61afef
onelight|One Light|light|fafafa 6a6a6a 9b9fa6 9a77cf 118dc3 1da912 ee9025 eea825 e05661 9a77cf 9a77cf e05661 eea825 1da912 118dc3
onenord_dark|OneNord Dark|dark|2e3440 c8d0e0 6c7a96 b988b0 81a1c1 a3be8c d08f70 ebcb8b c8d0e0 5e81ac 81a1c1 bf616a ebcb8b 8cc265 81a1c1
onenord_light|OneNord Light|light|f7f8fa 2e3440 646a76 9f4aca 3879c5 48a53d ee5e25 ba793e 2e3440 1b40a6 9f4aca cb4f53 ba793e 48a53d 3879c5
oxocarbon_dark|Oxocarbon Dark|dark|161616 d0d0d0 525252 78a9ff ff7eb6 be95ff 82cfff 78a9ff d0d0d0 3ddbd9 78a9ff ffc0b9 e0af68 b3f6c0 78a9ff
oxocarbon_light|Oxocarbon Light|light|ffffff 37474f 161616 ee5396 673ab7 be95ff ffab91 ee5396 37474f ff7eb6 ee5396 590008 ff6f00 005523 2f6fb0
palenightfall|Palenightfall|dark|252837 a6accd 676e95 d49bfd 82aaff c3e88d f78c6c ffcb6b a6accd 89ddff d49bfd ffc0b9 ffcb6b b3f6c0 82aaff
papercolor_dark|PaperColor Dark|dark|1c1c1c d0d0d0 808080 00afaf d0d0d0 d7af5f ff5faf afd700 e0e2ea 5fafd7 00afaf ffc0b9 d7af5f b3f6c0 00afaf
papercolor_light|PaperColor Light|light|eeeeee 444444 878787 005faf 444444 5f8700 d75f00 d70087 14161b 0087af 005faf af0000 d75f00 005523 005faf
rosebones_dark|Rosebones Dark|dark|1a1825 e1d4d4 69657e 317490 e1d4d4 bc9493 bc9493 dfdef1 cab0af 7d7997 317490 eb7193 f6c074 8cc265 317490
rosebones_light|Rosebones Light|light|fbf6f0 724341 a18e72 286a84 724341 ab6763 ab6763 57527a 935855 9b835d 286a84 935855 ec9d33 3f7a2e 286a84
rosepine_dark|Rosé Pine Dark|dark|191724 e0def4 908caa 31748f ebbcba f6c177 f6c177 9ccfd8 e0def4 908caa 31748f eb6f92 f6c177 8cc265 31748f
rosepine_dawn|Rosé Pine Dawn|light|faf4ed 464261 797593 286983 d7827e ea9d34 ea9d34 56949f 464261 797593 286983 d7827e ea9d34 3f7a2e 286983
rosepine_moon|Rosé Pine Moon|dark|232136 e0def4 908caa 3e8fb0 ea9a97 f6c177 f6c177 9ccfd8 e0def4 908caa 3e8fb0 ea9a97 f6c177 8cc265 3e8fb0
seoulbones_dark|Seoulbones Dark|dark|4b4b4b dddddd 719871 dc8ca3 dfdfc1 abc4db f7e0b3 aeaeae dddddd 9b9b9b dc8ca3 dc8ca3 ffdf9b 8cc265 97bdde
seoulbones_light|Seoulbones Light|light|e2e2e2 555555 628562 ca6284 6c6b20 4a7587 896500 6d4c52 555555 7c7c7c ca6284 ca6284 896500 3f7a2e 4a7587
solarized_autumn_dark|Solarized Autumn Dark|dark|002b36 839496 586e75 859900 268bd2 2aa198 d33682 b58900 839496 cb4b16 859900 dc322f b58900 8cc265 268bd2
solarized_autumn_light|Solarized Autumn Light|light|fdf6e3 657b83 93a1a1 859900 268bd2 2aa198 d33682 b58900 657b83 cb4b16 859900 dc322f b58900 3f7a2e 268bd2
solarized_osaka_dark|Solarized Osaka Dark|dark|001419 9eabac 576d74 849900 268bd3 29a298 29a298 b28500 9eabac c94c16 849900 db302d b28500 8cc265 268bd3
solarized_osaka_light|Solarized Osaka Light|light|fdf6e3 637981 adb7b7 849900 268bd3 29a298 29a298 b28500 637981 c94c16 849900 db302d b28500 3f7a2e 268bd3
solarized_spring_dark|Solarized Spring Dark|dark|002b36 839496 586e75 859900 268bd2 2aa198 6c71c4 b58900 268bd2 586e75 859900 dc322f b58900 8cc265 268bd2
solarized_spring_light|Solarized Spring Light|light|fdf6e3 657b83 93a1a1 859900 268bd2 2aa198 6c71c4 b58900 268bd2 93a1a1 859900 dc322f b58900 3f7a2e 268bd2
solarized_summer_dark|Solarized Summer Dark|dark|002b36 839496 586e75 859900 b58900 2aa198 d33682 dc322f 268bd2 dc322f 859900 dc322f b58900 8cc265 268bd2
solarized_summer_light|Solarized Summer Light|light|fdf6e3 657b83 93a1a1 859900 b58900 2aa198 d33682 dc322f 268bd2 dc322f 859900 dc322f b58900 3f7a2e 268bd2
solarized_winter_dark|Solarized Winter Dark|dark|002b36 839496 586e75 93a1a1 268bd2 2aa198 6c71c4 cb4b16 268bd2 839496 268bd2 dc322f b58900 8cc265 268bd2
solarized_winter_light|Solarized Winter Light|light|fdf6e3 657b83 93a1a1 586e75 268bd2 2aa198 d33682 b58900 268bd2 657b83 268bd2 dc322f b58900 3f7a2e 268bd2
sonokai_andromeda|Sonokai Andromeda|dark|2b2d3a e1e3e4 7e8294 fb617e 9ed06c edc763 bb97ee 6dcae8 e1e3e4 7e8294 9ed06c fb617e edc763 9ed06c 6dcae8
sonokai_atlantis|Sonokai Atlantis|dark|2a2f38 e1e3e4 828a9a ff6578 9dd274 eacb64 ba9cf3 72cce8 e1e3e4 828a9a 9dd274 ff6578 eacb64 9dd274 72cce8
sonokai_default|Sonokai Default|dark|2c2e34 e2e2e3 7f8490 fc5d7c 9ed072 e7c664 b39df3 76cce0 e2e2e3 7f8490 9ed072 fc5d7c e7c664 9ed072 76cce0
sonokai_espresso|Sonokai Espresso|dark|312c2b e4e3e1 90817b f86882 a6cd77 f0c66f 9fa0e1 81d0c9 e4e3e1 90817b a6cd77 f86882 f0c66f a6cd77 9fa0e1
sonokai_maia|Sonokai Maia|dark|273136 e1e2e3 82878b f76c7c 9cd57b e3d367 baa0f8 78cee9 e1e2e3 82878b 9cd57b f76c7c e3d367 9cd57b 78cee9
sonokai_shusia|Sonokai Shusia|dark|2d2a2e e3e1e4 848089 f85e84 9ecd6f e5c463 ab9df2 7accd7 e3e1e4 848089 9ecd6f f85e84 e5c463 9ecd6f 7accd7
srcery|Srcery|dark|121110 fce8c3 917e6b ef2f27 fbb829 98bc37 ff5c8f 68a8e4 fce8c3 917e6b fbb829 ef2f27 fbb829 b3f6c0 68a8e4
synthweave|Synthweave|dark|262335 a2c7e5 848bbd ffe347 3bf4fb f39237 f39237 fe4450 ff7edb ffe347 ffe347 fe4450 ffe347 b3f6c0 3bf4fb
synthweave_aqua|Synthweave Aqua|dark|262335 a2c7e5 848bbd ffe347 7df9ff f39237 f39237 fe4450 ff7edb ffe347 ffe347 fe4450 ffe347 b3f6c0 7df9ff
terafox|Terafox|dark|152528 e6eaea 6d7f8b ad5c7c 73a3b7 7aa4a1 ff8349 fda47f ebebeb cbd9d8 ad5c7c e85c51 ff9664 8cc265 73a3b7
token_dark|Token Dark|dark|262624 c3c0b8 a19c94 f7c699 f4906f 8fb78c 70aead 81a5c4 c3c0b8 a19c94 f7c699 d68585 b99d4a 8cc265 81a5c4
token_flint_dark|Token Flint Dark|dark|272c33 c3c8cc 9aa4ae f8d28a eb9e83 a9b98c a9b98c afb6bc c3c8cc 9aa4ae f8d28a e3888c c5a15a 8cc265 88acc4
token_flint_light|Token Flint Light|light|f5f7f8 283039 5a6571 6b4600 902a03 3d5902 3d5902 46515d 283039 5a6571 6b4600 bf3f50 916103 3d5902 035378
token_light|Token Light|light|faf9f5 323128 6a655d 6d4717 863716 365a33 1d5f5e 315270 323128 6a655d 6d4717 ad5253 7d6a30 3f7a2e 315270
token_meridian_dark|Token Meridian Dark|dark|272724 c9c0b1 a69c91 7cc1dc c69de8 8cbb62 8cbb62 cf9c70 c9c0b1 a69c91 7cc1dc dd8384 c2b040 8cbb62 7cc1dc
token_meridian_light|Token Meridian Light|light|fbf9f4 28323a 6c645b 0048b3 832882 005f2f 095b62 843900 28323a 6c645b 0048b3 ae5158 89661b 005f2f 0048b3
token_temper_dark|Token Temper Dark|dark|272c33 c3c8cc 9aa4ae e7cdff 5cc1b3 5cc1b3 5cc1b3 afb6bc c3c8cc 9aa4ae 5cc1b3 e3888c c5a15a 5cc1b3 6cb6e8
token_temper_light|Token Temper Light|light|f5f7f8 283039 5a6571 683495 005850 005850 005850 46515d 283039 5a6571 683495 bf3f50 8c6312 005850 2f6fb0
token_ultra_dark|Token Ultra Dark|dark|272724 c5c1b8 a39d94 f7c988 ed9574 80b3ac 80b3ac b4afa6 c5c1b8 a39d94 f7c988 dd8384 bf9c53 8cc265 6cb6e8
token_ultra_light|Token Ultra Light|light|fbf9f4 31312b 6b645d 6c4800 893517 1a5a53 1a5a53 565141 31312b 6b645d 6c4800 ae5158 89661b 1a5a53 2f6fb0
tokyobones_dark|Tokyobones Dark|dark|1a1b26 c0caf5 65677d bb9bf7 c0caf5 7592ea 2bc4de 9394aa 98abef 787a94 bb9bf7 f77890 e1b068 8cc265 7ba2f7
tokyobones_light|Tokyobones Light|light|d6d7dc 333a57 7c7e89 5a4a79 333a57 5b6694 176775 484f6b 4a537a 737686 176775 8b4351 8f5e14 3f7a2e 34548c
tokyonight_day|Tokyo Night Day|light|e1e2e7 3760bf 848cb5 7847bd 2e7de9 587539 b15c00 188092 3760bf 6172b0 7847bd c64343 8c6c3e 587539 2e7de9
tokyonight_moon|Tokyo Night Moon|dark|222436 c8d3f5 636da6 fca7ea 82aaff c3e88d ff966c 65bcff c8d3f5 828bb8 fca7ea c53b53 ffc777 c3e88d 65bcff
tokyonight_night|Tokyo Night Night|dark|1a1b26 c0caf5 565f89 9d7cd8 7aa2f7 9ece6a ff9e64 2ac3de c0caf5 a9b1d6 9d7cd8 db4b4b e0af68 9ece6a 7aa2f7
tokyonight_storm|Tokyo Night Storm|dark|24283b c0caf5 565f89 9d7cd8 7aa2f7 9ece6a ff9e64 2ac3de c0caf5 a9b1d6 9d7cd8 db4b4b e0af68 9ece6a 7aa2f7
vague|Vague|dark|141415 cdcdcd 606079 6e94b2 c48282 e8b589 e0a363 9bb4bc cdcdcd cdcdcd 6e94b2 c48282 f3be7c 8cc265 6e94b2
vesper|Vesper|dark|101010 cccccc 7d7d7d a0a0a0 ffcfa8 82d9c2 ffffff ffcfa8 ffffff a0a0a0 82d9c2 ff8080 ffc799 b3f6c0 6cb6e8
vimbones|Vimbones|light|f0f0ca 353535 8c8c7c 156a29 353535 636363 2a6535 5b5b42 505050 85856f 156a29 a8334c 944927 2a6535 286486
vscode_dark|VS Code Dark|dark|1f1f1f d4d4d4 6a9955 569cd6 dcdcaa ce9178 b5cea8 4ec9b0 d4d4d4 d4d4d4 569cd6 f44747 d7ba7d 4ec9b0 569cd6
vscode_light|VS Code Light|light|ffffff 343434 008000 0000ff 795e26 a31515 098658 16825d 343434 343434 0000ff a31515 795e26 098658 267f99
xcode_dark|Xcode Dark|dark|292a30 dfdfe0 7f8c98 ff7ab2 b281eb ff8170 d9c97c dabaff e0e2ea a3b1bf ff7ab2 ffc0b9 fce094 b3f6c0 6cb6e8
xcode_dark_hc|Xcode Dark High Contrast|dark|1f1f24 ffffff 838991 ff85b8 cda1ff ff8a7a d9c668 e5cfff e0e2ea aeb7c0 ff85b8 ffc0b9 fce094 b3f6c0 6cb6e8
xcode_light|Xcode Light|light|ffffff 262626 8a99a6 ad3da4 804fb8 d12f1b 272ad8 4b21b0 14161b 5c6873 ad3da4 590008 6b5300 005523 272ad8
xcode_light_hc|Xcode Light High Contrast|light|ffffff 000000 8a99a6 9c2191 703daa ad1805 272ad8 441ea1 14161b 5c6873 9c2191 590008 6b5300 005523 272ad8
xcode_wwdc|Xcode WWDC|dark|292c36 e7e8eb 7f869e b73999 00aba4 bb383a d28e5d 64dcd4 e0e2ea b3b6c0 b73999 bb383a fce094 b3f6c0 6cb6e8
zenbones_dark|Zenbones Dark|dark|1c1917 b4bdc3 6e6763 b4bdc3 b4bdc3 868c91 868c91 a1938c 979fa4 867a74 6099c0 de6e7c b77e64 8cc265 6099c0
zenbones_light|Zenbones Light|light|f0edec 2c363c 948985 2c363c 2c363c 556570 556570 6a5549 44525b 8e817b 286486 a8334c 944927 3f7a2e 286486
zenburn|Zenburn|dark|3f3f3f dcdccc 7f9f7f f0dfaf efef8f cc9393 8cd0d3 dfdfbf e0e2ea 8f8f8f f0dfaf cc9393 f0dfaf b3f6c0 8cd0d3
zenburned|Zenburned|dark|404040 f0e4cf 848484 dca2a2 f0e4cf baa681 baa681 a8a8a8 d5be95 939393 baa681 dca2a2 baa681 8cc265 6099c0
zenwritten_dark|Zenwritten Dark|dark|191919 bbbbbb 686868 bbbbbb bbbbbb 8b8b8b 8b8b8b 969696 9e9e9e 7c7c7c 6099c0 de6e7c b77e64 8cc265 6099c0
zenwritten_light|Zenwritten Light|light|eeeeee 353535 8b8b8b 353535 353535 636363 636363 735057 505050 848484 286486 a8334c 944927 3f7a2e 286486
zephyr_dark|Zephyr Dark|dark|262a33 bbc2cf 73797e afd700 36d0e0 fab795 c78665 1abc9c f2f2bf 80a0c2 afd700 ffc0b9 f7bb3b b3f6c0 61afef`;
