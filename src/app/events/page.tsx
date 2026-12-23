'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Images, ChevronDown, ChevronUp, X, ChevronLeft, ChevronRight, Play, Video } from 'lucide-react';

type EventAlbum = {
  folder: string;
  title: string;
  date: string;
  cover: string | null;
  comingSoon?: boolean;
  video?: string;
  poster?: string;
  images: string[];
};

const events: EventAlbum[] = [
  {
    folder: 'unitedInChristmasGetTogether_2026',
    title: 'United In Christmas Get-together 2026',
    date: 'December 2026',
    cover: 'DSC_9223.jpg',
    images: [
      'DSC_8843.jpg','DSC_8844.jpg','DSC_8848.jpg','DSC_8852.jpg','DSC_8856.jpg',
      'DSC_8861.jpg','DSC_8862.jpg','DSC_8867.jpg','DSC_8871.jpg','DSC_8873.jpg',
      'DSC_8877.jpg','DSC_8878.jpg','DSC_8883.jpg','DSC_8887.jpg','DSC_8895.jpg',
      'DSC_8899.jpg','DSC_8901.jpg','DSC_8902.jpg','DSC_8905.jpg','DSC_8907.jpg',
      'DSC_8910.jpg','DSC_8923.jpg','DSC_8930.jpg','DSC_8932.jpg','DSC_8934.jpg',
      'DSC_8939.jpg','DSC_8940.jpg','DSC_8943.jpg','DSC_8950.jpg','DSC_8951.jpg',
      'DSC_8956.jpg','DSC_8961.jpg','DSC_8962.jpg','DSC_8965.jpg','DSC_8967.jpg',
      'DSC_8968.jpg','DSC_8969.jpg','DSC_8973.jpg','DSC_8974.jpg','DSC_8982.jpg',
      'DSC_8986.jpg','DSC_8987.jpg','DSC_8990.jpg','DSC_8998.jpg','DSC_9004.jpg',
      'DSC_9010.jpg','DSC_9011.jpg','DSC_9022.jpg','DSC_9028.jpg','DSC_9031.jpg',
      'DSC_9043.jpg','DSC_9064.jpg','DSC_9067.jpg','DSC_9068.jpg','DSC_9073.jpg',
      'DSC_9078.jpg','DSC_9083.jpg','DSC_9088.jpg','DSC_9096.jpg','DSC_9101.jpg',
      'DSC_9102.jpg','DSC_9104.jpg','DSC_9107.jpg','DSC_9110.jpg','DSC_9113.jpg',
      'DSC_9116.jpg','DSC_9122.jpg','DSC_9131.jpg','DSC_9134.jpg','DSC_9136.jpg',
      'DSC_9139.jpg','DSC_9150.jpg','DSC_9151.jpg','DSC_9153.jpg','DSC_9159.jpg',
      'DSC_9163.jpg','DSC_9164.jpg','DSC_9167.jpg','DSC_9192.jpg','DSC_9206.jpg',
      'DSC_9217.jpg','DSC_9223.jpg','DSC_9234.jpg','DSC_9237.jpg','IMG_9238.jpg',
      'IMG_9240.jpg','IMG_9245.jpg','IMG_9246.jpg','IMG_9247.jpg',
    ],
  },
  {
    folder: 'christmasCarolService_2026',
    title: 'Christmas Carol Service 2026',
    date: 'December 2026',
    cover: 'DSC_8826.jpg',
    video: 'christmasCarolService_2026.mp4',
    poster: 'poster.jpg',
    images: [
      'DSC_8729.jpg','DSC_8733.jpg','DSC_8734.jpg','DSC_8736.jpg','DSC_8737.jpg',
      'DSC_8738.jpg','DSC_8742.jpg','DSC_8743.jpg','DSC_8749.jpg','DSC_8758.jpg',
      'DSC_8761.jpg','DSC_8767.jpg','DSC_8791.jpg','DSC_8792.jpg','DSC_8793.jpg',
      'DSC_8794.jpg','DSC_8795.jpg','DSC_8798.jpg','DSC_8799.jpg','DSC_8800.jpg',
      'DSC_8803.jpg','DSC_8806.jpg','DSC_8808.jpg','DSC_8809.jpg','DSC_8818.jpg',
      'DSC_8820.jpg','DSC_8822.jpg','DSC_8824.jpg','DSC_8826.jpg',
    ],
  },
  {
    folder: 'FrSanjeewaMendisJubileeCelebration',
    title: '25 Years Jubilee Celebration of Fr Sanjeewa',
    date: 'October 2026',
    cover: 'DSC_3140.jpg',
    images: [
      'DSC_3065.jpg','DSC_3066.jpg','DSC_3068.jpg','DSC_3069.jpg','DSC_3071.jpg',
      'DSC_3072.jpg','DSC_3075.jpg','DSC_3076.jpg','DSC_3077.jpg','DSC_3078.jpg',
      'DSC_3079.jpg','DSC_3080.jpg','DSC_3081.jpg','DSC_3082.jpg','DSC_3084.jpg',
      'DSC_3085.jpg','DSC_3086.jpg','DSC_3087.jpg','DSC_3088.jpg','DSC_3089.jpg',
      'DSC_3090.jpg','DSC_3091.jpg','DSC_3092.jpg','DSC_3093.jpg','DSC_3094.jpg',
      'DSC_3095.jpg','DSC_3096.jpg','DSC_3097.jpg','DSC_3098.jpg','DSC_3099.jpg',
      'DSC_3100.jpg','DSC_3103.jpg','DSC_3104.jpg','DSC_3105.jpg','DSC_3106.jpg',
      'DSC_3107.jpg','DSC_3108.jpg','DSC_3109.jpg','DSC_3114.jpg','DSC_3115.jpg',
      'DSC_3118.jpg','DSC_3119.jpg','DSC_3120.jpg','DSC_3121.jpg','DSC_3122.jpg',
      'DSC_3123.jpg','DSC_3124.jpg','DSC_3125.jpg','DSC_3128.jpg','DSC_3129.jpg',
      'DSC_3130.jpg','DSC_3131.jpg','DSC_3133.jpg','DSC_3138.jpg','DSC_3139.jpg',
      'DSC_3140.jpg','DSC_3141.jpg','DSC_3142.jpg','DSC_3144.jpg','DSC_3147.jpg',
      'DSC_3158.jpg','DSC_3159.jpg','DSC_3163.jpg','DSC_3164.jpg','DSC_3167.jpg',
      'DSC_3170.jpg','DSC_3171.jpg','DSC_3172.jpg','DSC_3176.jpg','DSC_3177.jpg',
      'DSC_3178.jpg','DSC_3179.jpg','DSC_3180.jpg','DSC_3181.jpg','DSC_3182.jpg',
      'DSC_3186.jpg','DSC_3187.jpg',
    ],
  },
  {
    folder: 'churchFeastProcession_2026',
    title: 'Church Feast Procession 2026',
    date: 'August 2026',
    cover: 'DSC_1193.jpg',
    images: [
      'DSC_1149.jpg','DSC_1154.jpg','DSC_1168.jpg','DSC_1170.jpg','DSC_1171.jpg',
      'DSC_1172.jpg','DSC_1173.jpg','DSC_1175.jpg','DSC_1176.jpg','DSC_1177.jpg',
      'DSC_1178.jpg','DSC_1179.jpg','DSC_1180.jpg','DSC_1183.jpg','DSC_1185.jpg',
      'DSC_1186.jpg','DSC_1187.jpg','DSC_1188.jpg','DSC_1190.jpg','DSC_1193.jpg',
      'DSC_1195.jpg','DSC_1196.jpg','DSC_1197.jpg','DSC_1198.jpg','DSC_1199.jpg',
      'DSC_1200.jpg','DSC_1201.jpg','DSC_1205.jpg','DSC_1206.jpg','DSC_1207.jpg',
      'DSC_1211.jpg','DSC_1214.jpg','DSC_1216.jpg','DSC_1218.jpg','DSC_1220.jpg',
      'DSC_1223.jpg','DSC_1225.jpg','DSC_1228.jpg','DSC_1229.jpg','DSC_1235.jpg',
      'DSC_1236.jpg','DSC_1239.jpg','DSC_1240.jpg','DSC_1242.jpg','DSC_1243.jpg',
      'DSC_1246.jpg','DSC_1247.jpg','DSC_1248.jpg','DSC_1252.jpg','DSC_1254.jpg',
      'DSC_1256.jpg','DSC_1258.jpg','DSC_1262.jpg','DSC_1264.jpg','DSC_1268.jpg',
      'DSC_1269.jpg','DSC_1270.jpg','DSC_1271.jpg','DSC_1273.jpg','DSC_1274.jpg',
      'DSC_1277.jpg',
    ],
  },
  {
    folder: 'churchFeast_2026',
    title: 'Church Feast Holy Mass 2026',
    date: 'August 2026',
    cover: 'DSC_1028.jpg',
    images: [
      'DSC_1028.jpg','DSC_1030.jpg','DSC_1031.jpg','DSC_1032.jpg','DSC_1033.jpg',
      'DSC_1037.jpg','DSC_1040.jpg','DSC_1043.jpg','DSC_1044.jpg','DSC_1045.jpg',
      'DSC_1046.jpg','DSC_1047.jpg','DSC_1048.jpg','DSC_1053.jpg','DSC_1054.jpg',
      'DSC_1056.jpg','DSC_1057.jpg','DSC_1058.jpg','DSC_1059.jpg','DSC_1060.jpg',
      'DSC_1062.jpg','DSC_1066.jpg','DSC_1068.jpg','DSC_1069.jpg','DSC_1074.jpg',
      'DSC_1076.jpg','DSC_1079.jpg','DSC_1080.jpg','DSC_1081.jpg','DSC_1082.jpg',
      'DSC_1085.jpg','DSC_1086.jpg','DSC_1087.jpg','DSC_1093.jpg','DSC_1095.jpg',
      'DSC_1098.jpg','DSC_1101.jpg','DSC_1102.jpg','DSC_1104.jpg','DSC_1107.jpg',
      'DSC_1108.jpg','DSC_1109.jpg','DSC_1113.jpg','DSC_1116.jpg','DSC_1117.jpg',
      'DSC_1118.jpg','DSC_1119.jpg','DSC_1120.jpg','DSC_1121.jpg','DSC_1124.jpg',
      'DSC_1125.jpg','DSC_1129.jpg','DSC_1131.jpg','DSC_1132.jpg','DSC_1135.jpg',
      'DSC_1136.jpg','DSC_1137.jpg','DSC_1138.jpg','DSC_1147.jpg','IMG_1952.jpg',
      'IMG_1954.jpg','IMG_1955.jpg','IMG_1960.jpg','IMG_1961.jpg','IMG_1965.jpg',
      'IMG_1968.jpg','IMG_1970.jpg',
    ],
  },
  {
    folder: 'churchFeastVespers',
    title: 'Church Feast Vespers 2026',
    date: 'August 2026',
    cover: 'DSC_0882.jpg',
    images: [
      'DSC_0869.jpg','DSC_0870.jpg','DSC_0871.jpg','DSC_0872.jpg','DSC_0874.jpg',
      'DSC_0875.jpg','DSC_0877.jpg','DSC_0878.jpg','DSC_0882.jpg','DSC_0884.jpg',
      'DSC_0886.jpg','DSC_0892.jpg','DSC_0893.jpg','DSC_0897.jpg','DSC_0898.jpg',
      'DSC_0899.jpg','DSC_0901.jpg','DSC_0902.jpg','DSC_0903.jpg','DSC_0904.jpg',
      'DSC_0905.jpg','DSC_0906.jpg','DSC_0908.jpg','DSC_0910.jpg','DSC_0911.jpg',
      'DSC_0912.jpg','DSC_0918.jpg','DSC_0919.jpg','DSC_0920.jpg','DSC_0921.jpg',
      'DSC_0922.jpg','DSC_0923.jpg','DSC_0924.jpg','DSC_0925.jpg','DSC_0926.jpg',
      'DSC_0928.jpg','DSC_0929.jpg','DSC_0930.jpg','DSC_0931.jpg','DSC_0933.jpg',
      'DSC_0934.jpg','DSC_0935.jpg','DSC_0936.jpg','DSC_0937.jpg','DSC_0938.jpg',
      'DSC_0939.jpg','DSC_0940.jpg','DSC_0944.jpg','DSC_0945.jpg','DSC_0948.jpg',
      'DSC_0949.jpg','DSC_0950.jpg','DSC_0951.jpg','DSC_0952.jpg','DSC_0953.jpg',
      'DSC_0954.jpg','DSC_0955.jpg','DSC_0956.jpg','DSC_0958.jpg','DSC_0959.jpg',
      'DSC_0961.jpg','DSC_0962.jpg','DSC_0963.jpg','DSC_0964.jpg','DSC_0966.jpg',
      'DSC_0970.jpg','DSC_0971.jpg','DSC_0975.jpg','DSC_0976.jpg','DSC_0978.jpg',
      'DSC_0979.jpg','DSC_0980.jpg','DSC_0981.jpg','DSC_0982.jpg','DSC_0983.jpg',
      'DSC_0984.jpg','DSC_0985.jpg','DSC_0987.jpg','DSC_0993.jpg','DSC_0994.jpg',
      'DSC_1000.jpg','DSC_1001.jpg','DSC_1008.jpg','DSC_1010.jpg','DSC_1011.jpg',
      'DSC_1020.jpg',
    ],
  },
  {
    folder: 'mayFeastProcession_2026',
    title: 'May Feast Procession 2026',
    date: 'May 2026',
    cover: 'DSC_1397.jpg',
    images: [
      'DSC_1268.jpg','DSC_1269.jpg','DSC_1270.jpg','DSC_1271.jpg','DSC_1273.jpg',
      'DSC_1275.jpg','DSC_1276.jpg','DSC_1280.jpg','DSC_1281.jpg','DSC_1282.jpg',
      'DSC_1284.jpg','DSC_1288.jpg','DSC_1289.jpg','DSC_1292.jpg','DSC_1293.jpg',
      'DSC_1294.jpg','DSC_1295.jpg','DSC_1296.jpg','DSC_1297.jpg','DSC_1298.jpg',
      'DSC_1299.jpg','DSC_1300.jpg','DSC_1301.jpg','DSC_1302.jpg','DSC_1303.jpg',
      'DSC_1304.jpg','DSC_1305.jpg','DSC_1306.jpg','DSC_1307.jpg','DSC_1308.jpg',
      'DSC_1309.jpg','DSC_1310.jpg','DSC_1311.jpg','DSC_1314.jpg','DSC_1316.jpg',
      'DSC_1317.jpg','DSC_1318.jpg','DSC_1319.jpg','DSC_1320.jpg','DSC_1321.jpg',
      'DSC_1323.jpg','DSC_1324.jpg','DSC_1325.jpg','DSC_1326.jpg','DSC_1327.jpg',
      'DSC_1330.jpg','DSC_1331.jpg','DSC_1332.jpg','DSC_1334.jpg','DSC_1335.jpg',
      'DSC_1337.jpg','DSC_1338.jpg','DSC_1339.jpg','DSC_1340.jpg','DSC_1342.jpg',
      'DSC_1343.jpg','DSC_1344.jpg','DSC_1345.jpg','DSC_1346.jpg','DSC_1348.jpg',
      'DSC_1349.jpg','DSC_1350.jpg','DSC_1351.jpg','DSC_1352.jpg','DSC_1353.jpg',
      'DSC_1354.jpg','DSC_1355.jpg','DSC_1357.jpg','DSC_1361.jpg','DSC_1362.jpg',
      'DSC_1363.jpg','DSC_1364.jpg','DSC_1366.jpg','DSC_1367.jpg','DSC_1368.jpg',
      'DSC_1369.jpg','DSC_1371.jpg','DSC_1372.jpg','DSC_1373.jpg','DSC_1374.jpg',
      'DSC_1379.jpg','DSC_1381.jpg','DSC_1382.jpg','DSC_1383.jpg','DSC_1384.jpg',
      'DSC_1386.jpg','DSC_1387.jpg','DSC_1389.jpg','DSC_1390.jpg','DSC_1391.jpg',
      'DSC_1392.jpg','DSC_1393.jpg','DSC_1394.jpg','DSC_1396.jpg','DSC_1397.jpg',
      'DSC_1399.jpg','DSC_1400.jpg','DSC_1401.jpg','DSC_1402.jpg','DSC_1403.jpg',
      'DSC_1404.jpg','DSC_1405.jpg','DSC_1406.jpg','DSC_1409.jpg','DSC_1410.jpg',
      'DSC_1411.jpg','DSC_1412.jpg','DSC_1414.jpg','DSC_1415.jpg','DSC_1416.jpg',
      'DSC_1417.jpg','DSC_1418.jpg','DSC_1419.jpg','DSC_1420.jpg','DSC_1421.jpg',
      'DSC_1422.jpg','DSC_1423.jpg','DSC_1424.jpg','DSC_1427.jpg','DSC_1428.jpg',
      'DSC_1429.jpg','DSC_1430.jpg','DSC_1432.jpg','DSC_1433.jpg','DSC_1436.jpg',
      'DSC_1437.jpg','DSC_1438.jpg',
    ],
  },
  {
    folder: 'mayFeastMass_2026',
    title: 'May Feast Mass 2026',
    date: 'May 2026',
    cover: 'DSC_1525.jpg',
    images: [
      'DSC_1441.jpg','DSC_1443.jpg','DSC_1447.jpg','DSC_1448.jpg','DSC_1449.jpg',
      'DSC_1457.jpg','DSC_1458.jpg','DSC_1461.jpg','DSC_1462.jpg','DSC_1463.jpg',
      'DSC_1464.jpg','DSC_1465.jpg','DSC_1466.jpg','DSC_1467.jpg','DSC_1468.jpg',
      'DSC_1469.jpg','DSC_1470.jpg','DSC_1473.jpg','DSC_1474.jpg','DSC_1477.jpg',
      'DSC_1478.jpg','DSC_1479.jpg','DSC_1480.jpg','DSC_1481.jpg','DSC_1482.jpg',
      'DSC_1483.jpg','DSC_1484.jpg','DSC_1486.jpg','DSC_1489.jpg','DSC_1491.jpg',
      'DSC_1492.jpg','DSC_1498.jpg','DSC_1499.jpg','DSC_1500.jpg','DSC_1501.jpg',
      'DSC_1502.jpg','DSC_1503.jpg','DSC_1504.jpg','DSC_1506.jpg','DSC_1507.jpg',
      'DSC_1509.jpg','DSC_1510.jpg','DSC_1511.jpg','DSC_1512.jpg','DSC_1513.jpg',
      'DSC_1514.jpg','DSC_1515.jpg','DSC_1516.jpg','DSC_1517.jpg','DSC_1518.jpg',
      'DSC_1519.jpg','DSC_1520.jpg','DSC_1521.jpg','DSC_1522.jpg','DSC_1523.jpg',
      'DSC_1524.jpg','DSC_1525.jpg','DSC_1526.jpg','DSC_1527.jpg','DSC_1551.jpg',
      'DSC_1552.jpg','DSC_1553.jpg','DSC_1555.jpg','DSC_1556.jpg','DSC_1558.jpg',
      'DSC_1559.jpg','DSC_1560.jpg','DSC_1561.jpg','DSC_1579.jpg','DSC_1580.jpg',
      'DSC_1581.jpg',
    ],
  },
  {
    folder: 'goodFriday_2026',
    title: 'Good Friday 2026',
    date: 'Friday, 3 April 2026',
    cover: 'DSC_2136.JPG',
    images: [
      'DSC_2119.JPG','DSC_2120.JPG','DSC_2123.JPG','DSC_2124.JPG','DSC_2125.JPG',
      'DSC_2128.JPG','DSC_2129.JPG','DSC_2131.JPG','DSC_2133.JPG','DSC_2134.JPG',
      'DSC_2135.JPG','DSC_2136.JPG','DSC_2137.JPG','DSC_2138.JPG','DSC_2139.JPG',
      'DSC_2140.JPG','DSC_2143.JPG','DSC_2144.JPG','DSC_2145.JPG','DSC_2146.JPG',
      'DSC_2152.JPG','DSC_2153.JPG','DSC_2156.JPG','DSC_2157.JPG','DSC_2159.JPG',
      'DSC_2160.JPG','DSC_2161.JPG','DSC_2162.JPG','DSC_2166.JPG','DSC_2167.JPG',
      'DSC_2168.JPG','DSC_2169.JPG','DSC_2172.JPG','DSC_2173.JPG','DSC_2174.JPG',
    ],
  },
  {
    folder: 'holySaturday_2026',
    title: 'Holy Saturday 2026',
    date: 'Saturday, 4 April 2026',
    cover: 'DSC_2587.JPG',
    images: [
      'DSC_2587.JPG','DSC_2588.JPG','DSC_2589.JPG','DSC_2591.JPG','DSC_2592.JPG',
      'DSC_2595.JPG','DSC_2599.JPG','DSC_2600.JPG','DSC_2601.JPG','DSC_2602.JPG',
      'DSC_2603.JPG','DSC_2605.JPG','DSC_2606.JPG','DSC_2607.JPG','DSC_2608.JPG',
      'DSC_2609.JPG','DSC_2611.JPG','DSC_2612.JPG','DSC_2615.JPG','DSC_2616.JPG',
      'DSC_2617.JPG','DSC_2618.JPG','DSC_2619.JPG','DSC_2620.JPG','DSC_2621.JPG',
      'DSC_2622.JPG','DSC_2623.JPG','DSC_2624.JPG','DSC_2625.JPG','DSC_2626.JPG',
      'DSC_2627.JPG','DSC_2628.JPG','DSC_2629.JPG','DSC_2631.JPG','DSC_2633.JPG',
      'DSC_2634.JPG','DSC_2635.JPG','DSC_2636.JPG','DSC_2637.JPG','DSC_2638.JPG',
      'DSC_2639.JPG','DSC_2640.JPG','DSC_2641.JPG','DSC_2642.JPG','DSC_2643.JPG',
      'DSC_2644.JPG','DSC_2645.JPG','DSC_2646.JPG','DSC_2647.JPG','DSC_2648.JPG',
      'DSC_2649.JPG','DSC_2650.JPG','DSC_2652.JPG','DSC_2654.JPG','DSC_2655.JPG',
      'DSC_2657.JPG','DSC_2658.JPG','DSC_2659.JPG','DSC_2661.JPG','DSC_2662.JPG',
      'DSC_2663.JPG','DSC_2664.JPG','DSC_2665.JPG','DSC_2666.JPG','DSC_2667.JPG',
      'DSC_2668.JPG','DSC_2669.JPG','DSC_2670.JPG','DSC_2671.JPG','DSC_2672.JPG',
      'DSC_2673.JPG','DSC_2674.JPG','DSC_2675.JPG','DSC_2676.JPG','DSC_2679.JPG',
      'DSC_2682.JPG','DSC_2684.JPG','DSC_2688.JPG','DSC_2689.JPG','DSC_2691.JPG',
      'DSC_2694.JPG','DSC_2697.JPG',
    ],
  },
];

