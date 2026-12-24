// @ts-ignore
export function photoKey(item) {
  return `${item?.brand || ''} ${item?.model || ''}`
    .replace(/\s+Updated$/i, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export const verifiedPhotos = {
  'amd ryzen 5 7500f':
    'https://img.advice.co.th/images_nas/pic_product4/A0162344/A0162344OK_ORI_2.jpg',
  'amd ryzen 5 7600':
    'https://pub-8e1ee0ecf3fd451d9d73764384642ceb.r2.dev/amd-ryzen-5-7600.png',
  'amd ryzen 7 7700':
    'https://pcdiga-prod.eu.saleor.cloud/media/thumbnails/products/p050759_1_5ce4d651_thumbnail_1024.jpg',
  'amd ryzen 7 7800x3d':
    'https://cdnbase.comfy.ua/media/catalog/product/1/_/1_270_25.jpg',
  'amd ryzen 9 7900':
    'https://img.danawa.com/prod_img/500000/592/718/img/18718592_1.jpg',
  'amd ryzen 9 7900x':
    'https://plecom.imgix.net/iil-320896-654579.jpg?auto=format&fill=solid&fill-color=ffffff&fit=fillmax&h=1000&w=1000',
  'amd wraith stealth':
    'https://content2.rozetka.com.ua/goods/images/big/355454850.jpg',
  'asrock b650m pg lightning':
    'https://www.trippodo.com/1165563-large_default/asrock-b650m-pg-lightning-amd-b650-socket-am5-micro-atx.jpg',
  'asus prime b760m-a d4':
    'https://media.ldlc.com/r1600/ld/products/00/06/00/25/LD0006002582.jpg',
  'asus tuf gaming b650-plus wifi':
    'https://webshop.asus.com/media/a6/c1/83/1752140350/01-tuf-b650-plus-wifi-with-box-282883458-90mb1bz0-m0eay0-webp_1752140350.webp?ts=1752140350',
  'asus tuf gaming z790-plus wifi':
    'https://www.alternate.at/p/600x600/9/7/ASUS_TUF_GAMING_Z790_PLUS_WIFI__Mainboard%40%401898979.jpg',
  'be quiet! pure power 12 m 750w':
    'https://media.ldlc.com/r1600/ld/products/00/06/00/94/LD0006009438.jpg',
  'cooler master hyper 212 halo':
    'https://www.bestcell.com.ec/imgadmin/storage/imagenes_articulos/1329/6329.jpg.webp',
  'cooler master mwe bronze 650':
    'https://files.pccasegear.com/images/1579823099-MPE-6501-ACAAB-AU-thbv2.jpg',
  'cooler master mwe gold 850 v2':
    'https://compumarket.pe/fotos/producto_16288_lg.jpg',
  'cooler master td500 mesh v2':
    'https://www.notebookcheck.com/fileadmin/_processed_/b/6/csm_tdmesh500_70ffa69397.jpg',
  'corsair 4000d airflow':
    'https://hexus.net/media/uploaded/2020/9/c208dc0a-eb9f-4e63-b051-6d78a4efb03b.png',
  'corsair cx650':
    'https://c1.neweggimages.com/ProductImage/17-139-322-04.png',
  'corsair h100i rgb elite':
    'https://images.kabum.com.br/produtos/fotos/sync_mirakl/457129/Water-Cooler-Corsair-Icue-H100i-Elite-240mm-Fans-Pretas-Com-Bomba-RGB_1721738084_gg.jpg',
  'corsair rm1000e':
    'https://compshop.co.il/image/cache/catalog/products/desktoppc/gamingpc/8/image-catalog-products-hardware-psu-7-72376-800x800.jpg',
  'corsair rm750e':
    'https://www.dateks.lv/images/pic/1200/1200/963/1885.jpg',
  'corsair rm850e':
    'https://www.caseking.de/on/demandware.static/-/Sites-master-catalog-caseking/default/dw8589d30e/images/pim/NECS/NECS-191/NECS-191_3307ebbb296b69b05b5abbc80dadef722dfb4ec3.jpg',
  'corsair vengeance ddr5 5600 32gb':
    'https://img.terabyteshop.com.br/produto/g/memoria-ddr5-corsair-vengeance-32gb-2x16gb-5600mhz-cl36-black-cmk32gx5m2b5600c36_192973.jpg',
  'corsair vengeance ddr5 6000 64gb':
    'https://www.coolmatica.pt/store/282678-large_default/memoria-corsair-vengeance-black-64gb-2x32gb-ddr5-6000mhz.jpg',
  'corsair vengeance lpx ddr4 3200 32gb':
    'https://shop.kz/upload/advreview/d3e/10tch3fjdzkdj8u95fttkapo6sqds8ix/IMG_0751-_-frame-at-0m8s.jpg',
  'crucial mx500 1tb':
    'https://www.geekpal.co/cdn/shop/files/SSD-SCR-0252-Front_grande.png?v=1717716206',
  'crucial p3 plus 1tb':
    'https://www.cfd.co.jp/webpim/product/image/c/crucial-p3-plus-m2-series/ct1000p3pssd8jp/ct1000p3pssd8jp__0100.jpg',
  'deepcool ak400':
    'https://cdn.shoppub.io/cdn-cgi/image/w%3D1000%2Ch%3D1000%2Cq%3D80%2Cf%3Dauto/oficinadosbits/media/uploads/produtos/foto/xxxupcvp/file.png',
  'deepcool ak620':
    'https://i.ebayimg.com/images/g/pOAAAeSwdW5puVkL/s-l400.jpg',
  'deepcool ch370':
    'https://www.adorama.com/images/Large/DCRCH37BKAG1_Color-Black.jpg',
  'deepcool ls520 se':
    'https://i0.wp.com/windnetpc.com/wp-content/uploads/2023/07/deepcool_ls520_se_black_f1.jpg?resize=1170%2C746&ssl=1',
  'fractal design pop air':
    'https://media.ldlc.com/r1600/ld/products/00/05/98/26/LD0005982681.jpg',
  'fsp hydro g pro 1000w':
    'https://www.fsplifestyle.com/upload/product/PIC19700000000007138.jpg',
  'g.skill ripjaws s5 ddr5 6000 32gb':
    'https://cdn.idealo.com/folder/Product/202164/8/202164840/s4_produktbild_max/g-skill-ripjaws-s5-32g-kit-ddr5-6000-cl36-f5-6000j3636f16gx2-rs5k.jpg',
  'g.skill ripjaws v ddr4 3600 32gb':
    'https://www.tradeinn.com/f/13863/138636936_2/g.skill-ripjaws-v-kit-32gb-2x16gb-ddr4-3600mhz-ram.webp',
  'gigabyte b650m d3hp ax':
    'https://www.inserv.lv/storage/products/large/f3/f3c22573-d539-4b72-acba-70fca3ee339a.jpg',
  'intel core i5-14400f':
    'https://www.laptopsdirect.co.uk/Images/BX8071514400F_1_Supersize.png?v=3',
  'intel core i5-14600k':
    'https://acdn-us.mitiendanube.com/stores/005/203/949/products/1-200867f0302aa6576a17288563377796-1024-1024.png',
  'intel core i7-14700k':
    'https://i.ebayimg.com/images/g/58EAAOSwheRn5Z9i/s-l1200.jpg',
  'intel core i9-14900k':
    'https://upload.wikimedia.org/wikipedia/commons/1/12/Intel_i9-14900K.webp',
  'kingston fury beast ddr4 3200 32gb':
    'https://m.media-amazon.com/images/I/71fNRqycZkL._AC_SL1500_.jpg',
  'kingston fury beast ddr5 5200 16gb':
    'https://img.terabyteshop.com.br/produto/g/memoria-ddr5-kingston-fury-beast-expo-16gb-5200mhz-black-kf552c36bbe-16_165502.png',
  'kingston fury beast ddr5 5600 32gb':
    'https://media-cdn.bnn.in.th/359479/kingston-ddr5-fury-beast-kit-0-square_medium.jpg',
  'kingston kc3000 1tb':
    'https://www.proshop.nl/Images/1600x1200/3009841_27d9eb80d7fc.jpg',
  'kingston nv2 1tb':
    'https://proline.pl/pic_exp/snv2s-1000g_1.jpg',
  'lian li lancool 216':
    'https://lian-li.com/wp-content/uploads/2022/11/216_1031-035.png',
  'lian li o11 dynamic evo':
    'https://www.dateks.lv/images/pic/2400/2400/662/1182.jpg',
  'montech air 100 argb':
    'https://www.montechpc.com/images/375613/0/1100?stamp=1734689091',
  'montech air 903 max':
    'https://p.jarcomputers.com/1000x1000/cc/CASEPMONTECHAIR903MAXBK_1000x1000.jpg',
  'msi mag b650 tomahawk wifi':
    'https://cs-a.ecimg.tw/items/DSAJ28A900G43ZD/000007_1678169882.jpg',
  'msi pro b650m-a wifi':
    'https://m.media-amazon.com/images/I/81K0uF1K3rL.jpg',
  'msi pro b650m-b':
    'https://licbplus.com.dz/storage/images/products/Mv812awDwZ3FX133qHzbtqAQycGNbzPvJDoUvXTr.jpg',
  'msi pro b760m-p ddr4':
    'https://img.overclockers.co.uk/images/MOT-MSI-03381/61d9c1c9d2c2fb8f7ceb2d1aa3337cd6.jpg',
  'msi pro z790-a max wifi':
    'https://media.ldlc.com/r1600/ld/products/00/06/07/46/LD0006074666.jpg',
  'noctua nh-d15':
    'https://www.trippodo.com/1044726-large_default/noctua-nh-d15-computer-cooling-system-processor-cooler-14-cm-beige-brown-steel.jpg',
  'nzxt h5 flow':
    'https://www.techspot.com/images/products/2022/cases/org/2022-11-14-product-5.jpg',
  'nzxt kraken 240':
    'https://nzxt.com/cdn/shop/files/01_kraken_black_fp-fans_240_603130e9-25c4-4fca-9962-873187c8d0b4.png?v=1744881181&width=1800',
  'phanteks eclipse g360a':
    'https://www.cybertek.fr/images_produits/008ca9c0-0615-4768-8e0d-7bfcccb328c0.jpg',
  'samsung 990 pro 1tb':
    'https://www.tnc.com.vn/uploads/product/duyen2021/o-cung-ssd-1tb-samsung-990-pro-nvme-m.2-mz-v9p1t0bw.jpg',
  'samsung 990 pro 2tb':
    'https://images.samsung.com/kdp/goods/2022/09/21/2142dd96-e1df-4364-8893-185ded5f5c7f.png',
  'seagate barracuda 2tb':
    'https://www.jetcom.co.th/_content_files/TH/product_gallery/A5867E57-1E7D-8BC6-0BD5-69A4345643B5.png',
  'seasonic focus gx-850':
    'https://products.autobuy.tw/IA1307220066821_o.jpg',
  'teamgroup t-force delta ddr5 6000 32gb':
    'https://thumb.pccomponentes.com/w-530-530/articles/1065/10657909/2256-team-group-t-force-delta-rgb-ddr5-6000mhz-32gb-2x16gb-cl30-8e36dbff-0cc9-4201-872c-a4643ee0744d.jpg',
  'teamgroup t-force vulcan z ddr4 3200 16gb':
    'https://nguyencongpc.vn/media/product/250-21885-memoria-ram-teamgroup-16gb-ddr4-t-force-vulcan-z-gray-3200mhz-tlzgd416g3200hc16f01.jpg',
  'thermalright assassin x 120 se':
    'https://m.media-amazon.com/images/I/61yEAsYRocL._SL1500_.jpg',
  'thermalright peerless assassin 120 se':
    'https://cdn.akakce.com/z/thermalright/thermalright-peerless-assassin-120-se-cpu-tl-c12c.jpg',
  'thermaltake toughpower gf3 1200w':
    'https://m.media-amazon.com/images/I/81cWMYTIhdL._AC_SL1500_.jpg',
  'western digital wd black sn850x 1tb':
    'https://www.kakto.pl/img/imagecache/122001-123000/1000x1000/product-media/122001-123000/Western-Digital-Dysk-SSD-Black-1TB-SN850X-NVMe-M-2-PCIe-Gen4-2280-1358214-1000x1000-nobckgr.webp',
  'western digital wd blue 4tb':
    'https://alpha-project-new.s3.us-east-2.amazonaws.com/production/uploads/1152485/WD40EZAX.webp',
  'western digital wd blue sn580 1tb':
    'https://www.sandisk.com/content/dam/store/en-us/assets/products/internal-storage/wd-blue-sn580-nvme-ssd/gallery/wd-blue-sn580-nvme-ssd-1tb-front.png.thumb.1280.1280.png'
};

// @ts-ignore
export function getProductImage(item) {
  // @ts-ignore
  return verifiedPhotos[photoKey(item)] || '';
}
