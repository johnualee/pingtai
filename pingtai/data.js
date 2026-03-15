// 丰泽区应急物资管理平台 - 数据层
const DB = {
  warehouses: [
    { id: 'xm', name: '霞美仓库' },
    { id: 'zy', name: '状元阁仓库' }
  ],

  categories: [
    { id: 'fxwz',   name: '防汛物资' },
    { id: 'slfhwz', name: '森林防火物资' },
    { id: 'jiuzhu', name: '抢险救援装备' },
    { id: 'jijiu',  name: '急救援装备' }
  ],

  // 物资列表（每条记录是一件物资）
  // id, warehouseId, category, name, brand, unit, qty, unitPrice, purchaseDate, remark
  items: [
    // ===== 霞美仓库 - 防汛物资 =====
    { id: 1,  warehouseId: 'xm', category: 'fxwz',   name: '防汛子母拦水坝', brand: 'FH66',        unit: '套',   qty: 41,    unitPrice: 700,    purchaseDate: '2024-05-31', remark: '' },
    { id: 2,  warehouseId: 'xm', category: 'fxwz',   name: '编织袋',         brand: '80*50CM',     unit: '条',   qty: 10000, unitPrice: 1.6,    purchaseDate: '',           remark: '' },
    { id: 3,  warehouseId: 'xm', category: 'fxwz',   name: '发电机',         brand: 'KN-8KW',      unit: '台',   qty: 4,     unitPrice: 10200,  purchaseDate: '2024-10-07', remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    { id: 4,  warehouseId: 'xm', category: 'fxwz',   name: '抽水泵',         brand: 'ZL-095',      unit: '台',   qty: 1,     unitPrice: 16850,  purchaseDate: '',           remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    { id: 5,  warehouseId: 'xm', category: 'fxwz',   name: '油锯',           brand: 'XF59CC',      unit: '把',   qty: 10,    unitPrice: 1720,   purchaseDate: '',           remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    { id: 6,  warehouseId: 'xm', category: 'fxwz',   name: '除湿机',         brand: 'DK-90',       unit: '台',   qty: 1,     unitPrice: 2650,   purchaseDate: '',           remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    { id: 7,  warehouseId: 'xm', category: 'fxwz',   name: '救生衣',         brand: 'HK110',       unit: '件',   qty: 100,   unitPrice: 588,    purchaseDate: '',           remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    { id: 8,  warehouseId: 'xm', category: 'fxwz',   name: '沙袋',           brand: 'DX-37',       unit: '个',   qty: 10000, unitPrice: 5.8,    purchaseDate: '',           remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    { id: 9,  warehouseId: 'xm', category: 'fxwz',   name: '防水导水布袋',   brand: 'JX600',       unit: '个',   qty: 2000,  unitPrice: 17.3,   purchaseDate: '',           remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    { id: 10, warehouseId: 'xm', category: 'fxwz',   name: '防水布',         brand: 'HY300',       unit: '平方米', qty: 600, unitPrice: 5.8,    purchaseDate: '',           remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    { id: 11, warehouseId: 'xm', category: 'fxwz',   name: '救生圈',         brand: '5556',        unit: '个',   qty: 70,    unitPrice: 87,     purchaseDate: '',           remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    { id: 12, warehouseId: 'xm', category: 'fxwz',   name: '铜锹',           brand: 'RF1561',      unit: '把',   qty: 50,    unitPrice: 152,    purchaseDate: '',           remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    { id: 13, warehouseId: 'xm', category: 'fxwz',   name: '手摇报警器',     brand: 'ST-200',      unit: '个',   qty: 30,    unitPrice: 244,    purchaseDate: '',           remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    { id: 14, warehouseId: 'xm', category: 'fxwz',   name: '防汛铁铲',       brand: 'BLH12*10',    unit: '把',   qty: 20,    unitPrice: 253,    purchaseDate: '',           remark: '全市综合减灾应急示范社区2024年霞美应急站援助捐赠装备采购项目配置物资' },
    // 霞美仓库 - 森林防火物资
    { id: 15, warehouseId: 'xm', category: 'slfhwz', name: '背负式机动喷雾机', brand: '5788TF',    unit: '台',   qty: 8,     unitPrice: 4900,   purchaseDate: '2024-05-31', remark: '' },
    { id: 16, warehouseId: 'xm', category: 'slfhwz', name: '油锯',            brand: '奥驰5255',   unit: '把',   qty: 2,     unitPrice: 3850,   purchaseDate: '',           remark: '' },
    { id: 17, warehouseId: 'xm', category: 'slfhwz', name: '多功能打枝锯',    brand: '单双头6025', unit: '把',   qty: 3,     unitPrice: 2380,   purchaseDate: '',           remark: '包含1台打枝锯6025，2台' },
    { id: 18, warehouseId: 'xm', category: 'slfhwz', name: 'TAILIN发电机',   brand: '',            unit: '台',   qty: 1,     unitPrice: 4900,   purchaseDate: '',           remark: '黑色款式' },
    { id: 19, warehouseId: 'xm', category: 'slfhwz', name: '便携式发电机',    brand: '6MF-A',      unit: '台',   qty: 3,     unitPrice: 4900,   purchaseDate: '',           remark: '' },
    // 霞美仓库 - 抢险救援装备
    { id: 20, warehouseId: 'xm', category: 'jiuzhu', name: '通用指挥侦察无人机', brand: 'FB-600F3大疆经纬', unit: '架', qty: 2, unitPrice: 4500,  purchaseDate: '2024-09-22', remark: '新增' },
    { id: 21, warehouseId: 'xm', category: 'jiuzhu', name: '森林防火水泵',    brand: 'JSD-W35/6.7-4DS-4', unit: '台', qty: 3, unitPrice: 65000, purchaseDate: '2024-09-27', remark: '新增' },
    { id: 22, warehouseId: 'xm', category: 'jiuzhu', name: '水域救援装备',    brand: '待定型号',    unit: '套',   qty: 30,    unitPrice: 14500,  purchaseDate: '2024-09-23', remark: '新增' },
    { id: 23, warehouseId: 'xm', category: 'jiuzhu', name: '遥控救援圈',      brand: 'R2 PRO大疆Z版', unit: '套', qty: 6,   unitPrice: 18500,  purchaseDate: '2024-09-23', remark: '新增' },
    { id: 24, warehouseId: 'xm', category: 'jiuzhu', name: '正压式呼吸器',    brand: 'GJ-QD-15',   unit: '套',   qty: 2,     unitPrice: 38169,  purchaseDate: '2024-10-07', remark: '新增' },
    { id: 25, warehouseId: 'xm', category: 'jiuzhu', name: '成套移动液压破拆工具组', brand: 'SP740B/S335B/R450B', unit: '套', qty: 3, unitPrice: 87118, purchaseDate: '', remark: '新增' },
    { id: 26, warehouseId: 'xm', category: 'jiuzhu', name: '音频探测仪（雷达搜索探测仪）', brand: 'Search-III', unit: '台', qty: 1, unitPrice: 222526, purchaseDate: '', remark: '新增' },

    // ===== 状元阁仓库 - 防汛物资 =====
    { id: 101, warehouseId: 'zy', category: 'fxwz',   name: '4寸水泵',        brand: '雅马哈/YC100B',     unit: '台',  qty: 2,  unitPrice: 2000,   purchaseDate: '2024-01-01', remark: '' },
    { id: 102, warehouseId: 'zy', category: 'fxwz',   name: '油锯',           brand: '斯蒂尔/9800',       unit: '把',  qty: 8,  unitPrice: 300,    purchaseDate: '2024-01-01', remark: '' },
    { id: 103, warehouseId: 'zy', category: 'fxwz',   name: '防汛抗旱安全绳索小包', brand: '达因/LF-6', unit: '包',  qty: 96, unitPrice: 30,     purchaseDate: '2024-01-01', remark: '' },
    { id: 104, warehouseId: 'zy', category: 'fxwz',   name: '双路液压泵站',   brand: 'HP28B0301',         unit: '台',  qty: 1,  unitPrice: 349865, purchaseDate: '2024-01-01', remark: '包含一台8柱塞液压泵（JRP500），一台液压控制箱（JR0125），5条水带（JR35181）' },
    { id: 105, warehouseId: 'zy', category: 'fxwz',   name: '皮划艇',         brand: 'FK420',             unit: '艘',  qty: 2,  unitPrice: 13900,  purchaseDate: '2024-01-01', remark: '' },
    { id: 106, warehouseId: 'zy', category: 'fxwz',   name: '绳索救援套装',   brand: 'BL310',             unit: '套',  qty: 2,  unitPrice: 4150,   purchaseDate: '2024-01-01', remark: '' },
    { id: 107, warehouseId: 'zy', category: 'fxwz',   name: '泥泵',           brand: 'D1*1.6',            unit: '台',  qty: 1,  unitPrice: 10550,  purchaseDate: '2024-01-01', remark: '' },
    { id: 108, warehouseId: 'zy', category: 'fxwz',   name: '除湿机',         brand: 'DK-90',             unit: '台',  qty: 1,  unitPrice: 2650,   purchaseDate: '2024-01-01', remark: '' },
    { id: 109, warehouseId: 'zy', category: 'fxwz',   name: '水位探测仪',     brand: 'JC-CSL01',          unit: '台',  qty: 1,  unitPrice: 6180,   purchaseDate: '2024-01-01', remark: '' },
    { id: 110, warehouseId: 'zy', category: 'fxwz',   name: '夜视仪',         brand: 'HP0545',            unit: '台',  qty: 1,  unitPrice: 3300,   purchaseDate: '2024-01-01', remark: '' },
    { id: 111, warehouseId: 'zy', category: 'fxwz',   name: '应急电源',       brand: 'LT-ACDN-1000',      unit: '台',  qty: 2,  unitPrice: 3130,   purchaseDate: '2024-01-01', remark: '' },
    { id: 112, warehouseId: 'zy', category: 'fxwz',   name: '头灯',           brand: 'M5130',             unit: '个',  qty: 10, unitPrice: 327,    purchaseDate: '2024-01-01', remark: '' },
    { id: 113, warehouseId: 'zy', category: 'fxwz',   name: '手电',           brand: '310J',              unit: '个',  qty: 50, unitPrice: 68,     purchaseDate: '2024-01-01', remark: '' },
    { id: 114, warehouseId: 'zy', category: 'fxwz',   name: '水上安全圈',     brand: 'HFZDMQQ',           unit: '个',  qty: 50, unitPrice: 556,    purchaseDate: '2024-01-01', remark: '' },
    { id: 115, warehouseId: 'zy', category: 'fxwz',   name: '救援头盔',       brand: 'WZ-SA TK',          unit: '顶',  qty: 30, unitPrice: 244,    purchaseDate: '2024-01-01', remark: '' },
    { id: 116, warehouseId: 'zy', category: 'fxwz',   name: '雨衣（套装）',   brand: 'YH-28',             unit: '套',  qty: 100,unitPrice: 125,    purchaseDate: '2024-01-01', remark: '' },
    { id: 117, warehouseId: 'zy', category: 'fxwz',   name: '雨鞋',           brand: 'LXM38',             unit: '双',  qty: 100,unitPrice: 49,     purchaseDate: '2024-01-01', remark: '' },
    { id: 118, warehouseId: 'zy', category: 'fxwz',   name: '雨伞',           brand: '108S-1',            unit: '把',  qty: 100,unitPrice: 39,     purchaseDate: '2024-01-01', remark: '' },
    { id: 119, warehouseId: 'zy', category: 'fxwz',   name: '担架',           brand: '2902-SS',           unit: '副',  qty: 20, unitPrice: 29,     purchaseDate: '2024-01-01', remark: '' },
    { id: 120, warehouseId: 'zy', category: 'fxwz',   name: '镰刀',           brand: '1713',              unit: '把',  qty: 50, unitPrice: 58,     purchaseDate: '2024-01-01', remark: '' },
    { id: 121, warehouseId: 'zy', category: 'fxwz',   name: '铁锹',           brand: '10S',               unit: '把',  qty: 50, unitPrice: 48,     purchaseDate: '2024-01-01', remark: '' },
    { id: 122, warehouseId: 'zy', category: 'fxwz',   name: '探照灯',         brand: '50W',               unit: '个',  qty: 6,  unitPrice: 415,    purchaseDate: '2025-01-13', remark: '' },
    { id: 123, warehouseId: 'zy', category: 'fxwz',   name: '手摇报警器',     brand: 'SY-200A',           unit: '个',  qty: 7,  unitPrice: 275,    purchaseDate: '2025-01-13', remark: '' },
    { id: 124, warehouseId: 'zy', category: 'fxwz',   name: '铜锹',           brand: '32CM',              unit: '把',  qty: 12, unitPrice: 400,    purchaseDate: '2025-01-13', remark: '' },
    { id: 125, warehouseId: 'zy', category: 'fxwz',   name: '安全绳',         brand: '8MM*30M',           unit: '条',  qty: 21, unitPrice: 65,     purchaseDate: '2025-01-13', remark: '' },
    { id: 126, warehouseId: 'zy', category: 'fxwz',   name: '水域救援套装',   brand: '待定型号（浅橙色）', unit: '套',  qty: 2,  unitPrice: 32500,  purchaseDate: '2024-09-23', remark: '新增' },
    { id: 127, warehouseId: 'zy', category: 'fxwz',   name: '遥控救援圈',     brand: 'R2 PRO大疆Z版',     unit: '套',  qty: 2,  unitPrice: 18500,  purchaseDate: '2024-09-23', remark: '' },
    { id: 128, warehouseId: 'zy', category: 'fxwz',   name: '移动式应急照明平台', brand: 'YJ6117（带夹紧）', unit: '套', qty: 15, unitPrice: 3900,  purchaseDate: '2024-09-26', remark: '' },
    { id: 129, warehouseId: 'zy', category: 'fxwz',   name: '应急发电机组',   brand: 'BC-50GF（上柴动力）', unit: '台', qty: 2, unitPrice: 45000,  purchaseDate: '2024-09-22', remark: '' },
    { id: 130, warehouseId: 'zy', category: 'fxwz',   name: '通用指挥侦察无人机', brand: 'FB-600F3大疆经纬', unit: '架', qty: 2, unitPrice: 4500,  purchaseDate: '2024-09-22', remark: '' },
    { id: 131, warehouseId: 'zy', category: 'fxwz',   name: '森林防火水泵',   brand: 'JSD-W35/6.7-4DS-4', unit: '台',  qty: 1,  unitPrice: 65000,  purchaseDate: '2024-09-27', remark: '' },
    { id: 132, warehouseId: 'zy', category: 'fxwz',   name: '油锯',           brand: '2GC-2（伐木之锋）',  unit: '台',  qty: 2,  unitPrice: 2100,   purchaseDate: '2024-09-22', remark: '' },
    { id: 133, warehouseId: 'zy', category: 'fxwz',   name: '多功能破障还田机', brand: 'HHZH-40（机改版）', unit: '台', qty: 1, unitPrice: 450000, purchaseDate: '2024-09-23', remark: '' },
    // 状元阁仓库 - 森林防火物资
    { id: 201, warehouseId: 'zy', category: 'slfhwz', name: '锄头',           brand: '',              unit: '把',  qty: 23, unitPrice: 300,  purchaseDate: '2024-05-31', remark: '' },
    { id: 202, warehouseId: 'zy', category: 'slfhwz', name: '手提工具箱',     brand: 'TG-1420',       unit: '支',  qty: 120,unitPrice: 60,   purchaseDate: '2024-05-31', remark: '' },
    { id: 203, warehouseId: 'zy', category: 'slfhwz', name: '手动细水雾枪',   brand: '',              unit: '支',  qty: 19, unitPrice: 85,   purchaseDate: '2024-05-31', remark: '' },
    { id: 204, warehouseId: 'zy', category: 'slfhwz', name: '多功能电动细水雾枪', brand: '3WZ-20/XF-20H', unit: '支', qty: 38, unitPrice: 365, purchaseDate: '2024-05-31', remark: '' },
    { id: 205, warehouseId: 'zy', category: 'slfhwz', name: '背负式机动喷雾机', brand: '5788TF',      unit: '台',  qty: 5,  unitPrice: 4900, purchaseDate: '2024-05-31', remark: '' },
    { id: 206, warehouseId: 'zy', category: 'slfhwz', name: '油锯',           brand: 'STIHL CBG86C/骑士18型', unit: '把', qty: 3, unitPrice: 3550, purchaseDate: '2024-05-31', remark: 'STIHL CBG86C 1把，骑士型18型 2把' },
    { id: 207, warehouseId: 'zy', category: 'slfhwz', name: '小型式背负式打草机Husqvarna', brand: '525BX', unit: '台', qty: 3, unitPrice: 3550, purchaseDate: '2024-05-31', remark: '' },
    { id: 208, warehouseId: 'zy', category: 'slfhwz', name: '背负式打草机Zenoah', brand: 'HB2302',   unit: '台',  qty: 1,  unitPrice: 3550, purchaseDate: '2024-05-31', remark: '' },
    { id: 209, warehouseId: 'zy', category: 'slfhwz', name: '单斜杠折叠水袋', brand: '2层款',        unit: '个',  qty: 2,  unitPrice: 2300, purchaseDate: '2024-05-31', remark: '' },
    { id: 210, warehouseId: 'zy', category: 'slfhwz', name: '水带接头75型',   brand: '接头75mm/接头65mm', unit: '个', qty: 15, unitPrice: 275, purchaseDate: '2024-05-31', remark: '7个接头75mm，8个接头65mm' },
    { id: 211, warehouseId: 'zy', category: 'slfhwz', name: '多功能铝工具',   brand: '',             unit: '把',  qty: 8,  unitPrice: 610,  purchaseDate: '2024-05-31', remark: '' },
    { id: 212, warehouseId: 'zy', category: 'slfhwz', name: '全能燃森林防火鞋', brand: 'NBT-FHX-02（泰库弗）', unit: '双', qty: 3, unitPrice: 260, purchaseDate: '2024-06-06', remark: '' },
    { id: 213, warehouseId: 'zy', category: 'slfhwz', name: '紧急应急背包',   brand: 'ZY-X09（应急版）', unit: '个', qty: 30, unitPrice: 550, purchaseDate: '2024-06-06', remark: '' },
    { id: 214, warehouseId: 'zy', category: 'slfhwz', name: '消防员专用背包', brand: 'CB-YHP02（消防版）', unit: '个', qty: 30, unitPrice: 73, purchaseDate: '2024-06-06', remark: '' },
    { id: 215, warehouseId: 'zy', category: 'slfhwz', name: '帐篷',           brand: 'SQ-TCJ16（双人帐）', unit: '顶', qty: 1, unitPrice: 17500, purchaseDate: '2024-06-06', remark: '' },
    { id: 216, warehouseId: 'zy', category: 'slfhwz', name: '绳子',           brand: 'CB-KD01（消防版）', unit: '条', qty: 30, unitPrice: 26, purchaseDate: '2024-06-06', remark: '' },
    { id: 217, warehouseId: 'zy', category: 'slfhwz', name: '森林防火压水机',  brand: 'SFBB13/2（手提款）', unit: '台', qty: 1, unitPrice: 27050, purchaseDate: '2024-06-06', remark: '' },
    { id: 218, warehouseId: 'zy', category: 'slfhwz', name: '阻燃鸭舌帽',     brand: '综合彩布',      unit: '顶',  qty: 8,  unitPrice: 26.5, purchaseDate: '2025-01-13', remark: '' },
    { id: 219, warehouseId: 'zy', category: 'slfhwz', name: '防护服',         brand: 'YGF202',       unit: '套',  qty: 13, unitPrice: 230,  purchaseDate: '2025-01-13', remark: '' },
    { id: 220, warehouseId: 'zy', category: 'slfhwz', name: '防护头盔',       brand: '',             unit: '顶',  qty: 5,  unitPrice: 131,  purchaseDate: '2025-01-13', remark: '' },
    { id: 221, warehouseId: 'zy', category: 'slfhwz', name: '防护鞋',         brand: '',             unit: '双',  qty: 13, unitPrice: 150,  purchaseDate: '2025-01-13', remark: '' },
    { id: 222, warehouseId: 'zy', category: 'slfhwz', name: '防护鞋',         brand: '',             unit: '双',  qty: 12, unitPrice: 170,  purchaseDate: '2025-01-13', remark: '黑色' },
    { id: 223, warehouseId: 'zy', category: 'slfhwz', name: '森林双肩包',     brand: '',             unit: '个',  qty: 5,  unitPrice: 70,   purchaseDate: '2025-01-13', remark: '' },
    { id: 224, warehouseId: 'zy', category: 'slfhwz', name: '阻燃手套',       brand: '',             unit: '双',  qty: 81, unitPrice: 30,   purchaseDate: '2025-01-13', remark: '' },
    { id: 225, warehouseId: 'zy', category: 'slfhwz', name: '背负高吹风机',   brand: 'BGA85',        unit: '台',  qty: 1,  unitPrice: 4999, purchaseDate: '2025-01-13', remark: '' },
    { id: 226, warehouseId: 'zy', category: 'slfhwz', name: '对讲机',         brand: '',             unit: '台',  qty: 14, unitPrice: 450,  purchaseDate: '2025-01-13', remark: '摩托罗拉4台，汉摩联通10台' },
    { id: 227, warehouseId: 'zy', category: 'slfhwz', name: '森林防火布',     brand: 'T型*10米/卷',  unit: '卷',  qty: 30, unitPrice: 350,  purchaseDate: '2025-02-06', remark: '' },
    { id: 228, warehouseId: 'zy', category: 'slfhwz', name: '腰斧训练套装',   brand: '',             unit: '套',  qty: 11, unitPrice: 77,   purchaseDate: '2025-02-06', remark: '' },
    { id: 229, warehouseId: 'zy', category: 'slfhwz', name: '通用指挥侦察无人机', brand: 'FB-600F3大疆经纬', unit: '架', qty: 2, unitPrice: 4500, purchaseDate: '2024-09-22', remark: '' },
    { id: 230, warehouseId: 'zy', category: 'slfhwz', name: '森林防火水泵',   brand: 'JSD-W35/6.7-4DS-4', unit: '台', qty: 1, unitPrice: 65000, purchaseDate: '2024-09-27', remark: '' },
    { id: 231, warehouseId: 'zy', category: 'slfhwz', name: '油锯',           brand: '2GC-2（伐木之锋）', unit: '台', qty: 2, unitPrice: 2100, purchaseDate: '2024-09-22', remark: '' },
    { id: 232, warehouseId: 'zy', category: 'slfhwz', name: '多功能破障还田机', brand: 'HHZH-40（机改版）', unit: '台', qty: 1, unitPrice: 450000, purchaseDate: '2024-09-23', remark: '' },
    { id: 233, warehouseId: 'zy', category: 'slfhwz', name: '救援服装',       brand: '待定型号（威路泰）', unit: '套', qty: 30, unitPrice: 3400, purchaseDate: '2024-09-23', remark: '总计：救援头盔29顶，救援马甲27件，救援服装30件，应急鞋囊30件，救援保暖鞋30双' },
    // 状元阁仓库 - 急救装备
    { id: 301, warehouseId: 'zy', category: 'jijiu',  name: '多功能侦检仪',   brand: 'XZDSJ-1（多用）', unit: '台', qty: 1, unitPrice: 108409, purchaseDate: '2024-10-07', remark: '' },
    { id: 302, warehouseId: 'zy', category: 'jijiu',  name: '生命探测热成像仪', brand: 'HR160S（英特诺）', unit: '台', qty: 2, unitPrice: 1900, purchaseDate: '2024-09-23', remark: '' },
    { id: 303, warehouseId: 'zy', category: 'jijiu',  name: '折叠式心肺复苏机', brand: 'CD4（多功能）', unit: '台', qty: 2, unitPrice: 1450, purchaseDate: '2024-09-23', remark: '' },
    { id: 304, warehouseId: 'zy', category: 'jijiu',  name: '便携式除颤仪',   brand: 'LeAED D100（美联企）', unit: '台', qty: 10, unitPrice: 14000, purchaseDate: '2024-09-26', remark: '' }
  ],

  // 出入库记录
  transactions: [
    { id: 1,  itemId: 1,   type: 'in',  qty: 41,  date: '2024-05-31', operator: '张三', reason: '采购入库', remark: '' },
    { id: 2,  itemId: 101, type: 'in',  qty: 2,   date: '2024-01-01', operator: '李四', reason: '采购入库', remark: '' },
    { id: 3,  itemId: 104, type: 'in',  qty: 1,   date: '2024-01-01', operator: '李四', reason: '采购入库', remark: '' },
    { id: 4,  itemId: 7,   type: 'out', qty: 5,   date: '2025-06-15', operator: '王五', reason: '应急调拨', remark: '支援南安市' },
    { id: 5,  itemId: 116, type: 'out', qty: 20,  date: '2025-07-10', operator: '张三', reason: '演练使用', remark: '区级联合演练' }
  ],

  _nextId: 400,
  _nextTxId: 10,

  // ------- CRUD 方法 -------
  getWarehouses() { return this.warehouses; },
  getCategories() { return this.categories; },

  getItems(filter = {}) {
    let list = [...this.items];
    if (filter.warehouseId) list = list.filter(i => i.warehouseId === filter.warehouseId);
    if (filter.category)    list = list.filter(i => i.category === filter.category);
    if (filter.keyword) {
      const kw = filter.keyword.toLowerCase();
      list = list.filter(i =>
        i.name.toLowerCase().includes(kw) ||
        i.brand.toLowerCase().includes(kw) ||
        i.remark.toLowerCase().includes(kw)
      );
    }
    return list;
  },

  getItem(id) { return this.items.find(i => i.id === id); },

  addItem(data) {
    const item = { id: this._nextId++, ...data };
    this.items.push(item);
    return item;
  },

  updateItem(id, data) {
    const idx = this.items.findIndex(i => i.id === id);
    if (idx === -1) return null;
    this.items[idx] = { ...this.items[idx], ...data };
    return this.items[idx];
  },

  deleteItem(id) {
    const idx = this.items.findIndex(i => i.id === id);
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  },

  // 出入库
  getTransactions(filter = {}) {
    let list = [...this.transactions];
    if (filter.itemId)      list = list.filter(t => t.itemId === filter.itemId);
    if (filter.warehouseId) {
      const ids = new Set(this.items.filter(i => i.warehouseId === filter.warehouseId).map(i => i.id));
      list = list.filter(t => ids.has(t.itemId));
    }
    if (filter.type)        list = list.filter(t => t.type === filter.type);
    return list.sort((a, b) => b.date.localeCompare(a.date));
  },

  addTransaction(data) {
    const tx = { id: this._nextTxId++, ...data, date: data.date || new Date().toISOString().slice(0,10) };
    // 同步更新库存
    const item = this.getItem(tx.itemId);
    if (item) {
      if (tx.type === 'in')  item.qty += tx.qty;
      if (tx.type === 'out') item.qty = Math.max(0, item.qty - tx.qty);
    }
    this.transactions.push(tx);
    return tx;
  },

  getWarehouseName(id) { return (this.warehouses.find(w => w.id === id) || {}).name || id; },
  getCategoryName(id)  { return (this.categories.find(c => c.id === id) || {}).name || id; },

  stats() {
    const result = {};
    for (const w of this.warehouses) {
      const wItems = this.items.filter(i => i.warehouseId === w.id);
      result[w.id] = {
        name: w.name,
        totalTypes: wItems.length,
        totalQty: wItems.reduce((s, i) => s + (Number(i.qty) || 0), 0),
        totalValue: wItems.reduce((s, i) => s + (Number(i.qty) || 0) * (Number(i.unitPrice) || 0), 0)
      };
    }
    return result;
  }
};