type LightboxState = { eventIdx: number; imgIdx: number } | null;

export default function EventsPage() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const swipeStartX = useRef<number | null>(null);

  const closeLightbox = () => setLightbox(null);

  const lightboxPrev = () => {
    if (!lightbox) return;
    const total = events[lightbox.eventIdx].images.length;
    setLightbox({ ...lightbox, imgIdx: (lightbox.imgIdx - 1 + total) % total });
  };

  const lightboxNext = () => {
    if (!lightbox) return;
    const total = events[lightbox.eventIdx].images.length;
    setLightbox({ ...lightbox, imgIdx: (lightbox.imgIdx + 1) % total });
  };

  useEffect(() => {
    if (!lightbox) return;
    const total = events[lightbox.eventIdx].images.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft')
        setLightbox(lb => lb && { ...lb, imgIdx: (lb.imgIdx - 1 + total) % total });
      else if (e.key === 'ArrowRight')
        setLightbox(lb => lb && { ...lb, imgIdx: (lb.imgIdx + 1) % total });
      else if (e.key === 'Escape')
        setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white py-28 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Events Gallery</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Photos from recent parish functions and liturgical celebrations
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {events.map((event, eventIdx) => (
              <motion.div
                key={event.folder}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: eventIdx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <div className="grid md:grid-cols-[280px_1fr] gap-0">
                  <div className="relative h-56 md:h-auto overflow-hidden">
                    {event.video && event.poster ? (
                      <button
                        onClick={() => setExpanded(eventIdx)}
                        className="group absolute inset-0 w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                        aria-label={`Play ${event.title} video`}
                      >
                        <Image
                          src={`/events/${event.folder}/${event.poster}`}
                          alt={`${event.title} video`}
                          fill
                          sizes="(max-width: 768px) 100vw, 280px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-white/90 group-hover:bg-white group-hover:scale-105 transition-all flex items-center justify-center shadow-lg">
                            <Play className="w-7 h-7 text-blue-900 translate-x-0.5" fill="currentColor" />
                          </div>
                        </div>
                      </button>
                    ) : event.comingSoon ? (
                      <div className="w-full h-full min-h-[224px] bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 flex flex-col items-center justify-center gap-3">
                        <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
                          <Images className="w-7 h-7 text-white/60" />
                        </div>
                        <span className="text-white/80 text-sm font-semibold tracking-widest uppercase">Coming Soon</span>
                      </div>
                    ) : (
                      <>
                        <Image
                          src={`/events/${event.folder}/${event.cover}`}
                          alt={`${event.title} cover`}
                          fill
                          sizes="(max-width: 768px) 100vw, 280px"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 md:bg-gradient-to-b md:from-transparent md:to-black/30" />
                      </>
                    )}
                  </div>

                  <div className="p-8 flex flex-col justify-between">
                    <div>
                      <p className="text-amber-700 text-sm font-semibold tracking-widest uppercase mb-2">
                        {event.date}
                      </p>
                      <h2 className="text-3xl font-bold text-blue-900 mb-3">{event.title}</h2>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-gray-500 text-sm">
                        {event.video && (
                          <span className="flex items-center gap-2">
                            <Video className="w-4 h-4" />
                            Video
                          </span>
                        )}
                        <span className="flex items-center gap-2">
                          <Images className="w-4 h-4" />
                          {event.comingSoon ? 'Photos coming soon' : `${event.images.length} photos`}
                        </span>
                      </div>
                    </div>

                    {(!event.comingSoon || event.video) && (
                      <button
                        onClick={() => setExpanded(expanded === eventIdx ? null : eventIdx)}
                        className="mt-6 self-start flex items-center gap-2 bg-blue-800 hover:bg-blue-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                      >
                        {expanded === eventIdx ? (
                          <>{event.comingSoon ? 'Hide Video' : 'Hide Photos'} <ChevronUp className="w-4 h-4" /></>
                        ) : event.comingSoon ? (
                          <>Watch Video <Play className="w-4 h-4" /></>
                        ) : (
                          <>{event.video ? 'View Video & Photos' : 'View All Photos'} <ChevronDown className="w-4 h-4" /></>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                <AnimatePresence>
                  {expanded === eventIdx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="overflow-hidden border-t border-gray-100"
                    >
                      {event.video && (
                        <div className="p-6 pb-0 last:pb-6">
                          <video
                            src={`/events/${event.folder}/${event.video}`}
                            poster={event.poster ? `/events/${event.folder}/${event.poster}` : undefined}
                            controls
                            autoPlay
                            playsInline
                            preload="metadata"
                            className="w-full max-w-4xl mx-auto aspect-video rounded-2xl bg-black"
                          >
                            Your browser does not support embedded video.
                          </video>
                        </div>
                      )}
                      {event.images.length > 0 && (
                      <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                        {event.images.map((img, imgIdx) => (
                          <button
                            key={img}
                            onClick={() => setLightbox({ eventIdx, imgIdx })}
                            className="relative aspect-square overflow-hidden rounded-xl group focus:outline-none focus:ring-2 focus:ring-blue-600"
                          >
                            <Image
                              src={`/events/${event.folder}/${img}`}
                              alt={img}
                              fill
                              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 rounded-xl" />
                          </button>
                        ))}
                      </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-4 right-4 text-white/70 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
              onClick={closeLightbox}
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white/60 text-sm tabular-nums">
              {lightbox.imgIdx + 1} / {events[lightbox.eventIdx].images.length}
            </div>

            <button
              className="absolute left-3 md:left-6 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); lightboxPrev(); }}
              aria-label="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.img
              key={`${lightbox.eventIdx}-${lightbox.imgIdx}`}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              src={`/events/${events[lightbox.eventIdx].folder}/${events[lightbox.eventIdx].images[lightbox.imgIdx]}`}
              alt=""
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg shadow-2xl touch-none"
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => { swipeStartX.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
              onPointerUp={(e) => {
                if (swipeStartX.current === null) return;
                const delta = e.clientX - swipeStartX.current;
                swipeStartX.current = null;
                if (delta < -50) lightboxNext();
                else if (delta > 50) lightboxPrev();
              }}
              onPointerCancel={() => { swipeStartX.current = null; }}
            />

            <button
              className="absolute right-3 md:right-6 text-white/70 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); lightboxNext(); }}
              aria-label="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/50 text-sm">
              {events[lightbox.eventIdx].title}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
