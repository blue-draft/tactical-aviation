import { Mirror, type Drawing } from './drawing'

/** Спрощено за кресленням Malyszkz, зробленим за кресленням Армії США (суспільне надбання). */
export const su27: Drawing = {
  side: (
    <>
      <g transform="scale(0.02024 0.02024) translate(-836 -1032.485845)">
        <path className="gear" d="M1216 945V1015.486M1178 945L1214 987.486M1502 985V1006.486" />
        <circle className="tyre" cx="1216" cy="1015.486" r="17" />
        <circle className="hub" cx="1216" cy="1015.486" r="8" />
        <circle className="tyre" cx="1502" cy="1007.486" r="25" />
        <circle className="hub" cx="1502" cy="1007.486" r="12" />
        <path className="body" d="M1622 950L1648 995L1704 984L1712 940Z" />
        <path className="body dark" d="M1780 915L1830 920V961L1780 966Z" />
        <path className="body" d="M836 933Q880 890 995 880L1035 872Q1085 835 1140 835Q1180 837 1240 854Q1330 858 1450 883Q1530 899 1588 906H1750Q1840 910 1918 933Q1880 947 1830 947H1790V964Q1788 969 1775 972L1640 981Q1450 994 1343 984V970L1270 936Q1080 953 990 953Q880 953 836 933Z" />
        <path className="body" d="M1588 906L1594 895H1578V880H1604L1668 796H1642L1636 792V788H1674L1712 740L1755 762L1747 905V912H1600Z" />
        <path className="glass" d="M1035 872Q1085 835 1140 835Q1172 837 1199 843L1195 873L1046 883Z" />
        <path className="panel" d="M1068 850L1090 878M1156 836L1154 875M990 881L990 953M1096 880L1096 910M1197 873L1197 901M1343 984L1343 936M1530 945L1530 989M1616 948L1616 983M1775 908L1775 972M1892 924L1892 943M1692 796L1620 903M1729 802L1697 905M1729 802L1752 802M1674 788L1753 788" />
        <path className="intake" d="M1270 936L1284 925L1343 953V970Z" />
        <path className="body" d="M1037 920Q1200 896 1330 897Q1470 899 1538 908L1370 929Q1200 923 1037 920Z" />
        <path className="body" d="M1370 927Q1440 907 1510 907Q1620 912 1683 940L1600 944L1490 942Q1410 942 1370 927Z" />
        <path className="body" d="M1525 941H1683V949H1520Z" />
        <path className="body" d="M1655 927Q1780 926 1857 932Q1800 943 1683 938Z" />
      </g>
    </>
  ),
  top: (
    <>
      <Mirror axis="y">
        <g transform="scale(0.020583 0.020583) translate(0 0)">
          <path className="body dark" d="M930 24L980 30V79L930 82Z" />
          <path className="body" d="M820 95V105L958 229L994 206L980 105V95Z" />
          <path className="body" d="M505 95V104L728 345H838L843 336L770 106V95Z" />
          <path className="body" d="M682 353Q682 346 690 346H843V360H690Q682 360 682 353Z" />
          <path className="hull" d="M0 0Q40 29 110 30L141 30Q262 36 350 53Q430 72 505 104H980L937 82L935 24L1013 9L1064 0" />
          <path className="panel" d="M141 0L141 30M537 104L736 330M711 106L807 345M722 112L784 266M784 266L820 266M595 104L595 85M505 104L595 85M595 85L937 82M640 28L935 24M353 20L640 28M670 28L670 85M765 27L765 84M855 26L855 83" />
          <path className="body" d="M728 96L880 98H905V104H728Z" />
        </g>
      </Mirror>
      <g transform="scale(0.020583 0.020583) translate(0 0)">
        <path className="body" d="M810 0Q880 12 930 12Q1000 9 1064 0Q1000 -9 930 -12Q880 -12 810 0Z" />
        <path className="glass" d="M194 0Q212 22 275 24Q325 22 353 0Q325 -22 275 -24Q212 -22 194 0Z" />
        <path className="panel" d="M226 -18L226 18M312 -23L312 23" />
      </g>
    </>
  ),
  front: (
    <>
      <Mirror axis="x">
        <g transform="scale(0.019141 0.016645) translate(-1270 -486.662787)">
          <path className="gear" d="M1380 415V461.663M1270 405V461.663" />
          <path className="tyre" d="M1374 486.663V432.663Q1383 420.663 1392 432.663V486.663Z" />
          <path className="body" d="M1400 372H1529L1532 375Q1510 384 1400 384Z" />
          <path className="body" d="M1386 336V135Q1390 128 1394 135L1400 250L1405 338Z" />
          <path className="hull" d="M1270 330L1306 331L1639 362V370L1420 357L1405 372V385Q1398 396 1386 396Q1384 418 1372 425Q1368 434 1362 435H1315Q1310 410 1292 406L1270 412" />
          <path className="intake" d="M1322 378H1355L1360 384V413L1355 418H1325L1319 413V384Z" />
          <ellipse className="body" cx="1646" cy="366" rx="7" ry="6.500" />
        </g>
      </Mirror>
      <g transform="scale(0.019141 0.016645) translate(-1270 -486.662787)">
        <path className="body" d="M1234 375Q1233 345 1236 318Q1244 290 1270 287Q1296 290 1304 318Q1307 345 1306 375Z" />
        <path className="glass" d="M1240 315Q1248 289 1270 287Q1292 289 1300 315Q1292 328 1270 328Q1248 328 1240 315Z" />
        <ellipse className="body" cx="1270" cy="376" rx="36" ry="36" />
        <path className="tyre" d="M1264 486.663V450.663Q1270 441.663 1276 450.663V486.663Z" />
      </g>
    </>
  ),
}
