/* MADINA IT content loader.
   Firestore content/main holds editable texts/prices/whatsapp (window.__MIT).
   The portfolio cards are static HTML in index.html, so Firestore cannot
   remove them; this loader additionally guarantees the MADINA AGRO work
   card always merges in exactly once (data + DOM), whatever Firestore
   or a stale cache contains. */
(function () {
  var AGRO = {
    id: 'agro',
    name: 'MADINA AGRO',
    url: 'https://madina-agro.github.io/',
    description: 'বীজ, সার, ফিশারি ও গরুর খামার—পণ্য খোঁজা, অর্ডারের তালিকা, ফসল ক্যালেন্ডার ও অ্যাডমিন প্যানেলসহ।',
    logo: "data:image/webp;base64,UklGRmYvAABXRUJQVlA4IFovAACwsQCdASqAAskAPj0ejEQiIaETGd0EIAPEsaXVuat+KZ5xy5UpgOhwFv9F+SXi6fr8d/dv16/Mn5kOUe0vzn4K/snKnmq9ofhD8d/X/x/+av/Q/33tD/T//H9wv9IP9L/d/87+vnxoetX92fUJ+uH7R+7F/t/1L95H+W/1HsD/1j+s//H1xvZj9BH94PTS/cT4Tv6z/xv289mz/y9nB0a/XH+wfkj4U/2r+8ftn4nPqH8F+Sf9n/8/RciZfHvsT+N/sn7ZfnD94P6b/e+FfyU1Bfxr+Uf238uP7Z+0HJbzVeoL7B/Tf9T/eP3l/vvxHfSf8/0T+vX+39wD+kf1L/R/nD65/h9+Zfr38Af8u/un/u/zPu1f2v/0/2noJ/RP8j/4/9L8Bv82/sX/G/w/5U+Dj95/ZvI6Qb9PXLKbBRx4qUppzwnq4ifSOuA2qDD7rIJMThDLxykAmlSdGFsJeG8NRvxak6M+YnrzKFRs3i/9Rh0+L9KgdjcpngqmbF5v/EU6wpnjuUyR8IG+0v4ywsYSRh/2FQquj3FzUugUfL/5GGb/AMB8ho9BjNY3KZ47lM8dymeO5TO2jk1rvpDjRzhmPqr25JeEZ//uJD6dpm6OMvyp+BdQk8AjPN/5OZjpcbc/XwxmsblM8dymeO5TPHcplNECZqP+RsLbhjwfKeBRvc00ixjtrVB3Q6EQWBpV1/6b+r8uEh7uuHCK5MQtO+NTVWrBfsTt078vHFa6I1DeH90lMvssK/vcZceAOFhoT1v8D9cFzrsnpj3xdiHa+7U3g5kmpg8QKnw9MClrQArgdgFrjpBktMN2TTvoIABqedxdrqNKC0psAn09g1kIPR4tCZyTbc+h/cYsWN1ne0tEQT7OVfyNqk1EgDyXH9Z8OuJQhvM69e9Jhvdp5FR73lVgTBUcOPaopJyelfmBISVgCaHeb8Xp7wh7S9OrEe4tIt9oQKoRXsFu+Oz6dNfOhVsY2pQB0SZ4AHS0yA5DwCQbnCRm4C7VKbqjohevomC8QN5e9o4a2lX7kTCLqHN3udGQiAH6mk4LJTf+65QUgQ011LxBBf5hgfk5+16sw4BP5aMf2lf6/S8XIqrLG+GimDOeO9cK4oDrMZ6NyfSGATmZRQR3rIwnfOLzQlddjPNLyOJqG7SCBbIjW15i5NV6TX5qtd7pBJ+VHbKCaWzMnE6r4ybdF+uDa5T9aI8NAloTuTkT7TRzgVi7IkB80rPL9ZrgqOSXCQanfv3/zAsFWxMNVRCSldV8LTwoiC9fmtxhFVRLt8NxFVC582+qTRxbx9UqNKY0y7pvg9RwtpX+GpTLgdY2VpVGBrMGPOj1NHHQy5D/t5ME2Of87H7MqcTEOWBNJuEssvdL9e4KYS2bFdKk2f9g/p1RcqS8MZsjqdm9cZC3+5naWwKx6dp/yCDbnqUS8utGPG+S5F0ggwu9HwE1iiT2pkGiod1bOLMdk5uknC554vzrFItM3jRXLB3Bv+AuV8GDADLWwLvIpnCEctntVOPJXdN2LBHWmnBt35hhR8UNcofEUwXvSLhbIwU/IujxB83YmtlEGh5DJFKexO3IZD//2k//+Wk9OhUsvr6xd06bIcpzJ0C2U0zm/9SrZLtku8CaWIraSrsAryUq0c7esObZKHukyAgqy0jEPPgRH3EkVAj7FdPiKZTFpmdnOV93deOW2osMo1r8JSG1NLADTo3Y3eI1vlY52v08phcqnX//kU3Ppp0e/7qVoAKZTGblsjKMUymM1jcpnjs6HCiUt2iinJZlr1w7rq/NJnEvh28d6wjpmuUPiKZTGaxuUzx3KZ46negdWAB99JFGRFlq0EOlL2w/EfryYeKsJArXZ0E0NGe/DS1/I8gH1GZF91VIkRFPqzzvw4izxEWdFtWdnWJ3qb17AAD+5+3tAAntKEcoNDyvGyNTCnyFKbQuqP/tUCcVB8fXqKk/zg/i0Jmoie5JwEop/ObfyBLntCnjw61rt4F/ssZsy8oCjZgLSHinb7OtlivVx7F5AHfJR6iluZKm7RnTcOyGKlJHogrRm0atZadUAbEhoBiUR/0SqPaKG3y6Wk7irBu8wj4870vuTdu2MJaX2j4byww5MxRe3lOVK9TMlnPjCjlFbUSALk7KoEJUdhGNxP15SLPCJvAiNcGDQA7bripjnl6IsWavRFizM55DIZHroLPbYiuXRLbI9t8ckMJScSw4hXpaurj2dqnO9pbLKFg874xkyAj6fGDNTdyNRQATL2W/StAUp9NBE4MAXP2ocAqpB6exYJZdZNWGOpO3A1zeYMJyPBjR28AWl2nNhpgAPgx+tn3BgADvNIAFmgAFBM7pNFWMBeg8EPMGXRUXdUdlkitncrWNzPai16ihFLCG9Tfsvml5BWWrnzYR9z2sdbDtjZs4STum8pJtMfc+FCtAgj0tmfmlFSBv2kxitEI61SB9w6rPInaJ9Cst2kX14MCBRIfitr8C1g+1fdavOXrm5Q7FMAsS827AFX+s8WNOD9a094t1fqkQi80e0KNKfqmoFxwm1ec1qmOu/Oqznlx1VuXuuricOLyJVChvzVJ0AFcm/W3tR/FTWACMGmAIZ0uvzKAl5WSohZBDV4zu9kB7yW/t7dr+lkwvR9BMJQlPgdBul3ddU430laD2olr/TCgxQTKU0XnsQjj666CK5pL94pkSZpstIRq0jWOyQzEtP4/qlp6kowk4ejW8Ga+ZzmFLwVazgzO4lKGuI2U5bNQAXnG/am4pDr/5zZsvqKWzbtohGUbuK3aCoNosbsmuAdAEqZmkS4x+Egd5jtBKE4/hnY1tBhsn7RXVHxVnC8yj1PFVhxmHsyU7IDT5Coj+l7s9QDg91pP1JXfRcdJ9MpaFU0aT+DLcxa09gUZ9M5rWQMcBNmiPX1SFahImbvcw5uRVxoBAaOr7l3q48CD9u+bLR3iAxbgaoMwBsQr8FouaMKW//KBxg6ROlpb7jh2qs+A0t+tIugAAAAAXp5kQZVhXFO1D6qY7O/fxWibS2ahce9u8jK8u7wff0xTXuUYlBzpYIfR4AfhdMErHsxOOnV3wQH9JhIYpnboVqU1tM8vnbDXV6vHPQN6thPp3YrsCA1l7ozH+wK6SV1u6itzbqAASUXvtcCpsSV5BJxXGwEnjwGujrhnM28TAUDEkMuxpDcO+Eb9Zfpj42OookYfx+xxGSjsDmdGn9vKM2tblfNNTw3QlXw0pLZlL3gpPTWukcg7HbTpBOtqspDZcKoZiXcFPLY7ef29cWHTt6RvXBxYv2guGYtJzLk5SQ4QV/5P9a109I/19vD3n3y6SK2+PnFeSoO9T4imJmdOXemaB+RGk7yxKcEEprIyaca29r5JtOVPPMb54LYHbBodys4VrkJTm8gpHZ3OaNT7IM9hACvd6D5vHihJJlj4mxosVOXelTbXxftV35tG3+KoCza1GNeTbadHkiNAiMoJL37ekGIsOdZRuSn2Wd1iIeppJXs+2nq4Cz6uKNX03EAnYRpDljChWLGU1Rs7+OnwYxWd5G9adqgG3s6NKoVfS9FykEMr4Rv3rWbMNdHyK+LkpuUZ8h7Y//GAC/iaQY+8KOfHnBoX2yzMoNTzYYZPOIWHrZTdqgppz8tJPB/bEYtGH0Zw/VxEldyAexPvWwgjbcz3DbhnrDyuw0L9/N0FASb/y0iUDMiYu08FMIFCbY/6W5Ivf0pOgf4nKUDjz/n2caLKQzwKjABcQxT7q4E33cEI3ckdRQBm1ky2bSh3OQvHZ5voAjunLHxBSv7XPm/26bW2Y69Qpm/7Sl6WU5AV5qckYOT+xMBnPbt0B8LY3lR4WAgeMLLRmiZ0AsVf5qZ7NvEwfw0wuhnjx0AAAAAmWR92sXkoZxpn+ukkFQBmnbJX+v8ob8SUVg+Yz4pLfOYhocVty/9Me+gh8P2KQYazndsGf3B580uBgfNUjyPZwFlHln0Q8bfFiypuJzYmqIcmYN9KLKYVXVnY5ApXZUSBN0Ho7WQX+MR6kmys1dxsEj5CP1HhPg3barNi0slmDN49Qok79aOUVPwmgc4FrX8flbpFQKiC7lNhLt6wmHGIEN5nr12xGfUOjcnxOO9EdlIDTfXOzYGlmhsBr35jD+RePdfWVoC/jh/sujtMAFsPuy0blYvWBTS65beUz4x+EQZ/j9f4scTu+p6kW+hPWEy4b74LKYLQ3hVzzkMYIlzKP46WVVjXAkAQ/qsodZ5Wcry7XmYe2TJ31PqMfl9Zmm0usztYoqD1ekniQtcBGMVIiZyMm4bG/8pvTLrEKo2fSoZjD92wJPf7t3azECNLfmDuYh2nIpgz8DwazpcUdmZF8LwIii++HQVMewC8+gtm3t5ee8BQ2ihOaevCCr9NwyJaxVwEARZMOk5LW0Bv3PPjTRHMJ7G89LLdobQjRpqEkwnKnNB1GciG4ea2f7weZtTCB4uy+0hQO/9oFtFAsGBf4iCkplR9ZfTRtyUrbBT/i00gBvpBN/y9yYvH1OroFeGyajHI0FO3iX+DUE1Xwcp9hueN+nw97Ba93/B3oliDVHtGbx4+yGYb81Y5umWOJbNr9387ghbJjDBkGqzqYQ52Z1oal+AeJ77CtuPm/kmqlf2sOm+yfYvgwRsWy+xASCcy4jgnw2gPiM4CTrVfb2JHJvzzdMNB8pmef6qOBi7POzB/9VWddZ1s7Tz4TQZ9SEBFt1gXpU6aAtp4AP/TaCGUE+mcbn/JY6LbkC0QU0hvTa+C2e330uSEtM2uGNi2WXWbvPrRXV3Erzh8SrBt2v0SwWRCpLHNhcXrELgbcqteoIlcZ4nJEkGuVH3iGAdpnYqhxfvjMo9I+MzlsXgRsvg782yvbZU+C+2kyidpODRX3IxeUVSSE8hJVT44tKzMBfX+Q46pgTOij6cs1k7fx0JcF7Q8vonav4A8gh7Od/1OBX4XcPldF2//3HnQ/hqhP2wwwXiTkE0Ncxx6+ndqbNf/JfP/VDfeJKJ1sKSG+fvVAfDTktfO1ugOoYHesBjEEKnREBUCGVZg8n/xfFG218xOturYcmtXDMllEm1OzB67PomO980FEqZNDnpH/Kj9gfUPceTjEeqbgeA7W/Fp0FsMU0nPUjy5GcVnAFftT33ZhGtNp11DWiUezLkdrY2cGVP2wl4bxB1vO/yIp1Xk9JMGt+R1wuS4lwE/CoiUCTE1myzXCS12kRHGA+gUIWcs1iRS01R6hhGNcCwpcvkukCZNxc+a4uewu0fG11uAwobOiqgxhceeH3/PXjXznQ818WrrE7AlGbbYPkSYR/75x2Wtmz7tivHgRzJYiVj62zXM4sNgf7Hb2OcW8AVJ3i2tB31XhhX35kFrdRuj8ZBYAPTNcsSyJL/jN8qqv/wyXzhg+j570Vdh4UREJ7y9ZCqU0xvow64SKlyIGAyx6wxotAFczXHQS4ad9GI0KycK8RNBaeTclro37OfzHItcFnwgc3ZMs1t63B34+RQf37XKRcz2wjeI26dvriOgeF9NI7x0QcCr7JeRZV2GQULdELdueO39lVWFk1Q8ne93897E0CkWVlTXMFFpBYu5F/zad29F28wick5z39xPYJX2Eg9pa/n9gHJIWVjoJS9liDG/VPXWM++fQnjJzhfVWpRnLu2kjMNiGhDLjTdYwoDGxtBS21A29Q+8Mcn3Ogykh8bvQXUgsuDJoigC7IdWRHF5QdYjhl9tivjvTLhz+dBzVET8NPzshCZDzuTO+eBz0E5ZlFMnO31RuS2PRofvwSxZqMVwYj0LVZpB9DZvLGDByh00BixcLCYXXADsP/+mote5uCqSZhH84uO5TUvytj/2UeZY0G6fdg4AflFFDlTz1P/gWev8eRWchTQ3loyhZZ7MoS6jWPEXK+lLFvBJ27wAa8RE3sGsWgbS3JhWph3SdxOGO5wt92ZqY5+TebVIlEb5lmqHWuiBAk+27Tedee55t+Zya0t07v3QcYbnbuEj3sKMgQLsoZVgyqUECXy2V0mB+NDAhg/AmkvNcoNDNvph4Zm+77UFn9CvQoV+ghuCMwY+rgjhvLxcAFrnA/q/DmojpxNgdm89wtTSm0Rl5xN7EvJ5jbezybMb86MF+WBkz3TPTmwyEx6DGZEcOEpTrtL/6c5zcPRxJiWUC8xrNG075TBe2K2F7/lw3EkREfCWct62ZSGYapzHCFPR6Zh7wCaWUP8oZp7EukkYsjRsELGAK3KR+6DnfizLtpkeOr9YbB3RTlhlRSMaQ+nqVRkjOk/RqOOmhgGw7RM1bhPrCo24mtrb6xJIt1bIvX8vdMS2hTNlGmIOLQGa52kJZ54/+Fl2j8Ddy8UnS4ucv6O81sEElolwlJA3MlK8d+MMb4ax50QGhl8quGQdXWltTz5xUmzshEVkvGxBxzbgdrsJjVMNF5IuW0oisgbclN8P7gZnqSa3qbq76mGylEzVm1QIl7fkkm/WX/QXeoZNZdvFaC8IWZen2/0izIXjdwKCdzAfwfNJ8Qxv/N8WKCRtZZL/8K14z45+hDA8RwhFGqIESrhJZ5XW5HQc0byLDEVmYskItWcbBsSHj1BjkgaYPQPKfnS3pdSrCtQk3URdou2T/X/1BG5VOjBOvJBBfCC6JXwo8/1hUhecruHZNzW2jilmyYpdaCirL5/z1bgXCGnf4KRC9ARIMWHr2fwwabJxWflUnkrMbGc/TceKDD4j2XlPtjYkGAOSYlW+X8jwF6xnpIt9HhiitWNGDHcIYekcZyzUU03cJFeGd6fIAbkOvuXvgIG4K4ny5v+pLZaSIbP2r8xb9OQIwLQ4QlhLiSyarRUbNrr7FymvaTKKASs59BA5NWBgWVaZxRm7PVAT/9RoS2kW8PW81NF1x+pSJpzWq79F/ICpLHBHWI+UDYMRVs+qPiu72R9gVGe0GHY0ajwYWzVN8Hlf+4WLMlcvULcyHKmbSJ/NxcXbGOLKHx7x0GrKkwvn1HWyouxb7KLXbwkIX/5h2q6gm9Y67OfM8hJ/ol2Hrg10t1SsSx8UNyRTZE2LKA28DOO7PG9jeYJd2KroWODj+S4Xl2CDUrbd1BK9rdiXTrFdZXR3Xj4B2O6UNHUZysSm9bECFkxCliKrbmBl8cokoKS0Ymx53y6+cE/cmZ+s/4nPCuOhq8tc+FsYY2xGb7LQ+wSpsb1KtviJ2fUsbNdd5YN5yXZX06IlVJv48/WIwdaERj7ZEjGrZh20Ev2BzxLwymnYa/uPYZKAw4OqRvg+0hLA/IkbEyE637ocbM38XPLM83D4bsQwymfgkChvSLLwxBuOVuWLaWvtyPd3omcgDhZWfJPfYzcmX3BEvlAJwU+6VOvN2vZfoCwRsfm0caws8TzvhQz9wLt41tKkcMsQTxA/wfWGb8YEM35CjJBd0kFp+ur9hYLbYpAeeJFiYdcpafX3nDYCMUscMXT6dnKiwJsFxiHXIdXd/sOSbBOYXYp8X3bu5j7/2IpXXF/bLBBUtHZaR+3ZXEeIuiYJVG+qFmuyMJVkMjTam3X3ZImKNL16lMJpoJ67avmpNexoV1EHiIhUX0XGrAIfvg/zhgbRsnzhBZ3lrK9smPJPt67+MUdEWceneUlisfw+u/prKTKZFeDqg0XSB2uPZQyXT40o3Sv1dRiXdvPJuDik1i57J17Xs+4CngAyqvL5M3XkAdej+91K/TK1QYtbXFF30gDc9+QwTY4YoL0/LL3L8t4DLSYJtfv/R6YkhtsfxdL/h6Su2MIboC5YWiQ/6TyL3J/53q+BgA+408EwG74GiCHzVsRG78WYCnDCaOTbWNK8hqCWaYfNNYy3CuHO4q95Sjzc/yQm5fLX7ktcPmagAWtM0WgazTo5UWoRN+fM/c4QQiwX1JSRCgLnqLffUx1QpKrvXM92OTiFpKerA+tRccG1v4QwHa33qWxuU8Gi29bAy0+4JCf4dOtnDyFreEpDSoWjsnlyzuS3Y4hoR/ggCD6AT/lU35cN2dQ5LL1kc+RcDazTEAiuk5ScChutzUzslvMYrSxGgDHwmUi+JUsV9womzpdjhaSoGu4qm9ATVJdM9oHUqxNefPnvqxISIbu6oClFv1dArruGAsocDzYIdEXLNgpkLntQKM4gE9H7fIYaC59TbIzkPnUqYzMoF7XR/0AZmIATOcgnXDO5ur75m1H4eDNjFxdaHrOa36+kJGz8RVpN9Lq9ZJEGMgLeceCXdclG10yO5sahZiEkbjIALzf/nDCg5rS15Wpk4v+2m+n8Ev47hpz3sJz4VHACwwrc2uUNv0ijCHXgHwep9HcOJuGU80xIXSdPOryiO3gXJeKH9bRUElIJuxzLgaMbXTJasMslB8i6qO73D6cV9OPL2knHbEfPP3+bSXiYXgieBU+SGPqayWiKXCuiRSASFOzwJRIsV3WdOZJ024ZjYvBGw198TYWIgQOobE7gaA/piM0aWpj/829SA6r95M5gxycLad2Cs6VoKHQ3YUx0K0N0eSSO7UJjtE/nKdMDTdkBVYx+07Ro8OH5zZmIPWtOQ4uFQECBb3GKtUtSSt+7SYDX7IQQ9BdwOLuWk9ft0IZhi4uF7TlCtilXzOf855Jw8oDpB62fBUyL8hPZbCJ8G9uam4180ll1Ai3cavI9CyokS3ZBsLhNdddVR/nm+Udh02Ud55lKCeYD3YkRY4LLb9VhVcKCe5OOA6sLcAGinFyIpDiFgpPagv1PIySVYNLn0uJ8+MV1w4+9JrRwMlxvr947hqadiY88kMSbWWPrbTllCIPgsLG0i7jLEoPXUVtPrZ8MyAUxlYZ85tT1aeEC2pA+1/pw7A893myBUHXxEmVqGnkJ10V3/FBHd+r7V4/AabHocZhypMaZM8mQrBTUoIOAKMBXc6rXquLJbVi20e3WuG69+cyCIHDtxKnjVi3jwJOFRUE5+Op/+hzBQ8sKZG3j/pApnsDyiptUgSqnhiYBANMzz8CoMjLWIugR996jPdzV+8qDMl2dByLhZvQ0qoEpFK63nVolB4M8Uc/A3+AVxL9/wiZAxyyEGEjsq6TQZ5mb0IBCgrS7Mr9EiCvF3D6opOP0r7qR/OCMCcu1BKKJDjyKAcdYGx+RjVb1L+IAzUhJj0Nx3PgrP0UkcjVuOSDKp9Ic6aYr92oJaWoSDpc9QOgv9GzY/d+3u3GfyVmRy9JF4YJd9eH8mD+6TtNGQ6Juq+8KyKAwDuG2Opvu5ABl+roVHaXeoqbikVKTGUscbqCmYOoIhWIn0bUT5q4kF/JDrcq8b9txF02oaWJCoV93cXWs9EJpGRL5k1aNvi+XPaqTeemy/D64WV1eUpIefgDQTA8xj33EClYdTsQz7uw1fM3A4HwuC0MkkovckYBPg2FQ9hTlnH8rXRHGdhkwwoyR5E3eV3LOwTVKmPGlnNqePIFnf6PFJ7vCSPdLS4898QVVqs1o1px4Jnc732KymP6FxiqARav1+fPjLr72n4LEbEmkltxs3plk1Zfxko6YKCnxfcEO3IEvQ1X5JC8UjdrAVZr/fbhcVs4i8uGjWj5amPKtofvIBahVmxwLqkuqZnjd/ZqBD6KpDYqbjEJ4VJuSfXWHl2ghMJddelZZOee8r9k2DqRmIpGrEqLz06pZHfHqhhQttkU8MamChW0YlhY3hlZ45Ku0xfNpYGWgOqyZq5f8XuinqcNqBI2cNNPyDglPZ71+b6DXGWux4qU4vr+YntMs0+R5cj1QnIBpcUXZ5J8UeuzW8x2dCFLWLMlMNvqRykXDsGxy1pS1UMUkq5V6XAlLe9ChsfdOd9dYiWDPPZlhMnwOQIgLVRNX3S+Xuk/xnUCv/tXbyETm7iF/GPjsFWmwvsTSij4P6IKJCpFdBKqqgyiLaDiz0thiG1lt/zplzn9R5EhzkeGGMKUoP7a1Hu9sqLVkwEvcqQ4V/ultO8urqfDl3NG6eGq6CShmIBwCttOQkpIRQQ/I51h0hA92tQij+1yTzxESsllyE0m11dza32lcbz6ftK2s4AKd/LrRzRnSzGcxyA7cMmKZjjvEcDoogJ9ILS2YZzaWyD+xTJU9is1KoV93lhMA5c+8MTOEOq6owVJM91l7Cmi0P/vtsDAJhg1dnJGS116jEp7pgK21Ff5h04LSyKTW11r3AFyFlf9qgXne4sOycwCnyxwD88Lq7g+LIPfZFqvKQtzw8aOBrIexNLfagKnow6zvvr5XApqobYs92bfRU+iLYd44YzKPbgo7Bdyguz9+ObUDDApADW4jtqhDQIKjhx1z/h4mMz4HUGmjoa4trSH/JuDvuGmQ0ZYo0ndVP3gm2sxNHt7sEg6xu/o0Qr6zEUeIAgK+D7Fn8SAeQA3h042yhMVNjm94jnPB5b7ieE0DG4u/6itzlDksP7CXF17eekxJR5qlk5dbPikhuMRuGmW4hQqvzp4bSrmhxZckj9eyHssHxJauZXuxJbdM4DMll9wWpBcmpsK679Czu0W2AloS0vE5bFFRZvhEFD1jbxMRD2x2d5ptV9cwmH64YYdUT+f+75UKFeDJ4NAePVg8KjgDdtkjpjFVS3kCIKISyuba1D7glshOI86wroQ+Qg44VFKdbT7s4X4PaVk4KKugbMmLHqQD7/UcX4PCLY4WIGVKLUqrnVi2+ALb2L5GifYKYRU8BVu9+A09MWgTiPfj1EvO4bMj9hkeUsKZnVBs3pu04TQ7bQUukj1/RPOggBMnKVmMDOCarDUZ9bBi+SWGHdCALy1bAj4mTSXXY7s+L6OKjDobsWHF2iHc46RR0CnLToc5vbtQGC1COml5hfcUeaADqIvOiYYMDUa3fCXKF+i02ce2Dn0ZbsytqB8+/Eg3G+yvlIKFpo0W1oNY2xYTy3iNByKZQZATNjlQgC8gPkEfUABiy90IIY/8ZPeB9uv/O/u8AOsXf3BDtHG2fphnqcdIt3weP9oyLtGym2tWRKcGkSEd/B5wxDXsH8isgqDCnIfBH7sHfONnwrT92z0MNDWFWr5Mcrn8RQr/wuVMceCpnGCyuWuGQPR/sYsQa0BkEo+mI+2L5GUK9/zX32vYyxj7QYa0aVZ6NGbhLxLtAA7YIAAAAAC1RpK/RCWvG8lplEQMfPVa1upjAvcpMqBiCBqoWIU2sZv2YIgkUarknF8sv2t7O65jo2Yf909XiCG//A7MfgwuN47CHDe3YS4uZFaowUs7e2fGBni1JUFrqp+7VApcX9+8xWHrl+g8YwT4ciTfiVkwYxDyeBgh5iNxQxfe2x5V8LRhPEO3JeoCxz5qHL9fhmpQ83hw51w7cYCVokqN+aKtSAZn6DsZW/gCqq2phcPvmX/V9Lv4WOyOgD7C5cOqBXEeDBpo6cNZypFamxYOn5tNxDiemjfwWOLYP52HCnWJJtw5U5xLZeKZmdaENdgG3ogpLHpTHxwtC3KSinqMTM+uPNfKE/GsQnSiljiL+FVEl+JXt+ZkyyusANlaVuKhXRLtW7s1rHvSZzopiEJE2I4JvKy/hFd4pAAp19/vzZMIi7UNbA0+rdnT1C4Yq07or0KEIUnoQspuwVczFnBbjkuhq7wl1Wv/N2OZIV51pb03Nex/pBWehf/wihacTCxMEilvcmT9cHUfbhSR62HJ1EtRdo6VhUixko6VJ4EA5Gu3EXG9pymfxvF7RsUff0qq4BA9gDakHCzQM8i43N8R9ea7BzAYPrZWFsCETt/xi6kBoXH3wTJU+h/883SFjEIAEdlv8Yd6ZdgbaPL6mAocqUnw+834Jh/HrfDtxA7JFfHvOvA+omv15P/3jhO4uen7HMEeDlBuyd2xatqF9YFMFubxtmeNM9otyMdQFthzriJq8J7I6eNSKv3hsLMrY+ttJWyIT0KeYea8dDIG7/5IhL7glq5I4wHMtfl0L1No8X+PPqOe5TIXc+LPNKSS4wUANZkjEb4/bM1F+WEU7G+zy/4B6hZ0dgLaNGk/4q4xTRvhGROETBP6naNnCPvPojGJBeIlq21oIjT/Stm51XgFOjayrT5Yhezh+FO+JB7X+fqe3epn44Cxn7/18MJdIWaiJZZy+R8IrvARNZF2mNFLIgp4z74ThzVWlo5hAR9iZlj2kJg3DevOI7yd2NaMCRnDLgudPte/jgqu8s01CxlPuR1ALxf1xX/FKcv0y774bWIgfATz+amPS1gdxXClYsp2l7qzQW3fzaWGR7kH0zF9GWQ9a1gWj1BwNo/QZ6f8AXpGfcu8BA+Wiaya5ROsWAstNqwjVDI3llPSXTYxATHTSWpnRd5rKU8GoW1dgh8C0eMk8eGj58mu/PU0Ot2l+r+g0I7/hhrfNNaILDPzBqaY7u2yASb51PKnFeZCwgbeuKq45hvYTfxbhg9PY4KQYkPNMTNwBEN28zytc4LgyY1iIZBwCcUO/ZD+Vf3hnAXgfkaEF+42nBUVY0KpadZgaJcaui5zr+QC0sNBcfULT0eCpDplQpCi4nifyq8fQ2JdIqxzx2XkieZ+hYdMKNjmtjE9b8+B+9YFv8YxuKt1w4+RMcenF+zLH7Rl9BcV3MnXE6G1hJ95korqo93GmNkKSCvvQM4CSwb7wr2T8QzoVLjjEXFlM9hdzkLeL44Y5wUYOWV0SwIU/87PFHJRpzIIXQF5bW1RK3do/Jrpt9TEV2Zc+EY9tkIsoyNmJLgC83yRMBzl6P4tKchkEvYwtqqHtq5P7U9xZKeDfqaO7893sf/jKrED/4Zm8R7PPMRMg01h8v/EpPakfoTMyJ0tcVBMZ27d0IaxDlQ8hFCxPQGMJqvrU5sI3MaAJ44qZLrdzgbWHbD5gls9VWfJQl3URx+8Y1vwab4EFt1VivcLhr/J0UzEDlwu/NXtTbwHO71p7Jmp5DSB718Qh7matIYPGwUYYf/mhGLqQfBc8s8T0ZCukot0dKeCggwWxPQ8+AT9MgOQu4zp6j81qXBfU3MUdc8WGQyIGCE6UcYLUt5vSRPyDwZ4+9g+gpEo7Lx2666LxyNVT7kohuavNsJZMRl7con/tq4o2oqRdBnhI/JybI+zg8TaRJHORvyY+/+K0hoZbqK6moU1kxIy+vz1o2aTo5MPFZkq3lilvNwlqqy9ObCsSRfRy/SCr6y29P71cpSSf9OHl/eKbiHRd9CKx8k2Uu3TlurRTqQBZxfHDUADDpC5HwPiyum7GP9cO7XXLbH3A3BlpmDV2OT04JgdeAFppP3tm3YPrmowhJt6incWlJzPpsV7n1zwelxJjk4Ovshvohy7YU/DVbZF/eb2zEFvw8evZKR63VWfvBSzrS4Oaw4j+udu8ULDFn3dtl/lFfQPdwtto7ekwUzQ7hvf4cF7hCKtr4/pe9mYTi2m8BK+OuHAqW/x1ZPUCYE38qu/mgycWLVW97/aiRCkXyvywn+ravhMTWBS4An8lfGhRxXZGU/uExDtD1oKfascFuz9mtKak83c2TA8k1xuA4P8YalOan1VCXtW/zzchifcsb1od4BSYAuCk45QuVbzdeN8K/7vipZuxOswsqrKSnkXfrMkWEY0EruCzGHMY23/buZF9fbCcie7k9Ed2hT12jNpz2iuraQ+biXiBnKsN7CqbdLSWFTftMGzxgQcUrqjfM7OYjJ3h+9nEYCzjrP8AnBw74gq2n+0dbsEGDs3rwnNNTlnTwYvp4vwKf/BTL+wvoUfeaiLrRa9EFyTWxDxxgbLIdQMmPgLrkb1t5cbZnLik37XnB0Wn9GgVxSEJCLfynttEdpdBd3Us3EUo0LJu+4TnXtI/r+DipKZC7PRzirIkB1fKrPfCXr8yPFJWmlC3TMXx493qJxgPQneDUiADp9vaAuJoOBEucoAOan296+BMB5LD38ypU6iEWFanJR0y/Myrj1dh2Ctdsg6E8+wqPZ4wlh8BppbLTF4EVPv7YNt296wUC+zR6tV7kqpmvx4+5T5CmdS9eheobzSioy7d2rD8IHQf2FHUBFcL53KBj2U4ov6WGKTxcqbJv4U4zuEgZaVs7ujZLOV7KlImcdWPQi47gN3y84KC4immCNjZrlBQcUoiXNchVvzcA3gUcFRDMRJL5MCZaMD9YU/ykWY8l0mOb/a4GKIVBqrXkCnDC/708iNlPmlXdkZCYBxQA3cJRulUm0EftqcrmKqYlRSGsJCiAME1fqv4lvyqdw2Tj7y8k+xv+J01X0LgXpd9p9NAyakPm1l8xiCPqusI1A7hCbBUp9mr3Ut7tjRUT/X6O6p57lkpdIo0HoJikVo0ZV6WsYEFbteCe6CLHrKKi2ldjY6gw05UfVS8LiE1vGMGDm1xPBI/rklXOPxfsAzTXDwrtWTOWHOQGyXDzkkbajfIifn45LYRot4Z0CLLeYERGJXawDZLZplTIlwoSqtNQ+6738H234KsXBUmV1POq+HvpT69i1/YNU4XiX8Ve/oLeqLTK2ZZef9V5qrGZa7PqyNto+JCsYK1njB35DKewf69Qc4t1RgcmY+6I//fFjfs3bdL6Qz39eJ9sP2G70JL6F85U/JA7/HJJrcoEOher9GxaMgaTG1taIlnY9iy6TOvL0sXhI5WytUXtEAQIFwbL+efpI74hWzi4EhA3JpxZ5NZJ+5AFuALoJdN8TXYaoBePtPEGCKEhj52G8wTegVhPerg2eTXWc9+wLLwJ1qEdQMQBctXgLZZNAIInPeYL18lB3GKwZGwRakLjDZuPWEMBY70uAOP4DYIg+kTAPqu5G+lnwgU/n4ZG9cj/YfZ23DsWGGuwqkUZlHBmFIErvpvfrzedhfb3G1IhkqKqhm8AI+9fqSxqYWoZKYp/W3dg/AOrroweYVh74ABAo1MU7RsbMqGtlwnlUbyB8PoB7C7CEQB+E1qaayVbCtfHmVWHKT0U4jiMBzFISuopRM91V+pb0MFLIPSNVUluUAOlq8fw8Y4tIavJghHGWK2ml2Ri9otw6ElHX3iX/eqbMWpMachaXnkzKOFnLN60fUHgCmWxG4gN5gtp5RJvX2WIs09bO2i+BMhEbuvi/xazqUM6CgugQm+PDkM3C9ridrB3nasWgCYF7J8qD/so4qUMrEN44TOs/+ZaenJyevv8bqPOaIoSQbhzEVecrnGxqFJl2TadRYVV2n7weAAoypKXW21Sbgpw8EAisfXSKYnM1tgLFhcIO+xgkqU6mV2DNpTFh5XJtbUOsDTsg10HCLuXDm1Jg9sEg+WnYKHiDV/repRMHcTlmqeDTDhCXx+KFVVYri83fbgNteNzrXaGjqd+oJGZWE+P1SmZ8mNzUMKzfP94u96eFJP5oUOqndbSCcEd+ImZ0NOKfsBw0ipyTH0JPGnkuvpJG4SQ2vq6sZLy7eb+RAgfQYdacnfrxQlZE9NrlMcyy9QQuBHG8PPHDnhdiZ338uWoqvp42jpjBOS920Hx9fDOfC5rgPPOKAa0Jz2zC+WCFYSSK0BYQ5rjCLI8RkwZjA+Wldjg1P+J70690XWSBR5Qb32wf3ThI3wNIBJotD2X2N59O9NdSNH6AdoqjznBZNqV0DPlD9Vr+FExAZm2zi/vBon8HQzcU3ooZQJ0kUdp+m3VeXzndOroIzUKTideIZkzEBUAGFz+jFZZF0xlHFSZ9nmpFma/RxNaKOOH9FNQJ1s5ACzxmjLrOONcyNdbgAAAAAAOUn96DYm14MA2gBpLGAF78Vj6u3MWvpheDs+X3a2kGoQi6aLtSGluV0xvlzIYdAZT55L9v3AFAZNgQGCIcda2QDSh0vZb4xIq0Cb579s9oaCrRyiVBmH1U+vNg1c3MbxBCgaeDEtJLYGFMKnzDN56wi/mBiA5jN/DlPhUy7Q1fllAWUXRAmgRh1rdaOexmV/sCzcjaktr5bq8kq6BZHm3vvRxi9M650na11PHgS1EACWA0Xj+8MiWWe51ugKpHN/OY4K/gwJrx/v9gNvvYDQQZGS3IwKIrAc7J9b9O46pyOR1LakqR5Ob4M/mrRYHEs8JQMqCbVNCp4CNeyZX7f1eE6jD6AAAAAAEIr68iH7TrO/7Ek9vCY4RYgSzaIvdGCiGE7f+Q4HuAZa5ph7iUMgG/e8mI68w2iJEAAT6bUTaS+LJ5Zz6u/eNyLdWF4Z96xEQGESCqTVcLCa7hiSHsJogOI7JsU7opeOlH4VwpicJ1WOi351Xogsrg56hw0BYX5JBQRQIRU97o+1WIbvRZD2KzuwhERe52ul2A+DINRNywi4rOxvP2ZgXb/M09vlBXtXv77BQhswnXMSBddAAA=="
  };

  /* Merge Agro into a content object (window.__MIT shape) exactly once.
     Admin edits to other fields are preserved; Agro url/logo/description
     are canonical. Works may arrive as array or id-keyed object. */
  function mergeAgro(content) {
    if (!content || typeof content !== 'object') content = {};
    var works = content.works;
    var list = [];
    if (Array.isArray(works)) list = works.slice();
    else if (works && typeof works === 'object') {
      Object.keys(works).forEach(function (k) {
        var w = works[k];
        if (w && typeof w === 'object') { if (!w.id) w = Object.assign({ id: k }, w); list.push(w); }
      });
    }
    var seen = {}, out = [];
    list.forEach(function (w) {
      if (!w || typeof w !== 'object') return;
      var isAgro = w.id === AGRO.id || w.url === AGRO.url || w.name === AGRO.name;
      var key = isAgro ? AGRO.id : (w.id || w.url || w.name);
      if (key && seen[key]) return; /* drop duplicates */
      if (key) seen[key] = 1;
      out.push(w);
    });
    var found = null;
    out.forEach(function (w) {
      if (!found && (w.id === AGRO.id || w.url === AGRO.url || w.name === AGRO.name)) found = w;
    });
    if (found) {
      found.id = AGRO.id; found.name = AGRO.name; found.url = AGRO.url;
      if (!found.description) found.description = AGRO.description;
      if (!found.logo) found.logo = AGRO.logo;
    } else {
      /* keep portfolio order: after PROYAN ARCHIVE, else at end */
      var idx = -1;
      out.forEach(function (w, i) { if (/proyan-archive/.test(w.url || '')) idx = i; });
      if (idx >= 0) out.splice(idx + 1, 0, Object.assign({}, AGRO));
      else out.push(Object.assign({}, AGRO));
    }
    content.works = out;
    return content;
  }

  function normalize(jsonText) {
    try { return JSON.stringify(mergeAgro(JSON.parse(jsonText))); }
    catch (e) { return null; }
  }

  /* 1) Cached content -> window.__MIT, Agro merged before page scripts run
        (this loader is in <head>, ahead of the bundle). */
  try {
    var cached = localStorage.getItem('madina-it-content');
    window.__MIT = mergeAgro(cached ? JSON.parse(cached) : {});
  } catch (e) {
    window.__MIT = mergeAgro({});
  }

  /* 2) DOM guard: exactly one Agro card, correct link/description/logo.
        Static card in index.html is kept as-is; only a missing card is
        created and only extra duplicates are removed. */
  var applying = false;
  function ensureCard() {
    if (applying || !document.body) return;
    var cards = document.querySelectorAll('a[href="' + AGRO.url + '"]');
    if (cards.length === 1) {
      var c = cards[0];
      if (!c.querySelector('img')) {
        applying = true;
        var img = document.createElement('img');
        img.src = AGRO.logo; img.alt = 'MADINA AGRO logo';
        img.style.cssText = 'height:64px;max-width:100%;object-fit:contain';
        c.insertBefore(img, c.firstChild);
        c.insertBefore(document.createElement('br'), img.nextSibling);
        applying = false;
      }
      return;
    }
    applying = true;
    try {
      for (var i = 1; i < cards.length; i++) cards[i].parentNode.removeChild(cards[i]);
      if (cards.length === 0) {
        var a = document.createElement('a');
        a.href = AGRO.url; a.target = '_blank';
        a.style.cssText = 'display:block;background:#fff;border:2px solid #dbe7f5;border-radius:18px;padding:20px;margin:14px auto;max-width:760px;text-decoration:none;color:#123;box-sizing:border-box';
        a.innerHTML = '<img alt="MADINA AGRO logo" style="height:64px;max-width:100%;object-fit:contain"><br>' +
          '<b style="font-size:24px;color:#0b4f8a">MADINA AGRO</b>' +
          '<p style="font-size:18px;line-height:1.6"></p>' +
          '<span style="color:#0b7a3e;font-weight:800">সাইট দেখুন →</span>';
        a.querySelector('img').src = AGRO.logo;
        a.querySelector('p').textContent = AGRO.description;
        var proyan = document.querySelector('a[href="https://proyan-archive.github.io/"]');
        var group = document.querySelector('a[href="https://madina-group-bd.github.io/"]');
        if (proyan && proyan.parentNode) proyan.parentNode.insertBefore(a, proyan.nextSibling);
        else if (group && group.parentNode) group.parentNode.insertBefore(a, group);
        else document.body.appendChild(a);
      }
    } catch (e) {}
    applying = false;
  }
  function watch() {
    ensureCard();
    if (window.MutationObserver && document.body) {
      new MutationObserver(function () { ensureCard(); })
        .observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch);
  else watch();

  /* 3) Fresh Firestore content: normalize (Agro merged) before compare/store
        so the cached copy already contains Agro and no reload loop occurs. */
  fetch('https://firestore.googleapis.com/v1/projects/madina-it/databases/(default)/documents/content/main?key=AIzaSyAMiEjZdEO_tu9VFOFKwcxyxs1ong7YKnQ')
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (doc) {
      if (!doc || !doc.fields || !doc.fields.json || !doc.fields.json.stringValue) return;
      var fresh = normalize(doc.fields.json.stringValue);
      if (!fresh) return;
      var old = null;
      try { old = localStorage.getItem('madina-it-content'); } catch (e) {}
      if (fresh !== normalize(old || '{}')) {
        try { localStorage.setItem('madina-it-content', fresh); } catch (e) {}
        if (!sessionStorage.getItem('mit-reloaded')) {
          sessionStorage.setItem('mit-reloaded', '1');
          location.reload();
        }
      }
    }).catch(function () {});
})();
