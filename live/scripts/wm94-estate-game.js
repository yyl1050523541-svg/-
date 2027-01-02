
/* ============================================================================
 * 《全民魔女1994》空岛庭院 v2 · 独立全屏模拟养成前端 (wm94-estate-game.js)
 * ============================================================================ */
(function () {
  'use strict';

  var DATA = {"version":2,"stages":[{"stage":1,"id":"stage1_workshop","name":"I 阶 · 南城浮空小工坊","stars":[1,2],"reqStar":1,"baseAp":3,"areaLabel":"0.2 公顷 · 坚果别墅外延实验小院","desc":"以家庭浮空小院和临街药水柜台起家的精致小工坊，熬药、种草、攒下第一桶金。","unlockSummary":"初始开放 5 处庭院地标 · 每日晴昼/星夜各 3 AP · 矿洞 1～2 层","dayAsset":"estate_s1_day","nightAsset":"estate_s1_night","fallbackLoc":"nut_villa"},{"stage":2,"id":"stage2_gaia_camp","name":"II 阶 · 盖娅基地车拓荒营地","stars":[3,4],"reqStar":3,"baseAp":4,"areaLabel":"4.5 公顷 · 浮空山外环拓荒平台","desc":"展开织女族基地车与洛可可自动采矿机，搭起蒸汽温室与合同技工营，正式步入规模经营。","unlockSummary":"每时段 AP 上限升至 4 · 换装 II 阶基地车日夜全景 · 解锁「仆从军与技工营」与矿洞第 3 层","dayAsset":"estate_s2_day","nightAsset":"estate_s2_night","fallbackLoc":"floating_mountain"},{"stage":3,"id":"stage3_sky_island","name":"III 阶 · 32公顷晴空雏形空岛","stars":[5,6,7],"reqStar":5,"baseAp":5,"areaLabel":"32 公顷 · 南城高空私域浮岛","desc":"铺满四季魔导草毯，立起药浴温泉塔、晒猫池与密网奥法核心密室，远近魔女慕名而来。","unlockSummary":"每时段 AP 上限升至 5 · 换装 III 阶晴空浮岛日夜全景 · 解锁「密网奥法核心密室」与古龙矿洞第 4 层","dayAsset":"estate_s3_day","nightAsset":"estate_s3_night","fallbackLoc":"peach_island"},{"stage":4,"id":"stage4_grand_domain","name":"IV 阶 · 200公顷盛景空岛领地","stars":[8,9,10],"reqStar":8,"baseAp":6,"areaLabel":"200 公顷 · 传奇空岛商业与奇观领地","desc":"猫尔柯克德子代巨树与漩涡内湖坐镇中央，猫尔夫球场、雾畔猫市、星穹飞艇港与斯巴达防空营交相辉映。","unlockSummary":"每时段 AP 上限升至 6 · 换装 IV 阶盛景奇观日夜全景 · 解锁「猫尔柯克德奇观域」与「星穹飞艇商业港」","dayAsset":"estate_s4_day","nightAsset":"estate_s4_night","fallbackLoc":"peach_island"}],"starTargets":[{"star":1,"stage":1,"rev":0,"build":0,"order":50,"explore":0,"rewardCash":1500,"title":"一星 · 挂牌小工坊"},{"star":2,"stage":1,"rev":6500,"build":6,"order":55,"explore":15,"rewardCash":3500,"title":"二星 · 巷口名店"},{"star":3,"stage":2,"rev":18000,"build":11,"order":60,"explore":35,"rewardCash":8000,"title":"三星 · 盖娅拓荒营"},{"star":4,"stage":2,"rev":38000,"build":16,"order":62,"explore":65,"rewardCash":14000,"title":"四星 · 南城明星工坊"},{"star":5,"stage":3,"rev":75000,"build":22,"order":66,"explore":100,"rewardCash":24000,"title":"五星 · 晴空雏形岛主"},{"star":6,"stage":3,"rev":130000,"build":27,"order":70,"explore":145,"rewardCash":38000,"title":"六星 · 协会模范领地"},{"star":7,"stage":3,"rev":210000,"build":31,"order":72,"explore":195,"rewardCash":55000,"title":"七星 · 浮空商贸枢纽"},{"star":8,"stage":4,"rev":330000,"build":35,"order":75,"explore":250,"rewardCash":80000,"title":"八星 · 奇观空岛领主"},{"star":9,"stage":4,"rev":500000,"build":38,"order":78,"explore":320,"rewardCash":120000,"title":"九星 · 南城黄金地标"},{"star":10,"stage":4,"rev":750000,"build":40,"order":82,"explore":400,"rewardCash":200000,"title":"十星 · 传奇盛景庭院"}],"plots":[{"id":"counter","name":"临街魔导柜台","stageNames":["临街药水柜台","基地车商贸大厅","雾畔精品交易廊","雾畔猫市总馆"],"spotBg":"estate_spot_counter","role":"招待","staffId":"nuorong","x":53,"y":59,"stagePos":{"1":{"day":[53,59],"night":[53,59]},"2":{"day":[72,67],"night":[58,49]},"3":{"day":[23,65],"night":[43,50]},"4":{"day":[31,68],"night":[48,62]}},"unlockStage":1,"unlockedByDefault":true,"deedTotal":0,"deedParts":0,"maxLv":5,"upgradeCosts":[0,1200,3200,7500,16000,32000],"workUnits":[0,1,2,2,3,3],"baseGuests":4,"guestPerLv":2,"desc":"每日迎客与陈列魔药/药膳的门面，等级越高每日登门主顾越多、货架容量越大。","specs":{"a":{"id":"lively_hall","name":"热闹大堂","desc":"每日客流量 +35%，更适合走量热卖与快速清仓。"},"b":{"id":"vip_salon","name":"精品雅座","desc":"客单成交价 +35%，高阶孤品与稀膳溢价更高。"}}},{"id":"alchemy_room","name":"自由炼金坩埚间","stageNames":["地下药水熬制间","双联蒸汽炼金舱","丹道星轨精炼室","贤者多釜炼金殿"],"spotBg":"estate_spot_alchemy","role":"炼金","staffId":"chili","x":66,"y":36,"stagePos":{"1":{"day":[66,36],"night":[50,34]},"2":{"day":[40,42],"night":[31,65]},"3":{"day":[51,48],"night":[58,37]},"4":{"day":[76,51],"night":[37,48]}},"unlockStage":1,"unlockedByDefault":true,"deedTotal":0,"deedParts":0,"maxLv":5,"upgradeCosts":[0,1500,3800,8800,19000,38000],"workUnits":[0,1,2,2,3,3],"desc":"红龙丹道管事赤璃坐镇的核心炼金工坊，支持自由混合 2～3 种素材调和 22 种魔药与奇物。","specs":{"a":{"id":"fast_line","name":"快炼流水线","desc":"每次自由炼金有 50% 概率额外多产出 1 份成品。"},"b":{"id":"master_crucible","name":"极品精炼釜","desc":"质数与元素共鸣结晶异变率大幅提高，成品质价 +28%。"}}},{"id":"garden_pond","name":"灵植花圃与鱼池","stageNames":["庭院花圃与小鱼池","蒸汽恒温育植棚","四季魔导草毯池","漩涡内湖生态苑"],"spotBg":"estate_spot_garden","role":"工程","staffId":"silv","x":29,"y":26,"stagePos":{"1":{"day":[29,26],"night":[74,35]},"2":{"day":[26,74],"night":[47,32]},"3":{"day":[51,69],"night":[29,65]},"4":{"day":[50,56],"night":[26,58]}},"unlockStage":1,"unlockedByDefault":true,"deedTotal":0,"deedParts":0,"maxLv":5,"upgradeCosts":[0,1100,2900,6800,14500,29000],"workUnits":[0,1,2,2,3,3],"desc":"每日打烊自动产出炼金原料与药膳食材，稳固全岛零成本原料供给。","specs":{"a":{"id":"herb_dome","name":"四季温室花圃","desc":"每日额外产出凝霜花瓣与月见草，滋养炼金原料库。"},"b":{"id":"spirit_pond","name":"深水灵鱼池","desc":"每日稳定捕捞幽灵湾灵鱼与海盐晶，直供高价药膳。"}}},{"id":"kitchen_spa","name":"温泉药膳猫咖","stageNames":["暖灯药膳小厨房","便携温泉猫咖车","星雾药浴温泉塔","天穹猫灯温泉宫"],"spotBg":"estate_spot_kitchen","role":"招待","staffId":"nuorong","x":33,"y":68,"stagePos":{"1":{"day":[33,68],"night":[24,44]},"2":{"day":[50,81],"night":[41,45]},"3":{"day":[70,50],"night":[62,62]},"4":{"day":[58,68],"night":[67,73]}},"unlockStage":1,"unlockedByDefault":false,"deedTotal":2800,"deedParts":2,"maxLv":5,"upgradeCosts":[0,1800,4400,9800,21000,42000],"workUnits":[0,1,2,2,3,3],"desc":"糯绒主理的治愈系温泉与药膳厨房，可按当日南城行情烹饪上架热门菜单。","specs":{"a":{"id":"healing_spa","name":"疗愈温泉塔","desc":"每日打烊自动平复领地魔压 -6，治安整洁度 +3。"},"b":{"id":"night_tavern","name":"深夜星轨酒馆","desc":"夜间营业与高价酒膳营收 +45%，但每日魔压 +5。"}}},{"id":"mine_shaft","name":"异界折叠矿井口","stageNames":["微裂隙矿洞入口","洛可可自动采矿口","折叠深渊晶脉井","古龙秘窟传送信标"],"spotBg":"estate_spot_mine","role":"探索","staffId":"linfeng","x":75,"y":69,"stagePos":{"1":{"day":[75,69],"night":[76,73]},"2":{"day":[50,60],"night":[81,36]},"3":{"day":[78,27],"night":[77,43]},"4":{"day":[19,28],"night":[86,72]}},"unlockStage":1,"unlockedByDefault":false,"deedTotal":3600,"deedParts":3,"maxLv":5,"upgradeCosts":[0,2200,5200,11500,24000,48000],"workUnits":[0,1,2,2,3,3],"desc":"凛锋带队下井的扫雷挖矿入口，亲手翻格探矿获取稀有矿晶、怪核与巨额探索度。","specs":{"a":{"id":"sonar_rig","name":"洛可可钻探架","desc":"每次下矿额外自带 +1 次免费声呐安全探测与 +1 安全绳。"},"b":{"id":"deep_vein","name":"裂隙深层掘进","desc":"矿洞稀有矿晶与高价古物掉率 +45%，单格探索度 +1。"}}},{"id":"servant_camp","name":"仆从军与技工营","stageNames":["临时雇工休息室","合同技工与护卫营","领地仆从军总营","斯巴达防空要塞营"],"spotBg":"estate_spot_camp","role":"探索","staffId":"linfeng","x":22,"y":49,"stagePos":{"1":{"day":[22,49],"night":[22,49]},"2":{"day":[22,49],"night":[84,63]},"3":{"day":[31,21],"night":[84,62]},"4":{"day":[77,69],"night":[17,73]}},"unlockStage":2,"unlockedByDefault":false,"deedTotal":7500,"deedParts":3,"maxLv":5,"upgradeCosts":[0,2800,6500,14000,29000,56000],"workUnits":[0,1,2,2,3,3],"desc":"II 阶解锁！招募与编排五大原著仆从军班组（合同技工、织女工程、深渊短工、猫灯班、斯巴达护卫）。","specs":{"a":{"id":"eastern_guild","name":"东方精工营","desc":"全岛场地升级费用 -18%，日薪维护开支 -20%。"},"b":{"id":"spartan_guard","name":"斯巴达护卫团","desc":"领地治安上限大幅增强，查税与夜袭风险直接减半。"}}},{"id":"arcane_vault","name":"密网奥法核心密室","stageNames":["符文稳压地下室","地脉导流核心舱","密网奥法核心密室","星穹律令圣殿"],"spotBg":"estate_spot_vault","role":"工程","staffId":"silv","x":28,"y":45,"stagePos":{"1":{"day":[28,45],"night":[25,45]},"2":{"day":[28,45],"night":[25,45]},"3":{"day":[28,45],"night":[25,45]},"4":{"day":[24,49],"night":[50,42]}},"unlockStage":3,"unlockedByDefault":false,"deedTotal":18000,"deedParts":4,"maxLv":5,"upgradeCosts":[0,4500,9500,20000,40000,75000],"workUnits":[0,2,2,3,3,4],"desc":"III 阶解锁！收纳月末融合而成的「核心奇观律令」，统筹空岛悬浮魔力与合法税务账目。","specs":{"a":{"id":"leyline_core","name":"地脉蓄能塔","desc":"全岛经营营收与原料产出永久 +22%。"},"b":{"id":"audit_chamber","name":"合规审计密室","desc":"每日自动平息监管魔压 -8，并减少 35% 查税罚金。"}}},{"id":"cat_wonder","name":"猫尔柯克德奇观域","stageNames":["晒猫露天草坪","浮空观星露台","猫灯晒猫奇观池","猫尔柯克德巨树广场"],"spotBg":"estate_spot_wonder","role":"工程","staffId":"silv","x":50,"y":34,"stagePos":{"1":{"day":[50,34],"night":[50,26]},"2":{"day":[50,34],"night":[50,26]},"3":{"day":[50,34],"night":[50,26]},"4":{"day":[50,34],"night":[50,26]}},"unlockStage":4,"unlockedByDefault":false,"deedTotal":42000,"deedParts":4,"maxLv":5,"upgradeCosts":[0,9000,18000,36000,68000,120000],"workUnits":[0,2,2,3,3,4],"desc":"IV 阶解锁！200 公顷传奇空岛的终极地标奇观，吸引海外巨头与大魔女慕名打卡。","specs":{"a":{"id":"cat_golf","name":"猫尔夫度假城","desc":"全岛客流 +50%，每次打烊附赠高额名流小费。"},"b":{"id":"world_tree","name":"子代巨树圣域","desc":"晴昼与星夜行动力上限各额外 +1！"}}},{"id":"sky_port","name":"星穹飞艇商业港","stageNames":["云端系泊木桩","短途扫帚停机坪","高空魔导泊位","星穹飞艇商业港"],"spotBg":"estate_spot_skyport","role":"招待","staffId":"chili","x":86,"y":26,"stagePos":{"1":{"day":[86,26],"night":[65,48]},"2":{"day":[86,26],"night":[65,48]},"3":{"day":[86,26],"night":[65,48]},"4":{"day":[86,26],"night":[65,48]}},"unlockStage":4,"unlockedByDefault":false,"deedTotal":36000,"deedParts":4,"maxLv":5,"upgradeCosts":[0,8200,16500,32000,60000,108000],"workUnits":[0,2,2,3,3,4],"desc":"IV 阶解锁！直通东瀛、欧陆与南城高空航道的专属飞艇商业港，每日迎来海外大商团与稀材专递。","specs":{"a":{"id":"overseas_trade","name":"远洋免税泊位","desc":"每日打烊额外带回高阶稀材与 +28% 跨洋商单营收。"},"b":{"id":"express_fleet","name":"星辉快航船队","desc":"全岛每日额外自动推进所有在建工程 +1 工时且探索度 +8/日。"}}}],"staff":[{"id":"silv","portraitKey":"estate_silv","name":"丝缕","title":"织女族空岛总工","race":"织女族 / 梅拉系工程魔女","asset":"estate_staff_silv","fallbackPortrait":"galatea","accent":"#5A88D6","duty":"场地扩建 · 地契规划 · 花圃鱼池","quote":"「蓝图误差超过两毫米可不行哦，领主大人——这片草毯的浮力阵我再校准一遍！」","persona":"出身梅拉系织女族的 1994 南城工程魔女总管，银蓝编发配黄铜星针、湛蓝眼眸。理性温柔、条理分明、略带工科强迫症与贴心大姐姐气质，熟稔浮空岛地契报备、盖娅基地车展开与浮力阵纹；面对领主既敬业又会轻轻操心对方有没有好好休息。","topics":["空岛下一步怎么扩建最划算？","聊聊织女族与梅拉系工程趣事","蓝图画累了吧，陪你歇一会儿"],"combatProfile":{"血统":"织女族魔女（梅拉系工程一脉）","资格与职业":"A2 魔女正式资格证 ｜ 空岛总工 / 魔导建筑师","专精学派":"咒法与构装学派","魔宠":"星银测绘小偶（迷你工程构装）","魔力上限_公仑":3600,"生命上限":620,"护盾上限":12800,"特性与专长":["织女精密阵纹（护盾+12%）","快速部署结界"],"技能与法术":["法师之手（精密双持）","星银构筑壁垒（3环）","浮力稳压阵（4环）"],"装备":["黄铜星轨测绘杖（C级）","织女系轻礼装工作披肩（D+级）"],"备注":"空岛庭院总管兼首席工程师，随传随到协助领主处理南城基建、阵纹与后勤事务。"},"stats":{"工程":8,"炼金":4,"招待":5,"探索":4},"favGift":"星银齿轮","milestones":{"3":{"name":"织女速建尺","desc":"场地升级造价 -10%"},"5":{"name":"浮力省流网","desc":"花圃与鱼池每日产出 +1 份"},"7":{"name":"基地车模块","desc":"赎回分期地契费用 -12%"},"9":{"name":"织星总工印","desc":"全岛建设评分 +4，维护费 -15%"}}},{"id":"chili","portraitKey":"estate_chili","name":"赤璃","title":"红龙丹道炼金管事","race":"红龙血脉 / 丹道炼金师","asset":"estate_staff_chili","fallbackPortrait":"cheng_yu","accent":"#D45A46","duty":"自由炼金坩埚 · 奇物配比 · 质数异变","quote":"「火候差一分就少了龙息的烈劲！把那瓶凝霜露递过来，看我给你炼出结晶孤品！」","persona":"身负红龙稀血的 1994 丹道炼金师，绯红波浪长发、珊瑚色精致小龙角、熔金眼瞳。自信张扬、爱打趣又极其护短，痴迷丹道火候与稀材配比，嘴硬心软；对领主的实验脑洞总是嘴上吐槽“胡闹”手上却立刻点火帮着兜底。","topics":["今天有哪几种素材容易炼出结晶异变？","你那对小龙角平时怎么保养的？","忙了一整天，一起喝一杯解暑果酒？"],"combatProfile":{"血统":"红龙血脉魔女（炎系稀血）","资格与职业":"A2 魔女正式资格证 ｜ 丹道炼金管事","专精学派":"塑能与丹道炼金学派","魔宠":"赤鳞火蜥蜴（温炉小宠）","魔力上限_公仑":4800,"生命上限":760,"护盾上限":16200,"特性与专长":["红龙炙焰亲和（火伤+14%）","丹道瞬炼手（魔药效果+15%）"],"技能与法术":["龙息火球术（3环）","丹炉炼晶爆（4环）","炙焰魔导护壁（3环）"],"装备":["赤金龙纹炼金杖（C+级）","酒红防爆炼金礼袍（C级）"],"备注":"空岛庭院炼金室管事，精通丹道炼金与烈焰法术，嘴硬心软但关键时刻极度可靠。"},"stats":{"工程":4,"炼金":9,"招待":4,"探索":5},"favGift":"火蜥蜴结晶","milestones":{"3":{"name":"龙息稳火箍","desc":"炼金成品售价 +12%"},"5":{"name":"双釜余温诀","desc":"炼金异变（质数/共鸣）倍率提至 1.80×"},"7":{"name":"赤鳞品鉴眼","desc":"炼制 3 料配方时 35% 概率不消耗第 3 份辅材"},"9":{"name":"红龙宗师坩埚","desc":"每次炼金额外附赠 1 份随机元素精粹"}}},{"id":"nuorong","portraitKey":"estate_nuorong","name":"糯绒","title":"猫灯温泉猫咖主理","race":"星梦猫灯 / 药膳料理师","asset":"estate_staff_nuorong","fallbackPortrait":"olivia","accent":"#946CD6","duty":"临街柜台 · 药膳厨房 · 行情迎客","quote":"「喵嗷～今日午后南城偏热，冰薄荷猫灯果茶肯定卖爆哒，领主快把热销菜单挂上去呀！」","persona":"出身猫灯一脉的娇小星梦猫灯魔女，奶油淡紫蓬松长发、会散发微光的毛绒猫耳、淡紫粉瞳孔。甜软治愈、待客热情、精明管账又爱撒娇；遵守《全民魔女1994》猫灯血脉正典，放松、开心或炸毛时会自然漏出双音节「喵嗷」尾音，偶尔自称“猫”，绝不失礼。","topics":["今天南城流行什么口味的魔药茶饮？","摸摸猫耳，最近客人们都聊了些什么八卦？","今晚打烊后一起泡会儿药浴温泉吧"],"combatProfile":{"血统":"星梦猫灯魔女（长眠一脉分支 · 天然双音喵嗷）","资格与职业":"A1 魔女正式资格证 ｜ 温泉药膳猫咖主理","专精学派":"变化与治愈药膳学派","魔宠":"星雾小猫灯（迎客萌宠）","魔力上限_公仑":2400,"生命上限":560,"护盾上限":9200,"特性与专长":["猫灯暖光安抚（每轮回蓝+40）","幽灵药膳秘传（体魄补养）"],"技能与法术":["猫灯暖阳治愈术（2环）","星雾安神帘幕（3环）","猫的牵引术（秘法）"],"装备":["星缎茶室法杖（D+级）","奶油紫星光围裙礼装（D+级）"],"备注":"空岛庭院前台与温泉猫咖主理，擅长药膳料理、打听南城商情以及用暖光安抚魔压。"},"stats":{"工程":3,"炼金":5,"招待":9,"探索":4},"favGift":"猫灯灵光毛绒","milestones":{"3":{"name":"绒尾招财铃","desc":"每日登门客流量 +2 位"},"5":{"name":"保鲜霜雾柜","desc":"货架餐品保鲜期 +1 天且行情溢价 +10%"},"7":{"name":"午茶安神曲","desc":"每次互动额外降低领地魔压 -5"},"9":{"name":"猫灯暖阳招牌","desc":"打烊总营收永久额外 +15%"}}},{"id":"linfeng","portraitKey":"estate_linfeng","name":"凛锋","title":"斯巴达护卫与矿务队长","race":"斯巴达战魔女 / 异界拓荒队长","asset":"estate_staff_linfeng","fallbackPortrait":"qin_shunying","accent":"#2E967E","duty":"矿洞扫雷 · 仆从军编队 · 治安抗查","quote":"「矿道里塌方点我已经标出大概方位了。跟紧我的盾牌，挖完这批魔晶就撤！」","persona":"斯巴达防卫体系出身的高挑飒爽战魔女，银白高马尾、锐利翠绿眼眸、象牙翠金轻甲披风。冷静可靠、言简意赅、纪律严明但暗地里很照顾领主与小猫灯，被夸奖时会悄悄耳尖发红、一本正经转移话题。","topics":["折叠矿洞深处最近有什么异常波动？","防空护卫和蓝警巡查都安排妥当了吗？","难得不巡逻，摘下肩甲一起喝杯热红茶吧"],"combatProfile":{"血统":"斯巴达战魔女（高体魄近战魔导血统）","资格与职业":"A2 魔女正式资格证 ｜ 斯巴达护卫长 / 异界矿务队长","专精学派":"防护与近战塑能学派","魔宠":"寻脉矿灯鹰（折叠空间侦察宠）","魔力上限_公仑":5200,"生命上限":1180,"护盾上限":18800,"特性与专长":["斯巴达钢铁经脉（受击反抽-10%）","护队举盾（替队友分担致命伤）"],"技能与法术":["斯巴达金盾护壁（3环）","裂隙震荡枪（4环）","防空鹰眼锁定（2环）"],"装备":["符文圆盾与破甲战枪（C+级）","翠金斯巴达轻魔导甲（C+级）"],"备注":"空岛庭院护卫与异界拓荒队长，冷静干练、极重契约与纪律，对领主绝对忠诚。"},"stats":{"工程":5,"炼金":3,"招待":4,"探索":9},"favGift":"劣质魔力冰晶","milestones":{"3":{"name":"盾卫探雷杖","desc":"每次下矿免费 +1 声呐扫描次数"},"5":{"name":"铁纪巡防令","desc":"领地每日治安整洁度 +3，查税罚金 -20%"},"7":{"name":"应急牵引索","desc":"矿洞踩雷扣精力减半，保底战利品保留 85%"},"9":{"name":"空岛防空金盾","desc":"所有仆从军产能 +20%，高魔压突发危机制服率大幅提高"}}}],"servants":[{"id":"eastern_tech","name":"东方合同技工班","hireCost":1200,"dailyWage":110,"maxCount":6,"revBonus":260,"pressureDelta":-1,"orderDelta":2,"desc":"手艺精细、守约守时，稳步提升日常产出并小幅改善治安整洁。"},{"id":"weaver_crew","name":"织女族工程班","hireCost":2000,"dailyWage":170,"maxCount":5,"revBonus":420,"pressureDelta":0,"orderDelta":1,"desc":"擅长魔导流水线与温室维保，高性价比产出主力，还能加快全岛施工效率。"},{"id":"abyss_imp","name":"深渊恶魔短工队","hireCost":1500,"dailyWage":90,"maxCount":6,"revBonus":580,"pressureDelta":5,"orderDelta":-3,"desc":"工钱极低、产能惊人，但每日抬升领地魔压 +5 并拉低治安，慎防查税与闹事！"},{"id":"catlamp_pet","name":"生态猫灯与树鱼班","hireCost":1800,"dailyWage":120,"maxCount":5,"revBonus":310,"pressureDelta":-3,"orderDelta":3,"desc":"治愈系萌宠与生态小工，大幅安抚客流与魔压、提升领地口碑。"},{"id":"spartan_unit","name":"斯巴达防空护卫团","hireCost":3200,"dailyWage":240,"maxCount":4,"revBonus":180,"pressureDelta":-4,"orderDelta":6,"desc":"顶级秩序防卫力量，大幅提升治安整洁度并强力压制高魔压引发的突击事件。"}],"ingredients":[{"id":"mint_dew","name":"薄荷露","elem":"水","val":3,"buy":45,"cat":"herb","desc":"清凉基础草露，数值 3。"},{"id":"frost_petal","name":"凝霜花瓣","elem":"冰","val":5,"buy":75,"cat":"herb","desc":"南城温室冰花，数值 5。"},{"id":"moon_grass","name":"月见草","elem":"星","val":7,"buy":110,"cat":"herb","desc":"夜露采摘安神草，数值 7。"},{"id":"spirit_fish","name":"幽灵湾灵鱼","elem":"水","val":6,"buy":120,"cat":"food","desc":"活水鱼池鲜产灵鱼，数值 6。"},{"id":"chili_powder","name":"北方金辣椒粉","elem":"火","val":4,"buy":85,"cat":"herb","desc":"辛烈提神香料，数值 4。"},{"id":"ice_crystal","name":"劣质魔力冰晶","elem":"冰","val":8,"buy":180,"cat":"ore","desc":"浅层矿道常见魔晶，数值 8。"},{"id":"lizard_gem","name":"火蜥蜴结晶","elem":"火","val":11,"buy":260,"cat":"ore","desc":"高能炎系矿核，数值 11。"},{"id":"ghost_tea","name":"幽灵红茶末","elem":"暗","val":9,"buy":210,"cat":"food","desc":"古堡发酵灵茶，数值 9。"},{"id":"cat_fur","name":"猫灯灵光毛绒","elem":"星","val":13,"buy":340,"cat":"rare","desc":"温暖微光猫灯绒，数值 13。"},{"id":"star_gear","name":"星银齿轮","elem":"星","val":14,"buy":390,"cat":"ore","desc":"织女族精工零件，数值 14。"},{"id":"dragon_scale","name":"亚龙碎鳞","elem":"火","val":17,"buy":520,"cat":"rare","desc":"深层矿脉掘出的珍贵龙鳞，数值 17。"},{"id":"abyss_core","name":"深渊星髓核","elem":"暗","val":23,"buy":880,"cat":"rare","desc":"古龙秘窟级传奇矿核，数值 23。"}],"alchemyRecipes":[{"id":"p_mint_tea","name":"冰薄荷解暑茶","minV":6,"maxV":8,"elemPref":"水","price":170,"grade":"1级","desc":"盛夏街角最畅销的清爽解暑魔导饮品。"},{"id":"p_std_mana","name":"标准蓝瓶魔力药剂","minV":9,"maxV":10,"elemPref":"冰","price":240,"grade":"1级","desc":"南城魔女日常刚需，稳定回流魔力公仑。"},{"id":"p_pep_tonic","name":"金椒醒神合剂","minV":9,"maxV":11,"elemPref":"火","price":270,"grade":"2级","desc":"赶作业与熬夜考证时的提神辛辣魔药。"},{"id":"p_frost_dew","name":"凝霜温元露","minV":11,"maxV":13,"elemPref":"冰","price":360,"grade":"2级","desc":"丹道学派经典温润护盾回复药剂。"},{"id":"p_moon_calmer","name":"月见安神静息露","minV":12,"maxV":14,"elemPref":"星","price":410,"grade":"2级","desc":"舒缓魔力反噬与失眠的淡紫星辉药水。"},{"id":"p_tide_elixir","name":"潮汐润脉灵液","minV":14,"maxV":16,"elemPref":"水","price":480,"grade":"3级","desc":"深受海湾学院学员欢迎的柔光续航药水。"},{"id":"p_blaze_amp","name":"赤焰增幅施法药","minV":15,"maxV":17,"elemPref":"火","price":560,"grade":"3级","desc":"短时拔高塑能系法术威力的烈焰魔药。"},{"id":"p_ghost_brew","name":"古堡红茶静心膏","minV":17,"maxV":19,"elemPref":"暗","price":650,"grade":"3级","desc":"幽灵古堡茶会同款，能平抑高阶灵压。"},{"id":"p_frost_prism","name":"寒渊棱镜凝盾药","minV":18,"maxV":20,"elemPref":"冰","price":740,"grade":"4级","desc":"瞬时构筑厚实外置寒冰护甲的 A2 考核级成品。"},{"id":"p_cat_leyline","name":"猫灯地脉回灵露","minV":20,"maxV":22,"elemPref":"星","price":880,"grade":"4级","desc":"带微暖猫灯绒光的珍品回蓝魔药，猫环区抢手货。"},{"id":"p_strong_cast","name":"强效施法稳定剂","minV":22,"maxV":24,"elemPref":"星","price":1020,"grade":"4级","desc":"A2 釜式蒸馏标准考题成品，深受实训魔女追捧。"},{"id":"p_dragon_boil","name":"炎鳞沸血淬体丹","minV":24,"maxV":26,"elemPref":"火","price":1220,"grade":"5级","desc":"红龙秘传淬体丸，显著稳固生命体魄经脉。"},{"id":"p_silver_oil","name":"星银魔具润滑膏","minV":25,"maxV":28,"elemPref":"星","price":1380,"grade":"5级","desc":"织女族与人偶师高价收购的精密魔导养护奇物。"},{"id":"p_shadow_veil","name":"暗夜幽雾隐匿剂","minV":27,"maxV":30,"elemPref":"暗","price":1580,"grade":"5级","desc":"猎手俱乐部外勤热捧的高效潜行魔药。"},{"id":"p_siren_song","name":"海妖深渊极寒膏","minV":29,"maxV":32,"elemPref":"冰","price":1820,"grade":"6级","desc":"稀血级水冰浓缩结晶，拍卖行常客。"},{"id":"p_phoenix_ash","name":"炽羽余烬回春液","minV":31,"maxV":35,"elemPref":"火","price":2150,"grade":"6级","desc":"重伤瞬间止血稳盾的高阶急救秘药。"},{"id":"p_astral_eye","name":"观星银液洞察剂","minV":34,"maxV":38,"elemPref":"星","price":2550,"grade":"7级","desc":"A3 奥术学者重金求购的法术解析增幅剂。"},{"id":"p_abyss_ink","name":"深渊星髓录法墨","minV":37,"maxV":41,"elemPref":"暗","price":3050,"grade":"7级","desc":"抄录 6～7 环珍稀卷轴不可或缺的高阶魔墨。"},{"id":"p_cat_domain","name":"长眠星穹安魂酿","minV":40,"maxV":45,"elemPref":"星","price":3680,"grade":"8级","desc":"大魔女茶会专供的顶级星辉佳酿。"},{"id":"p_dragon_heart","name":"真龙炽核过载精","minV":44,"maxV":50,"elemPref":"火","price":4400,"grade":"8级","desc":"足以撬动传奇法杖极限输出的暴烈精华。"},{"id":"p_void_amber","name":"星渊时空琥珀滴","minV":51,"maxV":58,"elemPref":"暗","price":5400,"grade":"9级","desc":"罕见度堪比女巫金条的准传奇时空结晶。"},{"id":"p_philosopher","name":"微缩贤者星辉晶","minV":59,"maxV":99,"elemPref":"星","price":7200,"grade":"9级","desc":"凝聚三种极品秘材与完美星轨配比的镇店奇珍！"}],"dishes":[{"id":"d_cat_tea","name":"冰薄荷猫灯果茶","req":{"mint_dew":1,"frost_petal":1},"price":230,"tag":"冷饮","desc":"盛夏必点招牌果茶，清爽解腻。"},{"id":"d_steam_fish","name":"幽灵湾清蒸灵鱼","req":{"spirit_fish":1,"mint_dew":1},"price":310,"tag":"海鲜","desc":"肉质晶莹鲜嫩，微润魔力经脉。"},{"id":"d_spicy_fish","name":"金椒烤灵鱼排","req":{"spirit_fish":1,"chili_powder":1},"price":350,"tag":"热肴","desc":"焦香辛辣，梦花园课后聚餐最爱。"},{"id":"d_moon_pudding","name":"月见霜花布丁","req":{"frost_petal":1,"moon_grass":1},"price":380,"tag":"甜点","desc":"入口即化的星辉淡紫布丁，猫猫和少女都无法抗拒。"},{"id":"d_ghost_tea","name":"古堡伯爵灵红茶","req":{"ghost_tea":1,"moon_grass":1},"price":520,"tag":"名茶","desc":"幽灵古堡风味午后红茶，自带雅致茶香。"},{"id":"d_cat_soup","name":"蒸猫暖身药膳汤","req":{"spirit_fish":1,"cat_fur":1},"price":780,"tag":"药膳","desc":"温润滋养体魄的招牌药膳温泉套餐。"},{"id":"d_dragon_roast","name":"赤璃秘制龙焰烤排","req":{"chili_powder":1,"dragon_scale":1},"price":1180,"tag":"珍馐","desc":"微带龙焰焦香的硬核大菜，高阶猎手最爱。"},{"id":"d_star_feast","name":"星雾猫灯全席","req":{"spirit_fish":1,"ghost_tea":1,"cat_fur":1},"price":1480,"tag":"宴席","desc":"预约制高定猫咖温泉晚宴，客单价惊人！"}],"mineFloors":[{"floor":1,"name":"浅层微裂隙矿道","size":5,"mines":4,"energyCost":1,"reqStage":1,"baseExplore":2,"lootPool":["ice_crystal","mint_dew","frost_petal","chili_powder"],"bonusCash":140},{"floor":2,"name":"酒仙岭旧矿中层","size":6,"mines":6,"energyCost":1,"reqStage":1,"baseExplore":3,"lootPool":["ice_crystal","lizard_gem","moon_grass","ghost_tea"],"bonusCash":260},{"floor":3,"name":"绿野沙洲晶脉层","size":6,"mines":8,"energyCost":1,"reqStage":2,"baseExplore":5,"lootPool":["lizard_gem","star_gear","cat_fur","dragon_scale"],"bonusCash":460},{"floor":4,"name":"古龙折叠秘窟","size":7,"mines":11,"energyCost":1,"reqStage":3,"baseExplore":8,"lootPool":["star_gear","dragon_scale","abyss_core","cat_fur"],"bonusCash":820}],"edicts":[{"id":"e_summer_cold","name":"盛夏冷饮热潮","desc":"本周冷饮、甜点与水冰魔药成交价 +35%。","fx":{"priceMult":1.22}},{"id":"e_exam_week","name":"梦花园期中考核周","desc":"本周客流量 +35%，魔药货架畅销速度翻倍。","fx":{"guestMult":1.35}},{"id":"e_tax_holiday","name":"南城新兴工坊减税","desc":"本周仆从薪资 -30%，每日魔压自然回落 -3。","fx":{"wageMult":0.7,"pressureDaily":-3}},{"id":"e_mine_rush","name":"异界晶脉活跃期","desc":"本周矿洞探索度 +35%，挖出矿晶附赠额外现金。","fx":{"mineMult":1.35}},{"id":"e_alchemy_boom","name":"丹道学派交流会","desc":"本周自由炼金结晶异变售价 +25%，且炼金有额外赠品。","fx":{"alcPriceMult":1.25}},{"id":"e_cat_festival","name":"南城晒猫节","desc":"本周骨干互动好感 +50%，治安整洁度每日 +3。","fx":{"bondMult":1.5,"orderDaily":3}},{"id":"e_black_market","name":"深夜暗市行商季","desc":"本周总营收 +40%，但每日领地魔压 +5。","fx":{"revMult":1.4,"pressureDaily":5}},{"id":"e_build_subsidy","name":"协会空岛基建补贴","desc":"本周场地升级与地契赎回费用 -18%。","fx":{"buildDisc":0.18}},{"id":"e_rich_harvest","name":"灵雾丰收周","desc":"本周花圃与鱼池每日产出翻倍。","fx":{"farmMult":2}},{"id":"e_spartan_drill","name":"斯巴达联防演习","desc":"本周每日魔压 -5，查税事件触发率减半。","fx":{"pressureDaily":-5,"auditGuard":true}},{"id":"e_noble_visit","name":"哈布斯堡名流巡游","desc":"本周高价菜品与奇物额外附赠 25% 名流小费。","fx":{"revMult":1.25}},{"id":"e_energy_flow","name":"晴空地脉丰沛期","desc":"本周每日晴昼额外多获得 +1 点行动力！","fx":{"extraApDay":1}}],"wonderLaws":[{"id":"w_golden_ledger","name":"奇观律令 · 黄金贸易宪章","desc":"永久生效：全岛每日营业总营收 +18%，货架行情下限提高。"},{"id":"w_calm_sky","name":"奇观律令 · 晴空合规法典","desc":"永久生效：每日魔压自动回落 -5，蓝衣查税罚款永久减半。"},{"id":"w_eternal_kiln","name":"奇观律令 · 不熄丹道圣釜","desc":"永久生效：炼金结晶异变率大幅提高，每次炼金售价 +20%。"},{"id":"w_deep_beacon","name":"奇观律令 · 折叠矿脉信标","desc":"永久生效：下矿自带 +1 免费声呐探测，矿洞收获与探索度 +30%。"}],"events":[{"id":"ev_blue_audit","kind":"pressure","minPressure":65,"title":"蓝衣警署突击查税","desc":"两位穿藏蓝制服的南城税务女巫拎着魔导算盘推开院门：「近期贵领地魔压偏高、现金流激增，请配合核验近七日账簿与恶魔短工用工许可。」","choices":[{"label":"走合规通道补缴抽检税款（-12% 现金 · 魔压 -22 · 治安 +6）","fx":{"cashPct":-0.12,"cashMin":-500,"pressure":-22,"order":6},"result":"账目核验顺利盖章过关，蓝衣警署给了张『合规观察合格』回执。"},{"label":"递上安洁莉特 10% 人脉通道名片（-6% 现金 · 魔压 -14）","fx":{"cashPct":-0.06,"cashMin":-250,"pressure":-14,"order":2},"result":"带队警官瞄了眼烫金火漆印，公事公办地放宽了复检期限。"},{"label":"让凛锋带护卫硬核对账拖延（不花钱 · 治安 -8 · 魔压 +6）","fx":{"order":-8,"pressure":6},"result":"虽然没掏现钱，但蓝衣警署记了一笔重点盯防，领地风评略有下滑。"}]},{"id":"ev_imp_strike","kind":"pressure","minPressure":55,"title":"深渊恶魔短工闹加餐","desc":"几只深渊恶魔短工把搬矿小车一撂，围在厨房窗口敲碗大喊要加两盆辣椒烤鱼，再不管就要把花圃踩翻！","choices":[{"label":"让糯绒现烤一锅金椒鱼安抚（-400元 · 明日产出增旺 · 魔压 -10）","fx":{"cash":-400,"pressure":-10,"order":4,"explore":4},"result":"恶魔短工吃得满嘴喷火直呼老板大气，连夜多挖了两筐矿！"},{"label":"凛锋持盾整顿纪律（治安 +6 · 魔压 -6）","fx":{"order":6,"pressure":-6},"result":"凛锋一个冷眼扫过去，短工们立刻老老实实推车复工。"}]},{"id":"ev_dream_order","kind":"normal","title":"梦花园实训班急单","desc":"程雨讲师派助教送来加急采购单，梦花园下周模拟考急需一批稳定魔药与提神茶饮。","choices":[{"label":"加班赶工接下急单（+1,600元 · 探索/口碑小涨 · 魔压 +5）","fx":{"cash":1600,"order":4,"pressure":5},"result":"货车准时送到海湾演武场，梦花园财务当场结清货款！"},{"label":"赠送两箱薄荷茶结个善缘（-200元 · 治安 +8 · 魔压 -8）","fx":{"cash":-200,"order":8,"pressure":-8},"result":"学院师生口碑大涨，庭院在南城魔女圈风评极佳！"}]},{"id":"ev_stray_catlamp","kind":"normal","title":"迷路的小猫灯幼崽","desc":"一只尾巴微光忽明忽暗的流浪小猫灯缩在花圃草丛里打喷嚏，糯绒眼睛都亮了。","choices":[{"label":"热牛奶配鱼干悉心收留（-300元 · 获猫灯灵光毛绒×2 · 魔压 -8）","fx":{"cash":-300,"items":{"cat_fur":2},"pressure":-8,"order":5},"result":"小猫灯蹭着糯绒的围裙安了家，留下一团暖呼呼的灵光绒毛！"},{"label":"联系猫环区失物招领送回（+700元谢礼 · 治安 +4）","fx":{"cash":700,"order":4,"pressure":-3},"result":"猫环区老太太千恩万谢，硬塞了一笔谢礼。"}]},{"id":"ev_habsburg_scout","kind":"normal","title":"哈布斯堡商行采购专员登门","desc":"衣着考究的商行专员带着鎏金手提箱造访，对你们的精炼魔药和温泉猫咖颇有兴趣。","choices":[{"label":"高价兜售典藏试饮套装（+2,200元 · 魔压 +4）","fx":{"cash":2200,"pressure":4},"result":"专员痛快刷票结账，称赞贵工坊很有 1994 新锐气象。"},{"label":"以成本价换取稀材人脉（获星银齿轮×2、火蜥蜴结晶×2）","fx":{"items":{"star_gear":2,"lizard_gem":2},"order":3},"result":"商行当场调拨了一箱稀缺工坊零件作为合作见面礼！"}]},{"id":"ev_mine_tremor","kind":"normal","title":"矿洞浅层灵脉涌动","desc":"矿井口传来一阵清越的晶石共鸣声，似乎有新的折叠矿脉正在靠拢！","choices":[{"label":"派凛锋趁机抢采表层晶簇（探索度 +10 · 获魔力冰晶×3、亚龙碎鳞×1）","fx":{"explore":10,"items":{"ice_crystal":3,"dragon_scale":1},"pressure":4},"result":"抢在裂隙闭合前满载而归，仓库叮当作响！"},{"label":"让丝缕加固井壁确保安全（治安 +7 · 魔压 -5）","fx":{"order":7,"pressure":-5,"explore":4},"result":"井壁稳如磐石，未来下矿更安心。"}]},{"id":"ev_charity_cats","kind":"normal","title":"社区慈善晒猫茶会","desc":"坚果别墅区邻里委员会发来邀请，问愿不愿意在空岛草坪合办一场夏日公益茶会。","choices":[{"label":"慷慨赞助茶点举办晒猫会（-500元 · 魔压 -16 · 治安 +10）","fx":{"cash":-500,"pressure":-16,"order":10},"result":"整个下午笑声不断，连蓝衣警署巡逻队都夸赞你们是模范领地！"},{"label":"顺势搭个试喝摊位促销（+950元 · 魔压 -4）","fx":{"cash":950,"pressure":-4,"order":3},"result":"既做了公益又赚了人气，两全其美。"}]},{"id":"ev_alk_spark","kind":"normal","title":"赤璃的深夜炼金灵感","desc":"赤璃半夜抱着一叠草稿纸冲进客厅：「领主！我刚推导出一条新的丹道火候曲线！」","choices":[{"label":"批一笔实验经费让她放手试（-600元 · 获月见草×3、火蜥蜴结晶×2 · 探索 +6）","fx":{"cash":-600,"items":{"moon_grass":3,"lizard_gem":2},"explore":6},"result":"虽然熏黑了半面墙，但析出的纯度惊人，赤璃干劲十足！"},{"label":"记入理论笔记留待明日（治安 +3 · 获薄荷露×3）","fx":{"order":3,"items":{"mint_dew":3}},"result":"省下经费又整理了一本工坊实操手册。"}]},{"id":"ev_night_raider","kind":"pressure","minPressure":70,"title":"暗网窃贼夜探仓库","desc":"高昂的领地魔压引来了三名蒙面暗网女巫，试图翻越外墙顺走稀有矿晶！","choices":[{"label":"凛锋带护卫当场拿下送交警署（+1,400元悬赏 · 魔压 -12 · 治安 +8）","fx":{"cash":1400,"pressure":-12,"order":8,"explore":5},"result":"贼人束手就擒，警署还发了一笔见义勇为奖金！"},{"label":"开启警报驱离并清点损失（-450元修缮 · 魔压 -6）","fx":{"cash":-450,"pressure":-6,"order":2},"result":"窃贼仓皇逃窜，幸好核心库房丝毫无损。"}]},{"id":"ev_witch_magazine","kind":"normal","title":"《1994南城风尚》专访邀约","desc":"魔女周刊记者背着魔导胶片机找上门，想把你的空岛庭院登上本周封面专栏。","choices":[{"label":"大方配合拍摄精美专栏（+1,100元稿酬与引流 · 治安 +5）","fx":{"cash":1100,"order":5},"result":"杂志一上市，南城魔女纷纷慕名来打卡温泉猫咖！"},{"label":"婉拒曝光保持低调经营（魔压 -12 · 治安 +3）","fx":{"pressure":-12,"order":3},"result":"闷声发大财，也少了不少无谓的监管关注。"}]},{"id":"ev_weather_rain","kind":"normal","title":"南城盛夏雷阵雨","desc":"一场突如其来的雷雨拍打着温室玻璃顶，空气里弥漫着浓郁的水系游离魔力。","choices":[{"label":"撑开导流槽收集灵雨（获薄荷露×4、凝霜花瓣×3）","fx":{"items":{"mint_dew":4,"frost_petal":3}},"result":"收集了满满几大罐纯净雨水素材，零成本赚翻！"},{"label":"请客人们在檐下免费喝热红茶（-150元 · 治安 +6 · 魔压 -6）","fx":{"cash":-150,"order":6,"pressure":-6},"result":"雨幕中的暖灯红茶成了顾客津津乐道的名场面。"}]},{"id":"ev_fish_king","kind":"normal","title":"活水鱼池跃出金色灵鱼王","desc":"鱼池里一道金银弧光跃出水面，丝缕惊呼这可是千分之一的变异大灵鱼！","choices":[{"label":"做成限定高价刺身宴售出（+2,400元 · 魔压 +3）","fx":{"cash":2400,"pressure":3},"result":"几位大主顾当场竞价拍下，今晚账本金光闪闪！"},{"label":"放回池中作镇池锦鲤（治安 +8 · 魔压 -10 · 获幽灵湾灵鱼×3）","fx":{"order":8,"pressure":-10,"items":{"spirit_fish":3}},"result":"灵鱼王带动整池鱼群越发肥美，游客争相来许愿！"}]},{"id":"ev_traveling_merchant","kind":"normal","title":"海外行商清仓甩卖","desc":"一位刚从东瀛航线返航的行商女巫赶着搭晚班飞艇，愿意半价处理一箱压舱奇材。","choices":[{"label":"800元全盘吃下压舱货（-800元 · 获幽灵红茶末×3、星银齿轮×2、猫灯毛绒×1）","fx":{"cash":-800,"items":{"ghost_tea":3,"star_gear":2,"cat_fur":1}},"result":"开箱一看全是紧俏好货，血赚一大波！"},{"label":"顺手帮她代寄行李收个辛苦费（+450元）","fx":{"cash":450,"order":2},"result":"稳稳落袋一笔代办费。"}]},{"id":"ev_weaver_blueprint","kind":"normal","title":"丝缕淘到旧版织女工程图","desc":"丝缕在万象街旧书摊淘到一张泛黄的盖娅基地车节能图纸，兴奋得眼睛发亮。","choices":[{"label":"照图纸优化全岛阵纹（-350元 · 探索度 +8 · 治安 +6）","fx":{"cash":-350,"explore":8,"order":6},"result":"空岛浮力阵运转得更轻盈静音了！"},{"label":"拓印一份转卖给学院图书馆（+1,250元）","fx":{"cash":1250},"result":"图书馆爽快买单，小金库又鼓了一圈。"}]},{"id":"ev_shadow_buyer","kind":"pressure","minPressure":40,"title":"隐秘圈层黑袍包场客","desc":"一位戴着宽檐黑纱帽的神秘魔女想私下高价包场一晚温泉与魔药暗仓，不留登记姓名。","choices":[{"label":"痛快接单赚高额封口费（+3,200元 · 魔压 +14 · 治安 -4）","fx":{"cash":3200,"pressure":14,"order":-4},"result":"一袋沉甸甸的现钞拍在桌上，这单利润顶得上平时三天！"},{"label":"坚持实名登记、婉拒匿名包场（魔压 -10 · 治安 +7）","fx":{"pressure":-10,"order":7},"result":"对方轻笑一声离去，领地的守法名声越发稳固。"}]},{"id":"ev_festival_firework","kind":"normal","title":"南城夏夜魔导烟火大会","desc":"远处海湾升起成片星屑烟火，空岛露台正好是绝佳观景位！","choices":[{"label":"开放露台售卖观景果茶席（+1,850元 · 治安 +4）","fx":{"cash":1850,"order":4},"result":"座无虚席，烟火映着猫灯茶杯美极了！"},{"label":"今晚停业给四位骨干放假看烟火（魔压 -12 · 全员士气大涨 · 获探索 +5）","fx":{"pressure":-12,"order":6,"explore":5},"result":"丝缕、赤璃、糯绒和凛锋并肩坐在露台喝着冰茶，大家的默契更深了！"}]}]};
  var MEDIA = {"estate":{"estate_s1_day":"https://i.ibb.co/8Dtds9Fn/wm94-estate-s1-day.png","estate_s1_night":"https://i.ibb.co/8FqDkv0/wm94-estate-s1-night.png","estate_s2_day":"https://i.ibb.co/b5CLc5Gy/wm94-estate-s2-day.png","estate_s2_night":"https://i.ibb.co/Wv02Vm8P/wm94-estate-s2-night.png","estate_s3_day":"https://i.ibb.co/HTg50pSg/wm94-estate-s3-day.png","estate_s3_night":"https://i.ibb.co/hRXJxgJY/wm94-estate-s3-night.png","estate_s4_day":"https://i.ibb.co/m57r9Hr9/wm94-estate-s4-day.png","estate_s4_night":"https://i.ibb.co/Dgf5wS0T/wm94-estate-s4-night.png","estate_staff_silv":"https://i.ibb.co/zWLck1tg/wm94-estate-staff-silv.png","estate_staff_chili":"https://i.ibb.co/RkBYRygb/wm94-estate-staff-chili.png","estate_staff_nuorong":"https://i.ibb.co/Q737rGqD/wm94-estate-staff-nuorong.png","estate_staff_linfeng":"https://i.ibb.co/rGFqsG4v/wm94-estate-staff-linfeng.png","estate_sprite_silv":"https://i.ibb.co/tPZynvMG/wm94-estate-sprite-silv-neutral.png","estate_sprite_chili":"https://i.ibb.co/wFj4mbG3/wm94-estate-sprite-chili-neutral.png","estate_sprite_nuorong":"https://i.ibb.co/h1dLGq4g/wm94-estate-sprite-nuorong-neutral.png","estate_sprite_linfeng":"https://i.ibb.co/gFVs68Dp/wm94-estate-sprite-linfeng-neutral.png","estate_spot_counter":"https://i.ibb.co/yBhxqyVT/wm94-estate-spot-counter.png","estate_spot_alchemy":"https://i.ibb.co/FcRbKqd/wm94-estate-spot-alchemy.png","estate_spot_kitchen":"https://i.ibb.co/wrF5VbCn/wm94-estate-spot-kitchen.png","estate_spot_mine":"https://i.ibb.co/twmF0ZwS/wm94-estate-spot-mine.png","estate_spot_garden":"https://i.ibb.co/YF9wR5CB/wm94-estate-spot-garden.png","estate_spot_sanctum":"https://i.ibb.co/ynKzWbr7/wm94-estate-spot-sanctum.png","estate_spot_camp":"https://i.ibb.co/JRjFHqpb/wm94-estate-spot-camp.png","estate_spot_vault":"https://i.ibb.co/JFtrj8sS/wm94-estate-spot-vault.png","estate_spot_wonder":"https://i.ibb.co/rGZSspVW/wm94-estate-spot-wonder.png","estate_spot_skyport":"https://i.ibb.co/M4rD8cL/wm94-estate-spot-skyport.png","estate_sprite_silv_neutral":"https://i.ibb.co/tPZynvMG/wm94-estate-sprite-silv-neutral.png","estate_sprite_silv_happy":"https://i.ibb.co/JFWbn2cj/wm94-estate-sprite-silv-happy.png","estate_sprite_silv_shy":"https://i.ibb.co/kjt2HBh/wm94-estate-sprite-silv-shy.png","estate_sprite_silv_smug":"https://i.ibb.co/2GQySF0/wm94-estate-sprite-silv-smug.png","estate_sprite_silv_surprised":"https://i.ibb.co/dwHdCPPj/wm94-estate-sprite-silv-surprised.png","estate_sprite_silv_serious":"https://i.ibb.co/HTYrFtQV/wm94-estate-sprite-silv-serious.png","estate_sprite_silv_thinking":"https://i.ibb.co/Mv2qyrx/wm94-estate-sprite-silv-thinking.png","estate_sprite_silv_angry":"https://i.ibb.co/9mPLPF0c/wm94-estate-sprite-silv-angry.png","estate_sprite_silv_tired":"https://i.ibb.co/jvzBnTyb/wm94-estate-sprite-silv-tired.png","estate_sprite_silv_welcome":"https://i.ibb.co/QjzCn8CY/wm94-estate-sprite-silv-welcome.png","estate_sprite_silv_work":"https://i.ibb.co/x8jvfwNf/wm94-estate-sprite-silv-work.png","estate_sprite_silv_night":"https://i.ibb.co/KxQZS566/wm94-estate-sprite-silv-night.png","estate_sprite_chili_neutral":"https://i.ibb.co/wFj4mbG3/wm94-estate-sprite-chili-neutral.png","estate_sprite_chili_happy":"https://i.ibb.co/rG99Br4V/wm94-estate-sprite-chili-happy.png","estate_sprite_chili_shy":"https://i.ibb.co/Y7MfTwMH/wm94-estate-sprite-chili-shy.png","estate_sprite_chili_smug":"https://i.ibb.co/tp6qDgWG/wm94-estate-sprite-chili-smug.png","estate_sprite_chili_surprised":"https://i.ibb.co/m5x2bb5b/wm94-estate-sprite-chili-surprised.png","estate_sprite_chili_serious":"https://i.ibb.co/J9nv5bT/wm94-estate-sprite-chili-serious.png","estate_sprite_chili_thinking":"https://i.ibb.co/5hTyS7PT/wm94-estate-sprite-chili-thinking.png","estate_sprite_chili_angry":"https://i.ibb.co/Cp2zBWyS/wm94-estate-sprite-chili-angry.png","estate_sprite_chili_tired":"https://i.ibb.co/d48K3FqG/wm94-estate-sprite-chili-tired.png","estate_sprite_chili_welcome":"https://i.ibb.co/1tmbTGQn/wm94-estate-sprite-chili-welcome.png","estate_sprite_chili_work":"https://i.ibb.co/60CvYjyP/wm94-estate-sprite-chili-work.png","estate_sprite_chili_night":"https://i.ibb.co/GQLR9ryS/wm94-estate-sprite-chili-night.png","estate_sprite_nuorong_neutral":"https://i.ibb.co/h1dLGq4g/wm94-estate-sprite-nuorong-neutral.png","estate_sprite_nuorong_happy":"https://i.ibb.co/q39hQwxt/wm94-estate-sprite-nuorong-happy.png","estate_sprite_nuorong_shy":"https://i.ibb.co/6RQL8D95/wm94-estate-sprite-nuorong-shy.png","estate_sprite_nuorong_smug":"https://i.ibb.co/mVczZP7f/wm94-estate-sprite-nuorong-smug.png","estate_sprite_nuorong_surprised":"https://i.ibb.co/HpYrSQdY/wm94-estate-sprite-nuorong-surprised.png","estate_sprite_nuorong_serious":"https://i.ibb.co/s9Yz7hKb/wm94-estate-sprite-nuorong-serious.png","estate_sprite_nuorong_thinking":"https://i.ibb.co/PZCfkf9b/wm94-estate-sprite-nuorong-thinking.png","estate_sprite_nuorong_angry":"https://i.ibb.co/Cs3xdT4v/wm94-estate-sprite-nuorong-angry.png","estate_sprite_nuorong_tired":"https://i.ibb.co/4ggRZYDd/wm94-estate-sprite-nuorong-tired.png","estate_sprite_nuorong_welcome":"https://i.ibb.co/YCdS2Mq/wm94-estate-sprite-nuorong-welcome.png","estate_sprite_nuorong_work":"https://i.ibb.co/YTXcyHLY/wm94-estate-sprite-nuorong-work.png","estate_sprite_nuorong_night":"https://i.ibb.co/tpKVN3xZ/wm94-estate-sprite-nuorong-night.png","estate_sprite_linfeng_neutral":"https://i.ibb.co/gFVs68Dp/wm94-estate-sprite-linfeng-neutral.png","estate_sprite_linfeng_happy":"https://i.ibb.co/s9Wxbb14/wm94-estate-sprite-linfeng-happy.png","estate_sprite_linfeng_shy":"https://i.ibb.co/3YjWSrTB/wm94-estate-sprite-linfeng-shy.png","estate_sprite_linfeng_smug":"https://i.ibb.co/QGGwnHY/wm94-estate-sprite-linfeng-smug.png","estate_sprite_linfeng_surprised":"https://i.ibb.co/6RbRp2Hw/wm94-estate-sprite-linfeng-surprised.png","estate_sprite_linfeng_serious":"https://i.ibb.co/gby8L66T/wm94-estate-sprite-linfeng-serious.png","estate_sprite_linfeng_thinking":"https://i.ibb.co/mVZ2bBxY/wm94-estate-sprite-linfeng-thinking.png","estate_sprite_linfeng_angry":"https://i.ibb.co/TMWq6RSY/wm94-estate-sprite-linfeng-angry.png","estate_sprite_linfeng_tired":"https://i.ibb.co/HLgthkxj/wm94-estate-sprite-linfeng-tired.png","estate_sprite_linfeng_welcome":"https://i.ibb.co/39mcNphp/wm94-estate-sprite-linfeng-welcome.png","estate_sprite_linfeng_work":"https://i.ibb.co/1YNBY96v/wm94-estate-sprite-linfeng-work.png","estate_sprite_linfeng_night":"https://i.ibb.co/1tFWTm6C/wm94-estate-sprite-linfeng-night.png"},"locs":{"nut_villa":"https://i.ibb.co/C30qnpPq/generated-locations-01-nut-villa.png","wanxiang_street":"https://i.ibb.co/vp81gVV/generated-locations-02-wanxiang-street.png","dream_garden":"https://i.ibb.co/7tkvRBxj/generated-locations-03-dream-garden.png","jiuxianling":"https://i.ibb.co/r90PVz0/generated-locations-04-jiuxianling.png","supernatural_market":"https://i.ibb.co/p817d48/generated-locations-05-supernatural-market.png","southern_mall":"https://i.ibb.co/VW2fpwMy/generated-locations-06-southern-mall.png","adventure_guild":"https://i.ibb.co/n88WHR47/generated-locations-07-adventure-guild.png","taoyuan_island":"https://i.ibb.co/YFfCqR43/generated-locations-08-taoyuan-island.png","lanhaiguan":"https://i.ibb.co/nMM9RsBD/generated-locations-09-lanhaiguan.png","kraken_island":"https://i.ibb.co/chP2WZCX/generated-locations-10-kraken-island.png","xuenan_lake":"https://i.ibb.co/4wdCyCZL/generated-locations-11-xuenan-lake.png","watcher_camp":"https://i.ibb.co/qMmtcX9r/generated-locations-12-watcher-camp.png","hunter_island":"https://i.ibb.co/PG02VGrT/generated-locations-13-hunter-island.png","duel_island":"https://i.ibb.co/RTbjXDjH/generated-locations-14-duel-island.png","eastsea_youwei":"https://i.ibb.co/b5tRw5LK/generated-locations-15-eastsea-youwei.png","ghost_castle":"https://i.ibb.co/B5QPRQvk/generated-locations-16-ghost-castle.png","giant_cat_island":"https://i.ibb.co/S48rvn8W/generated-locations-17-giant-cat-island.png","yuejing_lake":"https://i.ibb.co/chQwYX7g/generated-locations-18-yuejing-lake.png","green_sandbar":"https://i.ibb.co/xqrKKVbC/generated-locations-19-green-sandbar.png","juecheng_linghai":"https://i.ibb.co/s9QNMmvb/generated-locations-20-juecheng-linghai.png","gaia_silver":"https://i.ibb.co/RkyhD2S6/generated-locations-21-gaia-silver.png","tetsnango_anser":"https://i.ibb.co/HDhSxfNv/generated-locations-22-tetsnango-anser.png"},"portraits":{"jiang_han":"https://i.ibb.co/wrJxkhVc/generated-portraits-01-01-canon-21-06-27-3105511034.png","jiang_zhenling":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/jiang_zhenling/01_canon.webp","li_li":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/li_li/01_canon.webp","cen_jing":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/cen_jing/01_canon.webp","chu_yujun":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/chu_yujun/01_canon.webp","du_ningzhuang":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/du_ningzhuang/01_canon.webp","cheng_yu":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@9130a45/portraits/cheng_yu/01_canon.webp","qin_shunying":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/qin_shunying/01_canon.webp","lilith":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/lilith/01_canon.webp","kraken":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/kraken/01_canon.webp","anjielite":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/anjielite/01_canon.webp","irene":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/irene/01_canon.webp","olivia":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/olivia/01_canon.webp","lin_zhaojun":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/lin_zhaojun/01_canon.webp","denisa":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/denisa/01_canon.webp","eve_higgins":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/eve_higgins/01_canon.webp","du_lingxuan":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/du_lingxuan/01_canon.webp","agatha":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/agatha/01_canon.webp","alessa":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/alessa/01_canon.webp","alice_vanderk":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/alice_vanderk/01_canon.webp","anjeliya":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/anjeliya/01_canon.webp","aosesi":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/aosesi/01_canon.webp","caroline":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/caroline/01_canon.webp","cetus":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/cetus/01_canon.webp","cui_yiqi":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/cui_yiqi/01_canon.webp","eleanor":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/eleanor/01_canon.webp","expedition_partners":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/expedition_partners/01_canon.webp","galatea":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/galatea/01_canon.webp","hysteria":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/hysteria/01_canon.webp","ice_bear":"https://i.ibb.co/PGqnDXY7/wm94-ice-bear-01-canon.png","ji_haijun":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/ji_haijun/01_canon.webp","jiang_miao":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/jiang_miao/01_canon.webp","jiang_xuan":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/jiang_xuan/01_canon.webp","juecheng_crew":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/juecheng_crew/01_canon.webp","kasha_liszt":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/kasha_liszt/01_canon.webp","li_yun":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/li_yun/01_canon.webp","liang_cuoyu":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/liang_cuoyu/01_canon.webp","lin_qiang":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/lin_qiang/01_canon.webp","lin_ruiqiu":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/lin_ruiqiu/01_canon.webp","maobo":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/maobo/01_canon.webp","maodoyastin":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/maodoyastin/01_canon.webp","maodula":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/maodula/01_canon.webp","maogenisi":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/maogenisi/01_canon.webp","maokaluo":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/maokaluo/01_canon.webp","maoxiumei":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/maoxiumei/01_canon.webp","maoyeta":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/maoyeta/01_canon.webp","maria":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/maria/01_canon.webp","maronos":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/maronos/01_canon.webp","mianlong_irene":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/mianlong_irene/01_canon.webp","natalia":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/natalia/01_canon.webp","priscilla":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/priscilla/01_canon.webp","qi_mei":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/qi_mei/01_canon.webp","qiao_rou":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/qiao_rou/01_canon.webp","qize_xing":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/qize_xing/01_canon.webp","rodelin":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/rodelin/01_canon.webp","sang_haixin":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/sang_haixin/01_canon.webp","sharon_curie":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/sharon_curie/01_canon.webp","song_huijun":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/song_huijun/01_canon.webp","sophia_ghost":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/sophia_ghost/01_canon.webp","tang_wen_crew":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/tang_wen/01_canon.webp","vera":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/vera/01_canon.webp","weichangqing":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/weichangqing/01_canon.webp","witch_adventure_guild":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/witch_adventure_guild/01_canon.webp","wu_xiao":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/wu_xiao/01_canon.webp","xu_fangying":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/xu_fangying/01_canon.webp","xu_wenji":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/xu_wenji/01_canon.webp","ye_keshu":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/ye_keshu/01_canon.webp","yue_yating":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/yue_yating/01_canon.webp","zhang_luer":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@0c04eb8/portraits/zhang_luer/01_canon.webp","estate_silv":"https://i.ibb.co/Ngkh4XGq/wm94-estate-staff-silv.png","estate_chili":"https://i.ibb.co/MxGZF6gS/wm94-estate-staff-chili.png","estate_nuorong":"https://i.ibb.co/Psvsw8bD/wm94-estate-staff-nuorong.png","estate_linfeng":"https://i.ibb.co/HDBRdDnX/wm94-estate-staff-linfeng.png","chen_ligu":"https://cdn.jsdelivr.net/gh/yyl1050523541-svg/-@1beffd1/portraits/chen_ligu/01_canon.webp"}};
  var CSS_TEXT = "\n/* ===== 《全民魔女1994》空岛庭院 v2 · 哈迪斯切角玻璃闪卡 × 鸣潮晶格SVG × 明月式Gal舞台 ===== */\n#wm94-estate-overlay{\n  position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;z-index:2147483520;\n  display:none;flex-direction:column;overflow:hidden;box-sizing:border-box;\n  background:#0D152C;color:#1A2644;\n  font-family:\"PingFang SC\",\"HarmonyOS Sans SC\",\"Microsoft YaHei UI\",system-ui,sans-serif;\n  -webkit-font-smoothing:antialiased;\n}\n#wm94-estate-overlay.is-open{display:flex;}\n#wm94-estate-overlay *{box-sizing:border-box;}\n/* 全岛按钮色彩免疫护盾：彻底屏蔽 SillyTavern 全局暗色/亮色主题对 button 的 !important 污染 */\n#wm94-estate-overlay .we94-root button{color:var(--ink) !important;}\n#wm94-estate-overlay .we94-root button.we94-nav-btn:not(.is-on){color:var(--ink2) !important;}\n#wm94-estate-overlay .we94-root button.we94-btn.is-pri,\n#wm94-estate-overlay .we94-root button.we94-btn.is-gold,\n#wm94-estate-overlay .we94-root button.we94-btn.is-rose,\n#wm94-estate-overlay .we94-root button.we94-btn.is-warn-act,\n#wm94-estate-overlay .we94-root button.we94-nav-btn.is-on,\n#wm94-estate-overlay .we94-root button.we94-pill.is-ap,\n#wm94-estate-overlay .we94-root button.we94-time-pill,\n#wm94-estate-overlay .we94-root button.we94-stage-btn.is-ready{color:#FFFDF8 !important;}\n#wm94-estate-overlay .we94-root button.we94-pill.is-gold,\n#wm94-estate-overlay .we94-root button.we94-stage-btn:not(.is-ready){color:#5A3808 !important;}\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] button.we94-pill.is-gold,\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] button.we94-stage-btn:not(.is-ready){color:#FFEBB8 !important;}\n#wm94-estate-overlay .we94-root button.we94-star-orb{color:#4A2E04 !important;}\n#wm94-estate-overlay .we94-root button.we94-scene-pill-btn{color:#263252 !important;}\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] button.we94-scene-pill-btn{color:#F7F0DF !important;}\n.we94-root{\n  --gold:#C9A45C;--gold-hi:#F2DC9F;--gold-line:rgba(201,164,92,.58);--gold-line2:rgba(146,124,224,.30);\n  --sky:#3B78D8;--lav:#7B62D6;--mint:#2A9478;--rose:#C9436A;\n  --parch:#FBF7EE;--parch2:#F0E8D8;--glass:rgba(255,253,248,.82);--glass-soft:rgba(255,253,248,.68);\n  --ink:#18233E;--ink2:#455578;--ink3:#6B7A9C;--dust:rgba(201,164,92,.18);\n  --f-disp:\"Cinzel\",\"Noto Serif SC\",Georgia,serif;\n  --serif:\"Noto Serif SC\",\"Source Han Serif SC\",\"Songti SC\",serif;\n  --mono:\"JetBrains Mono\",\"Consolas\",monospace;\n  --card-tex:radial-gradient(var(--dust) 1px,transparent 1.4px),radial-gradient(var(--dust) .8px,transparent 1.2px),linear-gradient(155deg,#FFFDF9 0%,#FAF3E6 56%,#F2E8D6 100%);\n  --cut:11px;\n  position:relative;flex:1 1 auto;min-height:0;width:100%;display:flex;flex-direction:column;overflow:hidden;\n}\n.we94-root[data-tod=\"星夜\"]{\n  --gold:#E5CA8E;--gold-line:rgba(229,202,142,.48);--gold-line2:rgba(176,158,250,.28);\n  --parch:#131C38;--parch2:#0F1730;--glass:rgba(18,27,54,.84);--glass-soft:rgba(24,35,68,.72);\n  --ink:#EEF3FF;--ink2:#BAC7E4;--ink3:#8A9BC0;--dust:rgba(229,202,142,.11);\n  --card-tex:radial-gradient(var(--dust) 1px,transparent 1.4px),radial-gradient(var(--dust) .8px,transparent 1.2px),linear-gradient(155deg,#1D284D 0%,#151F3E 56%,#101730 100%);\n}\n\n/* 全局轻量魔法粒子 Canvas（不阻挡任何点击） */\n.we94-particles{\n  position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:16;opacity:.92;\n}\n\n/* 通用 SVG 图标尺寸控制 */\n.we94-ico{width:15px;height:15px;flex:none;display:inline-block;vertical-align:-2px;}\n.we94-ico-lg{width:20px;height:20px;}\n.we94-ico-sm{width:13px;height:13px;}\n\n/* ===== 1. 顶部鎏金切角 HUD ===== */\n.we94-hud{\n  position:relative;z-index:22;flex:none;\n  display:flex;align-items:center;justify-content:space-between;gap:7px 10px;flex-wrap:wrap;\n  padding:8px 14px;\n  background:linear-gradient(100deg,rgba(252,248,239,.95),rgba(238,244,254,.94));\n  border-bottom:2px solid var(--gold-line);\n  box-shadow:0 6px 24px rgba(12,20,48,.22),inset 0 -1px 0 rgba(255,253,248,.75);\n}\n.we94-root[data-tod=\"星夜\"] .we94-hud{\n  background:linear-gradient(100deg,rgba(16,24,50,.96),rgba(26,24,58,.96));\n  color:#EEF3FF;box-shadow:0 6px 24px rgba(0,4,18,.55),inset 0 -1px 0 rgba(229,202,142,.25);\n}\n.we94-hud-grp{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;}\n.we94-brand{display:flex;align-items:center;gap:9px;}\n.we94-star-orb{\n  position:relative;width:36px;height:36px;flex:none;display:grid;place-items:center;\n  background:linear-gradient(135deg,#FFF8E2,#EBC878 52%,#B68026 100%);\n  color:#4A2E04;font:900 13px/1 var(--f-disp);\n  clip-path:polygon(50% 0,94% 25%,94% 75%,50% 100%,6% 75%,6% 25%);\n  box-shadow:inset 0 0 0 2px rgba(255,253,248,.8),0 4px 12px rgba(168,124,42,.42);\n}\n.we94-title-col{display:flex;flex-direction:column;line-height:1.22;}\n.we94-title-col strong{font-family:var(--serif);font-size:14px;font-weight:900;letter-spacing:.06em;color:var(--ink);}\n.we94-title-col span{font-size:10.5px;color:var(--ink2);letter-spacing:.03em;}\n\n/* 哈迪斯斜切 HUD 芯片 */\n.we94-pill{\n  display:inline-flex;align-items:center;gap:5px;padding:4px 11px;\n  font-size:11.5px;font-weight:800;white-space:nowrap;\n  background:var(--glass);color:var(--ink);border:1px solid var(--gold-line);\n  clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%);\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.45);\n}\n.we94-pill.is-ap{\n  background:linear-gradient(110deg,#2F6FD0,#7358D8);color:#FFFDF8 !important;border-color:transparent;\n  box-shadow:inset 0 -2px 0 rgba(242,220,159,.75);\n}\n.we94-pill.is-gold{\n  background:linear-gradient(110deg,#FFF6DC,#F0D492);color:#5A3908 !important;border-color:#C9A45C;\n}\n.we94-root[data-tod=\"星夜\"] .we94-pill.is-gold{\n  background:linear-gradient(110deg,#443318,#684B1D);color:#FCE8B2 !important;border-color:#E5CA8E;\n}\n.we94-pill.is-click{cursor:pointer;transition:transform .14s ease,filter .14s ease;}\n.we94-pill.is-click:hover{transform:translateY(-1px);filter:brightness(1.06);}\n@keyframes we94HudFlash{0%,100%{box-shadow:0 0 0 0 rgba(232,62,102,0);}20%,60%{box-shadow:0 0 0 3px rgba(232,62,102,.92),0 0 18px rgba(232,62,102,.65);transform:translateX(-2px);}40%,80%{box-shadow:0 0 0 3px rgba(232,62,102,.92),0 0 18px rgba(232,62,102,.65);transform:translateX(2px);}}\n.we94-pill.is-flash-err{animation:we94HudFlash .75s ease 2 !important;border-color:#F05078 !important;}\n.we94-pill.is-ap-zero{background:linear-gradient(110deg,#C93A5C,#922442) !important;color:#FFFDF8 !important;border-color:#FFD2DE !important;}\n\n/* 哈迪斯斜切分段魔压条 */\n.we94-pbar{\n  display:flex;align-items:center;gap:7px;padding:4px 11px;\n  background:var(--glass);border:1px solid var(--gold-line);\n  clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%);\n  font-size:11px;font-weight:800;color:var(--ink);\n}\n.we94-ptrack{\n  position:relative;width:76px;height:9px;background:rgba(20,30,64,.22);overflow:hidden;\n  clip-path:polygon(5px 0,100% 0,calc(100% - 5px) 100%,0 100%);\n}\n.we94-root[data-tod=\"星夜\"] .we94-ptrack{background:rgba(0,0,0,.44);}\n.we94-ptrack::after{\n  content:'';position:absolute;inset:0;pointer-events:none;\n  background:repeating-linear-gradient(90deg,transparent 0 13px,rgba(12,18,40,.35) 13px 15px);\n}\n.we94-pfill{height:100%;transition:width .28s ease;}\n\n/* 哈迪斯斜切鎏金按钮 */\n.we94-btn{\n  position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:5px;\n  min-height:32px;padding:5px 13px;cursor:pointer;\n  font:800 12px/1.2 var(--serif);letter-spacing:.04em;\n  border:1px solid var(--gold-line);background:var(--glass);color:var(--ink);\n  clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);\n  transition:transform .14s ease,filter .14s ease;white-space:nowrap;\n}\n.we94-btn::after{\n  content:'';position:absolute;inset:0;pointer-events:none;\n  background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);\n  transform:translateX(-125%);transition:transform .6s ease;\n}\n.we94-btn:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.05);}\n.we94-btn:hover:not(:disabled)::after{transform:translateX(125%);}\n.we94-btn:disabled{opacity:.44;cursor:not-allowed;}\n.we94-btn.is-pri{\n  background:linear-gradient(110deg,#306FD2 0%,#7358D8 100%);color:#FFFDF8;border-color:transparent;\n  box-shadow:inset 0 -2px 0 rgba(242,220,159,.72);\n}\n.we94-btn.is-gold{\n  background:linear-gradient(110deg,#D6A23E 0%,#A9721A 100%);color:#FFFDF8;border-color:transparent;\n  box-shadow:inset 0 -2px 0 rgba(255,245,204,.72);\n}\n.we94-btn.is-rose{\n  background:linear-gradient(110deg,#D24D72 0%,#9A2C4E 100%);color:#FFFDF8;border-color:transparent;\n}\n.we94-btn.is-warn-act{\n  background:linear-gradient(110deg,#C9475A 0%,#9E3524 100%) !important;color:#FFFDF8 !important;border-color:#FFD5A8 !important;\n  box-shadow:inset 0 -2px 0 rgba(255,226,164,.72),0 4px 12px rgba(168,48,66,.26);\n}\n.we94-btn.is-sm{min-height:27px;padding:3px 10px;font-size:11px;clip-path:polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%);}\n\n/* ===== 2. 主舞台布局：左全景/Gal双形态视窗 + 右哈迪斯玻璃账册 ===== */\n.we94-main{\n  position:relative;flex:1 1 auto;min-height:0;width:100%;\n  display:grid;grid-template-columns:minmax(0,1fr) clamp(440px,34vw,520px);overflow:hidden;\n}\n\n/* 左侧全景 / Gal 舞台容器 */\n.we94-scene{\n  position:relative;width:100%;height:100%;min-height:280px;overflow:hidden;\n  background:#111B38;isolation:isolate;\n}\n.we94-scene-img{\n  position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 46%;\n  transition:opacity .45s ease,transform .65s ease,filter .45s ease;user-select:none;pointer-events:none;\n}\n.we94-scene-veil{\n  position:absolute;inset:0;pointer-events:none;z-index:2;\n  background:linear-gradient(180deg,rgba(12,18,40,.16) 0%,rgba(12,18,40,0) 24%,rgba(12,18,40,0) 68%,rgba(10,16,36,.52) 100%);\n}\n.we94-root[data-tod=\"星夜\"] .we94-scene-veil{\n  background:linear-gradient(180deg,rgba(8,14,34,.28) 0%,rgba(8,14,34,.04) 28%,rgba(8,14,34,.10) 66%,rgba(6,10,28,.68) 100%);\n}\n\n/* ===== 2A. 绘本融景柔光星点地标（告别生硬黑块，与水彩全景插画自然呼吸融合！） ===== */\n@keyframes we94OrbitSpin{to{transform:rotate(360deg);}}\n@keyframes we94OrbitRev{to{transform:rotate(-360deg);}}\n@keyframes we94PinRipple{0%{transform:scale(.72);opacity:.72;}100%{transform:scale(2.15);opacity:0;}}\n@keyframes we94StarBreathe{0%,100%{transform:scale(.94);opacity:.92;}50%{transform:scale(1.12);opacity:1;}}\n@keyframes we94ReadyGlow{0%,100%{box-shadow:0 0 0 0 rgba(238,196,92,.62),0 4px 14px rgba(168,120,28,.35);}50%{box-shadow:0 0 0 7px rgba(238,196,92,0),0 6px 20px rgba(214,158,42,.62);}}\n\n.we94-pin{\n  position:absolute;transform:translate(-50%,-50%);z-index:6;\n  display:flex;flex-direction:column;align-items:center;gap:4px;\n  background:none;border:0;padding:4px;cursor:pointer;color:#2C3654;\n  transition:transform .24s cubic-bezier(.2,.85,.3,1.1),opacity .22s ease;\n}\n.we94-pin:hover,.we94-pin.is-sel{z-index:14;transform:translate(-50%,-55%) scale(1.06);}\n.we94-scene.is-hide-pins .we94-pin{opacity:0;pointer-events:none;}\n\n/* 柔光星芒锚点：平时是轻盈呼吸光珠，悬停/选中时舒展星环与主理人微头像 */\n.we94-pin-core{\n  position:relative;width:24px;height:24px;display:grid;place-items:center;\n}\n.we94-pin-halo{\n  position:absolute;inset:-6px;border-radius:50%;pointer-events:none;\n  background:radial-gradient(circle,rgba(255,248,220,.78) 0%,rgba(148,196,255,.32) 48%,transparent 74%);\n  animation:we94StarBreathe 3.2s ease-in-out infinite;\n}\n.we94-root[data-tod=\"星夜\"] .we94-pin-halo{\n  background:radial-gradient(circle,rgba(255,238,176,.85) 0%,rgba(128,178,255,.36) 52%,transparent 76%);\n}\n.we94-pin.is-locked .we94-pin-halo{\n  background:radial-gradient(circle,rgba(222,234,255,.64) 0%,rgba(156,178,226,.22) 52%,transparent 75%);\n}\n.we94-pin.is-building .we94-pin-halo{\n  background:radial-gradient(circle,rgba(255,222,124,.90) 0%,rgba(232,162,64,.38) 52%,transparent 76%);\n}\n.we94-pin-orbit{\n  position:absolute;inset:-5px;border-radius:50%;\n  border:1px solid rgba(255,246,214,.68);\n  opacity:.55;transition:all .24s ease;pointer-events:none;\n}\n.we94-pin:hover .we94-pin-orbit,.we94-pin.is-sel .we94-pin-orbit{\n  inset:-9px;opacity:1;border:1.5px dashed rgba(255,244,200,.95);\n  animation:we94OrbitSpin 9s linear infinite;\n}\n.we94-pin.is-sel .we94-pin-core::before{\n  content:'';position:absolute;inset:-4px;border-radius:50%;\n  border:1.5px solid rgba(255,240,188,.92);animation:we94PinRipple 2s ease-out infinite;\n}\n.we94-pin-gem{\n  position:relative;z-index:2;width:12px;height:12px;transform:rotate(45deg);border-radius:3px;\n  background:linear-gradient(135deg,#FFFDF6 0%,#F3D487 58%,#7BA8EE 100%);\n  border:1.2px solid rgba(255,253,246,.95);\n  box-shadow:0 0 12px rgba(255,232,164,.9),0 2px 6px rgba(24,36,72,.35);\n  transition:all .24s ease;overflow:hidden;display:grid;place-items:center;\n}\n.we94-pin.is-locked .we94-pin-gem{\n  width:10px;height:10px;border-radius:50%;transform:none;\n  background:linear-gradient(135deg,rgba(255,253,248,.92),rgba(188,208,242,.86));\n  border:1px solid rgba(255,253,248,.9);box-shadow:0 0 10px rgba(178,206,255,.78);\n}\n.we94-pin.is-building .we94-pin-gem{\n  background:linear-gradient(135deg,#FFF8DC,#F2BA4E);\n  box-shadow:0 0 14px rgba(242,186,78,.95);\n}\n.we94-pin-av{\n  position:absolute;z-index:3;width:28px;height:28px;border-radius:50%;overflow:hidden;\n  border:1.5px solid rgba(255,246,214,.96);box-shadow:0 4px 12px rgba(18,28,62,.38);\n  opacity:0;transform:scale(.62);transition:all .22s cubic-bezier(.2,.85,.3,1.1);pointer-events:none;\n  background:#FBF7EE;\n}\n.we94-pin-av img{width:100%;height:100%;object-fit:cover;object-position:50% 14%;display:block;}\n.we94-pin:hover .we94-pin-av,.we94-pin.is-sel .we94-pin-av{opacity:1;transform:scale(1);}\n.we94-pin-dot{\n  position:absolute;top:-3px;right:-3px;z-index:4;width:8px;height:8px;border-radius:50%;\n  background:#E84A74;border:1.5px solid #FFFDF8;box-shadow:0 0 8px rgba(232,74,116,.9);\n}\n\n/* 绘本微磨砂书签铭牌（高通透柔和玻璃，日夜自动随画风柔光融合） */\n.we94-pin-plate{\n  position:relative;border-radius:999px;padding:1px;\n  background:linear-gradient(125deg,rgba(255,250,236,.88),rgba(218,188,124,.58),rgba(176,204,246,.52));\n  box-shadow:0 4px 14px rgba(22,34,68,.18),0 1px 2px rgba(255,255,255,.55);\n  transition:all .22s ease;\n}\n.we94-root[data-tod=\"星夜\"] .we94-pin-plate{\n  background:linear-gradient(125deg,rgba(244,222,162,.62),rgba(126,162,238,.42),rgba(244,222,162,.48));\n  box-shadow:0 6px 16px rgba(4,10,28,.45);\n}\n.we94-pin.is-locked .we94-pin-plate{\n  background:linear-gradient(125deg,rgba(255,253,248,.66),rgba(172,194,232,.46));\n  box-shadow:0 3px 10px rgba(22,34,68,.14);\n}\n.we94-pin:hover .we94-pin-plate,.we94-pin.is-sel .we94-pin-plate{\n  background:linear-gradient(125deg,#FFF4CC,#D4A84E,#8BB4F6);\n  box-shadow:0 6px 18px rgba(32,52,108,.28);\n}\n.we94-pin-plate-in{\n  display:flex;align-items:center;gap:5px;padding:2.5px 9px;border-radius:999px;\n  background:rgba(255,252,245,.74);color:#2A3452;\n  backdrop-filter:blur(9px) saturate(125%);-webkit-backdrop-filter:blur(9px) saturate(125%);\n  white-space:nowrap;transition:background .2s ease;\n}\n.we94-root[data-tod=\"星夜\"] .we94-pin-plate-in{\n  background:rgba(16,25,54,.62);color:#F6F1E3;\n}\n.we94-pin.is-locked .we94-pin-plate-in{\n  background:rgba(246,249,255,.64);color:#4D5E82;border:1px dashed rgba(154,174,214,.55);\n}\n.we94-root[data-tod=\"星夜\"] .we94-pin.is-locked .we94-pin-plate-in{\n  background:rgba(20,30,62,.52);color:#C4D2EE;border-color:rgba(180,200,242,.36);\n}\n.we94-pin:hover .we94-pin-plate-in,.we94-pin.is-sel .we94-pin-plate-in{\n  background:rgba(255,253,248,.92);color:#1B2644;\n}\n.we94-root[data-tod=\"星夜\"] .we94-pin:hover .we94-pin-plate-in,\n.we94-root[data-tod=\"星夜\"] .we94-pin.is-sel .we94-pin-plate-in{\n  background:rgba(24,36,74,.86);color:#FFF8E6;\n}\n.we94-pin-nm{font-family:var(--serif);font-size:11px;font-weight:800;letter-spacing:.03em;text-shadow:0 1px 0 rgba(255,255,255,.45);}\n.we94-root[data-tod=\"星夜\"] .we94-pin-nm{text-shadow:0 1px 4px rgba(0,0,0,.55);}\n.we94-pin-lv{\n  font-family:var(--mono);font-size:9.5px;font-weight:800;padding:1px 5px;border-radius:999px;\n  background:rgba(201,164,92,.22);color:#7E5614;border:1px solid rgba(201,164,92,.38);\n}\n.we94-root[data-tod=\"星夜\"] .we94-pin-lv{\n  background:rgba(242,220,159,.18);color:#F7E1A6;border-color:rgba(242,220,159,.36);\n}\n.we94-pin.is-locked .we94-pin-lv{\n  background:rgba(116,144,202,.16);color:#4A649A;border-color:rgba(116,144,202,.32);\n}\n.we94-root[data-tod=\"星夜\"] .we94-pin.is-locked .we94-pin-lv{\n  background:rgba(148,180,240,.18);color:#CFE0FF;\n}\n.we94-pin.is-building .we94-pin-lv{\n  background:rgba(232,164,54,.24);color:#8E5206;border-color:rgba(232,164,54,.55);\n}\n.we94-root[data-tod=\"星夜\"] .we94-pin.is-building .we94-pin-lv{\n  background:rgba(244,192,88,.24);color:#FFE094;\n}\n\n/* 顶部视口浮标（切入 Gal 舞台按钮 / 返回全景按钮） */\n.we94-scene-top{\n  position:absolute;left:14px;right:14px;top:12px;z-index:13;\n  display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none;\n}\n.we94-scene-top > *{pointer-events:auto;}\n.we94-stage-badge{\n  display:inline-flex;align-items:center;gap:7px;padding:5px 14px;\n  background:rgba(14,22,48,.78);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);\n  border:1px solid rgba(242,220,159,.58);color:#F9F2DF;\n  font-family:var(--serif);font-size:12px;font-weight:900;letter-spacing:.08em;\n  clip-path:polygon(9px 0,100% 0,calc(100% - 9px) 100%,0 100%);\n  box-shadow:0 6px 18px rgba(6,10,28,.38);\n}\n.we94-stage-badge small{font-family:var(--f-disp);font-size:10px;letter-spacing:.18em;color:#E5CA8E;opacity:.92;}\n\n/* ===== 2B. 明月式 Galgame 场地舞台（实景背景 + 真透明立绘 + 经典描金磨砂对话框） ===== */\n@keyframes we94GalFade{from{opacity:0;transform:scale(1.03);}to{opacity:1;transform:scale(1);}}\n@keyframes we94ActorIn{from{opacity:0;transform:translateX(-50%) translateY(14px);}to{opacity:1;transform:translateX(-50%) translateY(0);}}\n@keyframes we94Breathe{0%,100%{transform:translateX(-50%) translateY(0);}50%{transform:translateX(-50%) translateY(-4px);}}\n@keyframes we94Blink{0%,100%{opacity:.95;transform:translateY(0);}50%{opacity:.35;transform:translateY(3px);}}\n\n.we94-gal-bg{\n  position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 45%;\n  animation:we94GalFade .42s ease both;user-select:none;pointer-events:none;\n}\n.we94-root[data-tod=\"星夜\"] .we94-gal-bg{\n  filter:brightness(.66) saturate(.92) contrast(1.06) hue-rotate(8deg);\n}\n/* 底部轻暗氛围过渡（严格不加左右白边！） */\n.we94-gal-shade{\n  position:absolute;inset:0;z-index:2;pointer-events:none;\n  background:linear-gradient(180deg,rgba(10,16,38,.18) 0%,transparent 22%,transparent 60%,rgba(10,15,36,.62) 100%);\n}\n/* 透明角色立绘层：正统日系 Galgame 黄金半身大构图（针对透明图顶部留白做视觉放大与稳稳贴底） */\n.we94-gal-actor{\n  position:absolute;left:50%;bottom:18px;z-index:5;\n  height:min(104%,860px);max-width:96%;pointer-events:none;\n  transform:translateX(-50%);\n  animation:we94ActorIn .36s cubic-bezier(.2,.88,.32,1) both, we94Breathe 5.2s ease-in-out .4s infinite;\n  filter:drop-shadow(0 12px 26px rgba(10,16,40,.38));\n}\n.we94-gal-actor::before{\n  content:'';position:absolute;inset:8% -14% 12% -14%;z-index:-1;pointer-events:none;\n  background:radial-gradient(ellipse 62% 58% at 50% 42%,rgba(255,246,222,.28) 0%,rgba(148,186,255,.12) 48%,transparent 74%);\n}\n.we94-root[data-tod=\"星夜\"] .we94-gal-actor::before{\n  background:radial-gradient(ellipse 62% 58% at 50% 42%,rgba(182,164,255,.22) 0%,rgba(110,168,255,.12) 48%,transparent 74%);\n}\n.we94-gal-actor img{\n  display:block;height:100%;width:auto;max-width:100%;object-fit:contain;object-position:bottom center;\n  transform:scale(1.18);transform-origin:bottom center;\n  user-select:none;\n  -webkit-mask-image:\n    linear-gradient(90deg,transparent 0%,rgba(0,0,0,.32) 3.5%,rgba(0,0,0,.86) 8.5%,#000 13%,#000 87%,rgba(0,0,0,.86) 91.5%,rgba(0,0,0,.32) 96.5%,transparent 100%),\n    linear-gradient(180deg,#000 0%,#000 84%,rgba(0,0,0,.55) 94%,transparent 100%);\n  -webkit-mask-composite:source-in;\n  mask-image:\n    linear-gradient(90deg,transparent 0%,rgba(0,0,0,.32) 3.5%,rgba(0,0,0,.86) 8.5%,#000 13%,#000 87%,rgba(0,0,0,.86) 91.5%,rgba(0,0,0,.32) 96.5%,transparent 100%),\n    linear-gradient(180deg,#000 0%,#000 84%,rgba(0,0,0,.55) 94%,transparent 100%);\n  mask-composite:intersect;\n}\n\n/* 经典西幻 Galgame 描金角花对话框（电脑端居中黄金阅读宽度，彻底释放右下角空间，晴昼/星夜双高对比度！） */\n.we94-gal-dock{\n  position:absolute;left:50%;transform:translateX(-50%);bottom:14px;z-index:11;\n  width:min(860px,calc(100% - 36px));\n}\n.we94-gal-tbox-wrap{\n  position:relative;padding:2.5px;\n  background:linear-gradient(125deg,#F4DFAA 0%,#C9A45C 28%,#8876E4 62%,#6FA8EC 85%,#F4DFAA 100%);\n  clip-path:polygon(14px 0,calc(100% - 14px) 0,100% 14px,100% calc(100% - 14px),calc(100% - 14px) 100%,14px 100%,0 calc(100% - 14px),0 14px);\n  filter:drop-shadow(0 14px 28px rgba(8,14,36,.42));\n}\n.we94-gal-tbox{\n  position:relative;padding:18px 22px 14px 22px;cursor:pointer;\n  background:linear-gradient(162deg,rgba(255,253,249,.97),rgba(250,244,232,.96) 56%,rgba(244,246,254,.96));\n  color:#1A2542;\n  clip-path:polygon(13px 0,calc(100% - 13px) 0,100% 13px,100% calc(100% - 13px),calc(100% - 13px) 100%,13px 100%,0 calc(100% - 13px),0 13px);\n}\n.we94-root[data-tod=\"星夜\"] .we94-gal-tbox{\n  background:linear-gradient(162deg,rgba(16,24,52,.95),rgba(22,26,58,.95) 56%,rgba(14,20,44,.96));\n  color:#F2F5FF;\n}\n.we94-gal-tbox::before{\n  content:'';position:absolute;left:18px;right:18px;top:6px;height:1px;pointer-events:none;\n  background:linear-gradient(90deg,transparent,#C9A45C,transparent);opacity:.72;\n}\n.we94-gal-filigree{\n  position:absolute;width:20px;height:20px;pointer-events:none;color:#C9A45C;opacity:.75;z-index:2;\n}\n.we94-gal-filigree.tl{top:6px;left:7px;}\n.we94-gal-filigree.tr{top:6px;right:7px;transform:scaleX(-1);}\n.we94-gal-filigree.bl{bottom:6px;left:7px;transform:scaleY(-1);}\n.we94-gal-filigree.br{bottom:6px;right:7px;transform:scale(-1);}\n.we94-gal-plate{\n  position:relative;z-index:13;margin:0 0 -10px 22px;\n  display:inline-flex;align-items:center;gap:7px;padding:5.5px 26px 5.5px 16px;\n  color:#FFFDF8;font-family:var(--serif);font-weight:900;font-size:14px;letter-spacing:.10em;\n  background:var(--sp-col,linear-gradient(95deg,#2F6FD0,#7B62D6));\n  clip-path:polygon(0 0,100% 0,calc(100% - 13px) 100%,0 100%);\n  box-shadow:inset 0 -2px 0 rgba(255,238,186,.88),0 6px 14px rgba(10,16,42,.38);\n}\n.we94-gal-plate small{font-family:var(--f-disp);font-size:10.5px;letter-spacing:.12em;opacity:.92;}\n.we94-gal-line{\n  font-family:var(--serif);font-size:14.5px;font-weight:600;line-height:1.74;min-height:48px;\n  padding-right:20px;letter-spacing:.02em;color:#1A2542;\n}\n.we94-root[data-tod=\"星夜\"] .we94-gal-line{color:#F4F2E8;}\n.we94-gal-foot{\n  display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;\n  margin-top:8px;padding-top:7px;border-top:1px dashed var(--gold-line);\n}\n.we94-gal-next{\n  position:absolute;right:16px;top:18px;color:var(--gold);font-size:11px;font-weight:900;\n  animation:we94Blink 1.3s ease-in-out infinite;\n}\n\n/* 左下角精炼动态与右下角旋转星环打烊圆章 */\n.we94-scene-foot{\n  position:absolute;left:14px;right:14px;bottom:14px;z-index:11;\n  display:flex;align-items:flex-end;justify-content:space-between;gap:10px;pointer-events:none;\n}\n.we94-ticker{\n  pointer-events:auto;max-width:min(450px,68%);padding:8px 14px;\n  background:rgba(14,22,48,.82);color:#F6F0DF;border:1px solid rgba(232,202,132,.56);\n  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);\n  font-size:11.5px;line-height:1.45;backdrop-filter:blur(8px);\n}\n/* 顶部右端精致星月切角时段胶囊按钮（替代臃肿大圆球，绝不遮挡底部 Gal 对话框与角色立绘！） */\n.we94-time-pill{\n  position:relative;display:inline-flex;align-items:center;gap:6px;padding:5px 13px;cursor:pointer;\n  font:900 11.5px/1.2 var(--serif);letter-spacing:.05em;white-space:nowrap;\n  background:linear-gradient(110deg,#E8B54A 0%,#B8781C 100%);color:#FFFDF8 !important;\n  border:1.3px solid #FFF4CC;\n  clip-path:polygon(8px 0,100% 0,calc(100% - 8px) 100%,0 100%);\n  box-shadow:inset 0 -2px 0 rgba(255,246,204,.65),0 6px 16px rgba(18,22,48,.38);\n  transition:transform .16s ease,filter .16s ease;\n}\n.we94-time-pill:hover{transform:translateY(-1px);filter:brightness(1.08);}\n.we94-time-pill.is-night{\n  background:linear-gradient(110deg,#5C6BE0 0%,#342B8A 100%);border-color:#D8E4FF;\n}\n.we94-time-pill.is-pulse{animation:we94ReadyGlow 1.7s ease-in-out infinite;}\n.we94-time-sub{\n  padding:1px 6px;border-radius:999px;font:800 9.5px/1.25 var(--serif);\n  background:rgba(255,253,246,.24);color:#FFFDF8;border:1px solid rgba(255,248,216,.52);\n}\n\n/* ===== 3. 右侧面板：哈迪斯切角双层鎏金框 × 鸣潮晶格导航 × 镂空玻璃闪卡 ===== */\n.we94-drawer{\n  position:relative;z-index:10;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hidden;\n  background:\n    radial-gradient(420px 260px at 100% 0%,rgba(128,109,210,.14),transparent 70%),\n    radial-gradient(360px 240px at 0% 100%,rgba(75,126,196,.12),transparent 70%),\n    var(--parch);\n  border-left:2px solid var(--gold-line);\n  box-shadow:-10px 0 32px rgba(10,16,42,.30);color:var(--ink);\n}\n.we94-nav{\n  flex:none;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;\n  padding:8px 8px 7px;\n  background:linear-gradient(180deg,var(--parch2),transparent);\n  border-bottom:1.5px solid var(--gold-line);\n}\n.we94-nav-btn{\n  position:relative;min-width:0;padding:7px 2px 6px;border:1px solid var(--gold-line);\n  background:var(--glass-soft);color:var(--ink2);cursor:pointer;\n  font:800 10.5px/1.2 var(--serif);letter-spacing:.04em;\n  display:flex;flex-direction:column;align-items:center;gap:3px;\n  clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%);\n  transition:all .16s ease;\n}\n.we94-nav-btn:hover{border-color:var(--sky);color:var(--ink);transform:translateY(-1px);}\n.we94-nav-btn.is-on{\n  background:linear-gradient(118deg,#2F6FD0 0%,#775AD8 100%);color:#FFFDF8;border-color:transparent;\n  box-shadow:inset 0 -2.5px 0 #F4DFAA,0 4px 12px rgba(72,82,168,.32);\n}\n.we94-nav-badge{\n  position:absolute;top:2px;right:4px;min-width:16px;height:16px;padding:0 4px;border-radius:999px;\n  display:grid;place-items:center;font:900 9.5px/1 var(--mono);\n  background:linear-gradient(120deg,#E5A230,#C9661E);color:#FFFDF8;border:1px solid rgba(255,250,234,.92);\n  box-shadow:0 2px 6px rgba(18,24,52,.32);pointer-events:none;\n}\n.we94-ap-banner{\n  margin:8px 10px 0;padding:9px 11px;border-radius:11px;\n  background:linear-gradient(115deg,rgba(255,240,214,.98),rgba(255,226,222,.96));\n  border:1.5px solid #D96846;box-shadow:0 6px 18px rgba(186,62,48,.22);\n  display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;\n  color:#5A1B16;\n}\n.we94-root[data-tod=\"星夜\"] .we94-ap-banner{\n  background:linear-gradient(115deg,rgba(98,38,52,.94),rgba(78,44,86,.94));\n  border-color:#F2B86B;color:#FFF5DE;box-shadow:0 6px 20px rgba(0,4,18,.48);\n}\n.we94-ap-banner-tx{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 170px;}\n.we94-ap-banner-tx strong{font-family:var(--serif);font-size:12.5px;font-weight:900;line-height:1.25;}\n.we94-ap-banner-tx span{font-size:11px;opacity:.92;line-height:1.35;}\n.we94-req-list{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0;}\n.we94-req-chip{\n  display:inline-flex;align-items:center;gap:3px;padding:1.5px 7px;border-radius:6px;font-size:10.5px;font-weight:800;\n}\n.we94-req-chip.is-ok{background:rgba(42,148,120,.14);color:#176650;border:1px solid rgba(42,148,120,.38);}\n.we94-req-chip.is-miss{background:rgba(208,58,92,.14);color:#A81E40;border:1px solid rgba(208,58,92,.48);}\n.we94-root[data-tod=\"星夜\"] .we94-req-chip.is-ok{background:rgba(68,204,162,.18);color:#98F0D2;}\n.we94-root[data-tod=\"星夜\"] .we94-req-chip.is-miss{background:rgba(242,92,126,.22);color:#FFB2C4;}\n.we94-body{\n  flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;\n  padding:11px;display:flex;flex-direction:column;gap:11px;\n  scrollbar-width:thin;scrollbar-color:var(--gold-line) transparent;\n}\n\n/* 哈迪斯语法核心：八角切角双层框 (.we94-fx > .we94-fx-in) + 星月角花 + 斜切缎带 */\n.we94-fx{\n  position:relative;padding:2.5px;flex:none;\n  background:var(--frame,linear-gradient(135deg,#EED79E 0%,#C9A45C 24%,#8E78E4 56%,#73A9EE 82%,#EED79E 100%));\n  clip-path:polygon(var(--cut) 0,calc(100% - var(--cut)) 0,100% var(--cut),100% calc(100% - var(--cut)),calc(100% - var(--cut)) 100%,var(--cut) 100%,0 calc(100% - var(--cut)),0 var(--cut));\n  filter:drop-shadow(0 6px 14px rgba(18,28,64,.12));\n}\n.we94-fx-in{\n  position:relative;padding:11px 12px;display:flex;flex-direction:column;gap:8px;overflow:hidden;\n  background-color:var(--parch);background-image:var(--card-tex);\n  background-size:22px 22px,37px 37px,100% 100%;background-position:0 0,11px 17px,0 0;\n  color:var(--ink);\n  clip-path:polygon(calc(var(--cut) - 1px) 0,calc(100% - var(--cut) + 1px) 0,100% calc(var(--cut) - 1px),100% calc(100% - var(--cut) + 1px),calc(100% - var(--cut) + 1px) 100%,calc(var(--cut) - 1px) 100%,0 calc(100% - var(--cut) + 1px),0 calc(var(--cut) - 1px));\n}\n.we94-fx-in::before{\n  content:'';position:absolute;inset:4px;border:1px solid var(--gold-line);pointer-events:none;z-index:1;opacity:.6;\n  clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 8px,100% calc(100% - 8px),calc(100% - 8px) 100%,8px 100%,0 calc(100% - 8px),0 8px);\n}\n.we94-fx-in > *{position:relative;z-index:2;}\n.we94-orn{position:absolute;width:16px;height:16px;color:var(--gold);opacity:.88;pointer-events:none;z-index:3;}\n.we94-orn.tl{top:5px;left:5px;} .we94-orn.tr{top:5px;right:5px;transform:scaleX(-1);}\n.we94-orn.bl{bottom:5px;left:5px;transform:scaleY(-1);} .we94-orn.br{bottom:5px;right:5px;transform:scale(-1,-1);}\n\n/* 哈迪斯斜切标题缎带 */\n.we94-ribbon{\n  display:inline-flex;align-items:center;gap:6px;padding:4px 20px 4px 10px;\n  color:#FFFDF8;font-family:var(--serif);font-weight:900;font-size:12.5px;letter-spacing:.08em;\n  background:var(--rib,linear-gradient(95deg,#2F6FD0,#755AD8));\n  clip-path:polygon(0 0,100% 0,calc(100% - 11px) 100%,0 100%);\n  box-shadow:inset 0 -2px 0 rgba(255,235,180,.78);\n}\n.we94-ribbon .k{font-family:var(--f-disp);font-size:9px;letter-spacing:.2em;opacity:.86;}\n.we94-ribbon.is-gold{--rib:linear-gradient(95deg,#C89232,#8E5E14);}\n.we94-ribbon.is-rose{--rib:linear-gradient(95deg,#D44B6E,#942C4E);}\n.we94-ribbon.is-mint{--rib:linear-gradient(95deg,#2A9472,#1E6A58);}\n.we94-ribbon.is-mine{--rib:linear-gradient(95deg,#2D7AD2,#3A58B8);}\n\n.we94-row{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;}\n.we94-sec-ttl{font-family:var(--serif);font-size:13px;font-weight:900;color:var(--ink);display:inline-flex;align-items:center;gap:5px;}\n.we94-muted{font-size:11.5px;color:var(--ink2);line-height:1.5;}\n.we94-tags{display:flex;flex-wrap:wrap;gap:5px;align-items:center;}\n.we94-tag{\n  display:inline-flex;align-items:center;gap:4px;padding:2.5px 9px;\n  font-size:10.5px;font-weight:800;\n  background:rgba(59,120,216,.11);color:#264E8E;border-left:2.5px solid #3B78D8;\n  clip-path:polygon(4px 0,100% 0,calc(100% - 4px) 100%,0 100%);\n}\n.we94-root[data-tod=\"星夜\"] .we94-tag{background:rgba(120,174,255,.16);color:#BFD8FF;}\n.we94-tag.is-gold{background:rgba(201,164,92,.18);color:#7A500C;border-left-color:#C9A45C;}\n.we94-root[data-tod=\"星夜\"] .we94-tag.is-gold{color:#F6DE9F;}\n.we94-tag.is-mint{background:rgba(42,148,120,.15);color:#1A6C56;border-left-color:#2A9478;}\n.we94-root[data-tod=\"星夜\"] .we94-tag.is-mint{color:#8CE8CB;}\n.we94-tag.is-rose{background:rgba(201,67,106,.15);color:#982246;border-left-color:#C9436A;}\n.we94-root[data-tod=\"星夜\"] .we94-tag.is-rose{color:#FFA4BF;}\n\n.we94-grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;}\n\n/* ===== 镂空玻璃闪卡（素材格 / 地块格 / 药膳格 / 仆从卡） ===== */\n.we94-glass{\n  position:relative;overflow:hidden;padding:8px 9px;text-align:left;cursor:pointer;\n  border:1px solid var(--mc,var(--gold-line));color:var(--ink);\n  background:linear-gradient(150deg,var(--glass),var(--mt,rgba(232,240,254,.55)));\n  clip-path:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px);\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 3px 10px rgba(24,36,78,.08);\n  display:flex;flex-direction:column;gap:4px;min-width:0;\n  transition:transform .16s ease,box-shadow .16s ease,border-color .16s ease;\n}\n.we94-root[data-tod=\"星夜\"] .we94-glass{\n  background:linear-gradient(150deg,rgba(24,34,68,.90),rgba(30,40,78,.78));\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 4px 12px rgba(0,0,0,.32);\n}\n.we94-glass::after{\n  content:'';position:absolute;inset:0;pointer-events:none;z-index:1;\n  background:linear-gradient(115deg,transparent 32%,rgba(255,255,255,.42) 50%,transparent 68%);\n  transform:translateX(-125%);transition:transform .72s ease;\n}\n.we94-glass:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 18px rgba(24,38,84,.16);}\n.we94-glass:hover:not(:disabled)::after{transform:translateX(125%);}\n.we94-glass.is-on{\n  border-color:#C9A45C;box-shadow:inset 0 0 0 1.5px rgba(242,220,159,.75),0 6px 16px rgba(128,109,210,.22);\n}\n.we94-glass:disabled{opacity:.46;cursor:not-allowed;}\n.we94-glass > *:not(.we94-wm){position:relative;z-index:2;}\n.we94-wm{\n  position:absolute;right:-4px;bottom:-4px;width:44px;height:44px;\n  opacity:.13;pointer-events:none;z-index:1;color:var(--mc,#C9A45C);\n}\n.we94-glass.is-elem-herb{--mc:#3C9654;--mt:rgba(222,248,228,.62);}\n.we94-glass.is-elem-ice{--mc:#3282D2;--mt:rgba(220,240,255,.64);}\n.we94-glass.is-elem-fire{--mc:#D45438;--mt:rgba(255,232,224,.64);}\n.we94-glass.is-elem-star{--mc:#7D5CE0;--mt:rgba(236,228,255,.66);}\n.we94-glass.is-elem-ore{--mc:#B8822E;--mt:rgba(252,242,216,.68);}\n\n/* ===== 自由炼金：哈迪斯旋转星环魔导圆章 + 切角投材槽 ===== */\n.we94-alc-head{display:grid;grid-template-columns:76px minmax(0,1fr);gap:11px;align-items:center;}\n.we94-roundel{width:74px;height:74px;position:relative;display:grid;place-items:center;flex:none;}\n.we94-roundel-ring{\n  position:absolute;inset:0;border-radius:50%;\n  background:conic-gradient(from 0deg,#C9A45C,transparent 28%,#806DD2 50%,transparent 78%,#C9A45C);\n  -webkit-mask:radial-gradient(circle,transparent 30px,#000 31px,#000 36px,transparent 37px);\n  mask:radial-gradient(circle,transparent 30px,#000 31px,#000 36px,transparent 37px);\n  animation:we94OrbitSpin 12s linear infinite;\n}\n.we94-roundel-core{\n  width:56px;height:56px;border-radius:50%;display:grid;place-items:center;\n  background:radial-gradient(circle at 32% 28%,#FFFDF8 0%,#EAE3F8 58%,#D7C8F0 100%);\n  box-shadow:inset 0 0 0 2px #C9A45C,0 6px 14px rgba(34,46,92,.22);color:#5E42B8;\n}\n.we94-root[data-tod=\"星夜\"] .we94-roundel-core{\n  background:radial-gradient(circle at 32% 28%,#38427A 0%,#1E2754 65%,#12183A 100%);color:#F4DFAA;\n}\n.we94-slots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;}\n.we94-slot{\n  min-height:58px;border:1.5px dashed var(--gold-line);background:var(--glass-soft);\n  clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 8px,100% calc(100% - 8px),calc(100% - 8px) 100%,8px 100%,0 calc(100% - 8px),0 8px);\n  display:flex;flex-direction:column;align-items:center;justify-content:center;padding:5px;cursor:pointer;\n  font-size:11px;color:var(--ink2);transition:all .16s ease;\n}\n.we94-slot.is-filled{\n  border-style:solid;border-color:#7B62D6;\n  background:linear-gradient(155deg,rgba(255,253,248,.96),rgba(232,224,255,.88));\n  color:#1E294A;font-weight:800;\n}\n.we94-root[data-tod=\"星夜\"] .we94-slot.is-filled{\n  background:linear-gradient(155deg,#2E2B62,#1C254E);color:#F7F1E2;\n}\n@keyframes we94Prism{0%{background-position:0% 50%;}100%{background-position:300% 50%;}}\n.we94-mutant-banner{\n  padding:6px 10px;font-size:11.5px;font-weight:900;color:#FFFDF8;text-align:center;\n  background:linear-gradient(110deg,#D4648E,#E4AD46,#3AB894,#5A98F0,#9C76E8,#D4648E);\n  background-size:300% 300%;animation:we94Prism 6s linear infinite;\n  clip-path:polygon(9px 0,100% 0,calc(100% - 9px) 100%,0 100%);\n  text-shadow:0 1px 3px rgba(18,22,48,.45);\n}\n\n/* ===== 异界折叠矿洞：鸣潮暗金晶格扫雷棋盘 ===== */\n.we94-mine-board{\n  display:grid;gap:4px;padding:8px;\n  background:linear-gradient(155deg,#141E3C,#231E48);\n  border:1.5px solid var(--gold);\n  clip-path:polygon(10px 0,calc(100% - 10px) 0,100% 10px,100% calc(100% - 10px),calc(100% - 10px) 100%,10px 100%,0 calc(100% - 10px),0 10px);\n  box-shadow:inset 0 0 24px rgba(80,120,240,.22);\n}\n.we94-cell{\n  aspect-ratio:1/1;border:1px solid rgba(242,220,159,.42);\n  background:linear-gradient(145deg,#33477E,#22315C);color:#FFFDF8;\n  clip-path:polygon(5px 0,100% 0,100% calc(100% - 5px),calc(100% - 5px) 100%,0 100%,0 5px);\n  font:900 13px/1 var(--f-disp);display:grid;place-items:center;cursor:pointer;padding:0;\n  transition:transform .12s ease,filter .14s ease;\n}\n.we94-cell:hover:not(:disabled){transform:scale(1.06);filter:brightness(1.15);border-color:#FFF2C4;}\n.we94-cell.is-open{background:#F5EFE2;color:#1D2A4A;border-color:rgba(196,162,92,.48);cursor:default;}\n.we94-cell.is-mine{background:linear-gradient(145deg,#E04A70,#982242);color:#FFFDF8;}\n.we94-cell.is-flag{background:linear-gradient(145deg,#E4B24A,#9E6C18);color:#FFFDF8;}\n.we94-cell.is-loot{background:linear-gradient(145deg,#FFF5CC,#E5C56C);color:#5A3804;box-shadow:inset 0 0 10px rgba(255,255,255,.7);}\n\n/* ===== 骨干立绘闪卡 ===== */\n.we94-staff-grid{display:grid;grid-template-columns:86px minmax(0,1fr);gap:10px;align-items:start;}\n.we94-staff-pic{\n  position:relative;width:86px;height:122px;padding:2.5px;cursor:pointer;\n  background:linear-gradient(145deg,#F4DFAA,#6DA6EE 48%,#A68CE8 82%,#F4DFAA);\n  clip-path:polygon(9px 0,calc(100% - 9px) 0,100% 9px,100% 100%,0 100%,0 9px);\n  transition:transform .16s ease;\n}\n.we94-staff-pic:hover{transform:translateY(-2px) scale(1.02);}\n.we94-staff-pic img{\n  width:100%;height:100%;object-fit:cover;object-position:50% 10%;display:block;\n  clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 8px,100% 100%,0 100%,0 8px);\n}\n\n/* ===== 4. 哈迪斯神恩弹窗（3D翻牌政令3选1 / 突发抉择 / 逐客税票账单） ===== */\n@keyframes we94FlipIn{0%{opacity:0;transform:rotateY(72deg) scale(.92);}100%{opacity:1;transform:rotateY(0) scale(1);}}\n.we94-modal-bg{\n  position:absolute;inset:0;z-index:42;background:rgba(8,14,34,.74);backdrop-filter:blur(6px);\n  display:flex;align-items:center;justify-content:center;padding:16px;\n}\n.we94-modal-shell{\n  --cut:15px;width:min(580px,100%);max-height:90%;display:flex;flex-direction:column;\n}\n.we94-modal-shell > .we94-fx-in{max-height:100%;overflow-y:auto;padding:16px 18px 18px;gap:11px;}\n.we94-modal-title{font-family:var(--serif);font-size:17px;font-weight:900;color:var(--ink);letter-spacing:.06em;}\n.we94-boon-list{display:flex;flex-direction:column;gap:9px;perspective:900px;}\n.we94-boon{\n  --cut:10px;cursor:pointer;border:0;background:none;padding:0;text-align:left;width:100%;\n  animation:we94FlipIn .48s cubic-bezier(.2,.9,.28,1.12) both;\n  animation-delay:calc(var(--i,0) * 95ms);\n}\n.we94-boon .we94-fx{transition:transform .16s ease,filter .16s ease;}\n.we94-boon:hover .we94-fx{transform:translateY(-2px);filter:drop-shadow(0 10px 22px rgba(20,32,78,.28));}\n.we94-boon .we94-fx-in{padding:10px 13px;gap:4px;}\n\n.we94-tick-list{\n  max-height:215px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;\n  padding:8px;background:var(--glass-soft);border:1px solid var(--gold-line);\n}\n.we94-tick{\n  display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;\n  padding:5px 8px;border-bottom:1px dashed var(--gold-line);\n  animation:we94Pop .24s ease both;\n}\n.we94-tick.is-hi{background:rgba(201,164,92,.18);font-weight:800;}\n.we94-ptag{\n  font-family:var(--f-disp);font-weight:900;font-size:12px;color:#FFFDF8;padding:2px 10px 2px 13px;\n  background:linear-gradient(95deg,#2F6FD0,#7358D8);\n  clip-path:polygon(8px 0,100% 0,100% 100%,8px 100%,0 50%);white-space:nowrap;\n}\n.we94-tick.is-hi .we94-ptag{background:linear-gradient(95deg,#D49A34,#9A6614);}\n@keyframes we94Pop{from{opacity:0;transform:translateY(6px);}to{opacity:1;transform:none;}}\n\n@keyframes we94ToastShake{0%,100%{transform:translate(-50%,-50%);}18%{transform:translate(calc(-50% - 7px),-50%);}36%{transform:translate(calc(-50% + 7px),-50%);}54%{transform:translate(calc(-50% - 4px),-50%);}72%{transform:translate(calc(-50% + 3px),-50%);}}\n@keyframes we94ToastDrain{from{transform:scaleX(1);}to{transform:scaleX(0);}}\n#wm94-estate-overlay .we94-toast{\n  position:absolute;left:50%;top:42%;bottom:auto;transform:translate(-50%,calc(-50% - 10px)) scale(.95);z-index:999;\n  display:none;align-items:center;justify-content:center;gap:10px;overflow:hidden;\n  padding:13px 24px 15px;font:900 14.5px/1.45 var(--serif);letter-spacing:.04em;\n  background:linear-gradient(115deg,#1D2D5C,#463488);color:#FFFDF8 !important;\n  border:2px solid #F4DFAA;border-radius:14px;\n  box-shadow:0 18px 46px rgba(6,10,32,.68),0 0 0 4px rgba(244,223,170,.26);\n  opacity:0;pointer-events:none;transition:opacity .2s ease,transform .22s cubic-bezier(.2,.9,.28,1.1);\n  max-width:min(560px,90vw);text-align:left;cursor:pointer;\n}\n#wm94-estate-overlay .we94-toast.is-show{display:flex;opacity:1;pointer-events:auto;transform:translate(-50%,-50%) scale(1);}\n#wm94-estate-overlay .we94-toast.is-err{\n  background:linear-gradient(115deg,#8E1D3A,#C7364F);border-color:#FFE0B8;\n  box-shadow:0 18px 48px rgba(124,18,46,.62),0 0 0 4px rgba(255,148,168,.40);\n}\n#wm94-estate-overlay .we94-toast.is-err.is-show{animation:we94ToastShake .42s ease both;}\n#wm94-estate-overlay .we94-toast.is-warn{\n  background:linear-gradient(115deg,#8C4B12,#C67B20);border-color:#FFF0BA;\n  box-shadow:0 18px 44px rgba(114,58,10,.56),0 0 0 4px rgba(255,212,126,.36);\n}\n#wm94-estate-overlay .we94-toast.is-ok{\n  background:linear-gradient(115deg,#16614E,#268E72);border-color:#BFF5DF;\n  box-shadow:0 16px 40px rgba(14,72,56,.52),0 0 0 4px rgba(140,232,203,.30);\n}\n#wm94-estate-overlay .we94-toast.is-gold{\n  background:linear-gradient(115deg,#6E4612,#C88D2A 56%,#7846A6);border-color:#FFF2BE;\n  box-shadow:0 18px 46px rgba(102,64,14,.58),0 0 0 4px rgba(255,228,142,.40);\n}\n#wm94-estate-overlay .we94-toast-ic{\n  width:26px;height:26px;border-radius:50%;flex:none;display:grid;place-items:center;\n  font-size:14px;font-weight:900;background:rgba(255,255,255,.20);border:1.2px solid rgba(255,255,255,.52);\n}\n#wm94-estate-overlay .we94-toast-tx{flex:1 1 auto;min-width:0;color:#FFFDF8 !important;word-break:break-word;}\n#wm94-estate-overlay .we94-toast-x{font-size:14px;font-weight:900;opacity:.82;flex:none;padding-left:6px;color:#FFFDF8 !important;}\n#wm94-estate-overlay .we94-toast-bar{\n  position:absolute;left:0;right:0;bottom:0;height:3px;\n  background:rgba(255,248,220,.78);transform-origin:left center;pointer-events:none;\n  animation:we94ToastDrain var(--toast-ms,3000ms) linear forwards;\n}\n\n/* ===== v3 新增：显性空岛升阶脉冲按钮 / 丝缕4步开荒引导 / Gal LLM 谈心面板 / 仪式感闪卡大弹窗 ===== */\n.we94-stage-btn{\n  cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:4px 11px;\n  font:800 11.5px/1.2 var(--serif);letter-spacing:.04em;border-radius:999px;\n  background:linear-gradient(110deg,#FFF8E4,#F3D896);color:#5A3808;border:1.2px solid #C9A45C;\n  transition:transform .16s ease,filter .16s ease;white-space:nowrap;\n}\n.we94-root[data-tod=\"星夜\"] .we94-stage-btn{background:linear-gradient(110deg,#433115,#6B4D1E);color:#FFEBB8;border-color:#E5CA8E;}\n.we94-stage-btn:hover{transform:translateY(-1px);filter:brightness(1.06);}\n.we94-stage-btn.is-ready{\n  background:linear-gradient(110deg,#F5C24C,#DF8924);color:#FFFDF8 !important;border-color:#FFF3C4;\n  animation:we94ReadyGlow 1.9s ease-in-out infinite;\n}\n.we94-scene-pill-btn{\n  display:inline-flex;align-items:center;gap:5px;padding:4px 11px;border-radius:999px;cursor:pointer;\n  font:800 11px/1.2 var(--serif);color:#263252;border:1px solid rgba(255,252,244,.82);\n  background:rgba(255,252,246,.76);backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px);\n  box-shadow:0 4px 14px rgba(18,28,62,.16);transition:all .18s ease;white-space:nowrap;\n}\n.we94-root[data-tod=\"星夜\"] .we94-scene-pill-btn{background:rgba(16,26,56,.68);color:#F7F0DF;border-color:rgba(242,220,159,.45);}\n.we94-scene-pill-btn:hover{transform:translateY(-1px);background:rgba(255,253,248,.94);}\n.we94-root[data-tod=\"星夜\"] .we94-scene-pill-btn:hover{background:rgba(28,42,84,.88);}\n\n/* 丝缕 4 步开荒引导条 */\n.we94-guide-bar{\n  margin:8px 10px 0;padding:8px 10px;border-radius:11px;\n  background:linear-gradient(145deg,rgba(255,251,238,.95),rgba(237,244,254,.92));\n  border:1.2px solid rgba(201,164,92,.62);box-shadow:0 4px 14px rgba(24,38,76,.08);\n  display:flex;flex-direction:column;gap:6px;\n}\n.we94-root[data-tod=\"星夜\"] .we94-guide-bar{background:linear-gradient(145deg,rgba(28,38,74,.92),rgba(20,28,58,.92));border-color:rgba(229,202,142,.42);}\n.we94-guide-steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;}\n.we94-gstep{\n  display:flex;align-items:center;gap:5px;padding:5px 7px;border-radius:8px;cursor:pointer;text-align:left;\n  font-size:11px;font-weight:700;color:var(--ink);border:1px solid var(--gold-line);background:var(--glass);\n  transition:all .15s ease;min-width:0;\n}\n.we94-gstep:hover{border-color:var(--sky);transform:translateY(-1px);}\n.we94-gstep.is-done{opacity:.72;border-color:rgba(42,148,120,.55);background:rgba(42,148,120,.10);text-decoration:line-through;}\n.we94-gstep-dot{width:15px;height:15px;border-radius:50%;flex:none;display:grid;place-items:center;font-size:10px;font-weight:900;background:rgba(201,164,92,.25);color:#7E5614;}\n.we94-gstep.is-done .we94-gstep-dot{background:#2A9478;color:#FFFDF8;}\n\n/* 在建工地进度条 */\n.we94-build-prog{display:flex;flex-direction:column;gap:5px;padding:8px 10px;border-radius:10px;background:rgba(232,174,62,.14);border:1px solid rgba(201,164,92,.58);}\n.we94-pbar-line{height:7px;border-radius:999px;background:rgba(24,36,72,.16);overflow:hidden;}\n.we94-root[data-tod=\"星夜\"] .we94-pbar-line{background:rgba(255,255,255,.14);}\n.we94-pbar-line > i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#4080DF,#E6B24E);transition:width .28s ease;}\n\n/* Gal 舞台深度谈心输入与记录区 — 高权重 + !important 彻底免疫 SillyTavern 暗色全局主题污染！ */\n#wm94-estate-overlay .we94-gal-tbox{\n  background:linear-gradient(162deg,rgba(255,253,249,.98),rgba(250,244,232,.97) 56%,rgba(244,246,254,.97)) !important;\n  color:#1A2542 !important;\n}\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] .we94-gal-tbox{\n  background:linear-gradient(162deg,rgba(16,24,52,.96),rgba(22,26,58,.96) 56%,rgba(14,20,44,.97)) !important;\n  color:#F2F5FF !important;\n}\n#wm94-estate-overlay .we94-gal-line{color:#1A2542 !important;}\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] .we94-gal-line{color:#F4F2E8 !important;}\n#wm94-estate-overlay .we94-gal-chatlog{\n  max-height:132px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;\n  padding:4px 2px;margin-bottom:8px;scrollbar-width:thin;\n}\n#wm94-estate-overlay .we94-gal-msg{font-size:13px;font-weight:700;line-height:1.58;padding:8px 13px;border-radius:11px;max-width:94%;word-break:break-word;text-shadow:none !important;}\n#wm94-estate-overlay .we94-gal-msg.is-staff{\n  align-self:flex-start;\n  background:linear-gradient(135deg,#FBF3E2,#F4E9D2) !important;\n  border:1.2px solid rgba(182,138,58,.72) !important;\n  color:#18233E !important;\n  box-shadow:0 2px 6px rgba(110,82,28,.10);\n}\n#wm94-estate-overlay .we94-gal-msg.is-player{\n  align-self:flex-end;\n  background:linear-gradient(135deg,#DCEBFF,#E4ECFF) !important;\n  border:1.2px solid rgba(68,128,214,.68) !important;\n  color:#102B58 !important;\n}\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] .we94-gal-msg.is-staff{\n  background:rgba(34,44,84,.92) !important;border-color:rgba(242,220,159,.48) !important;color:#FFFBF0 !important;box-shadow:none;\n}\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] .we94-gal-msg.is-player{\n  background:rgba(52,110,206,.48) !important;border-color:rgba(144,192,255,.58) !important;color:#F4F8FF !important;\n}\n#wm94-estate-overlay .we94-gal-topics{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;}\n#wm94-estate-overlay button.we94-gal-topic{\n  font-size:11.5px !important;font-weight:700 !important;padding:5px 11px !important;border-radius:999px !important;cursor:pointer;\n  border:1.2px solid rgba(178,136,56,.78) !important;\n  background:linear-gradient(180deg,#FFFDF8,#F7EED8) !important;\n  color:#1D2B4E !important;text-shadow:none !important;transition:all .15s ease;max-width:100%;text-align:left;\n  box-shadow:0 2px 5px rgba(84,64,24,.09);\n}\n#wm94-estate-overlay button.we94-gal-topic:hover{background:linear-gradient(180deg,#FFF4D2,#F9E2A2) !important;border-color:#C28822 !important;color:#472A04 !important;}\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] button.we94-gal-topic{\n  border-color:rgba(242,220,159,.52) !important;background:rgba(36,46,88,.92) !important;color:#FCECC0 !important;box-shadow:none;\n}\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] button.we94-gal-topic:hover{background:rgba(242,220,159,.28) !important;color:#FFFDF8 !important;}\n#wm94-estate-overlay .we94-gal-input-row{display:flex;gap:7px;align-items:center;}\n#wm94-estate-overlay input.we94-gal-input{\n  flex:1;min-width:0;padding:7.5px 13px !important;border-radius:999px !important;margin:0 !important;height:auto !important;\n  border:1.5px solid rgba(176,134,58,.75) !important;\n  background:#FFFFFF !important;background-color:#FFFFFF !important;color:#18233E !important;\n  font:600 12.5px/1.35 inherit !important;outline:none;box-shadow:inset 0 1px 3px rgba(24,38,76,.08) !important;\n}\n#wm94-estate-overlay input.we94-gal-input::placeholder{color:#5A6B8E !important;opacity:1 !important;}\n#wm94-estate-overlay input.we94-gal-input:focus{border-color:#3B78D8 !important;box-shadow:0 0 0 2.5px rgba(59,120,216,.22) !important;}\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] input.we94-gal-input{\n  border-color:rgba(242,220,159,.58) !important;background:rgba(12,18,44,.92) !important;background-color:rgba(12,18,44,.92) !important;color:#FFFDF8 !important;\n}\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] input.we94-gal-input::placeholder{color:rgba(218,228,250,.72) !important;}\n#wm94-estate-overlay .we94-root[data-tod=\"星夜\"] input.we94-gal-input:focus{border-color:#FFF0BC !important;box-shadow:0 0 0 2px rgba(242,220,159,.25) !important;}\n.we94-staff-mini-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;}\n.we94-staff-mini{\n  display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:10px;cursor:pointer;text-align:left;\n  border:1px solid var(--gold-line);background:var(--glass-soft);color:var(--ink);transition:transform .16s ease,border-color .16s ease;\n}\n.we94-staff-mini:hover{transform:translateY(-1px);border-color:var(--gold);}\n.we94-staff-mini-av{width:34px;height:34px;border-radius:9px;overflow:hidden;flex:none;border:1.5px solid var(--gold);background:#1C2850;}\n.we94-staff-mini-av img{width:100%;height:100%;object-fit:cover;object-position:50% 14%;display:block;}\n.we94-staff-mini-tx{min-width:0;display:flex;flex-direction:column;gap:1px;}\n.we94-staff-mini-tx strong{font-size:12px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n.we94-staff-mini-tx span{font-size:10.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n\n/* 仪式感特写闪卡弹窗（炼金出锅 / 药膳上菜 / 扩建竣工 / 空岛升阶路线图） */\n.we94-hero-banner{\n  position:relative;border-radius:12px;overflow:hidden;border:1.5px solid var(--gold-line);\n  background:linear-gradient(135deg,rgba(47,111,208,.12),rgba(201,164,92,.22),rgba(123,98,214,.14));\n  padding:13px 14px;display:flex;gap:12px;align-items:center;\n}\n.we94-hero-banner.is-mutant{\n  background:linear-gradient(135deg,rgba(244,196,78,.28),rgba(218,98,154,.22),rgba(116,158,242,.26));\n  border-color:#E5B74C;box-shadow:0 0 22px rgba(235,184,72,.35);\n}\n.we94-hero-ava{width:64px;height:64px;border-radius:12px;overflow:hidden;flex:none;border:1.5px solid #D6AF5C;background:#1A2448;}\n.we94-hero-ava img{width:100%;height:100%;object-fit:cover;object-position:50% 14%;display:block;}\n.we94-stage-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;}\n.we94-stage-card{\n  position:relative;border-radius:11px;overflow:hidden;border:1.5px solid var(--gold-line);\n  background:var(--glass-soft);display:flex;flex-direction:column;\n}\n.we94-stage-card.is-cur{border-color:#3B78D8;box-shadow:0 0 0 2px rgba(59,120,216,.28);}\n.we94-stage-card.is-next{border-color:#D8A034;box-shadow:0 0 0 2px rgba(216,160,52,.32);}\n.we94-stage-thumb{position:relative;width:100%;aspect-ratio:16 / 9;overflow:hidden;background:#131C38;}\n.we94-stage-thumb img{width:100%;height:100%;object-fit:cover;display:block;}\n.we94-stage-meta{padding:8px 9px;display:flex;flex-direction:column;gap:4px;font-size:11px;}\n.we94-req-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;}\n.we94-req-item{padding:7px 9px;border-radius:9px;background:var(--glass-soft);border:1px solid var(--gold-line);display:flex;flex-direction:column;gap:4px;font-size:11px;}\n.we94-req-item.is-ok{border-color:rgba(42,148,120,.65);background:rgba(42,148,120,.10);}\n.we94-ai-note{padding:8px 10px;border-radius:10px;background:rgba(123,98,214,.12);border:1px solid rgba(146,124,224,.45);font-size:11.5px;line-height:1.55;color:var(--ink);}\n\n/* ===== GitHub game-icons 彩色流光素材徽章 & pokemon-cards-css 结晶全息闪卡 ===== */\n@keyframes we94HoloShift{0%,100%{background-position:0% 50%;}50%{background-position:100% 50%;}}\n.we94-alch-badge{\n  width:46px;height:46px;border-radius:12px;flex:none;display:grid;place-items:center;\n  background:radial-gradient(circle at 30% 24%,rgba(255,255,255,.94),rgba(242,244,254,.72) 64%,var(--ic-soft,rgba(201,164,92,.22)));\n  border:1.3px solid var(--ic-bd,rgba(201,164,92,.58));\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.86),0 4px 12px rgba(24,36,76,.14);\n}\n.we94-root[data-tod=\"星夜\"] .we94-alch-badge{\n  background:radial-gradient(circle at 30% 24%,rgba(44,58,108,.92),rgba(20,28,58,.86) 68%,var(--ic-soft,rgba(229,202,142,.24)));\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 4px 12px rgba(0,4,18,.38);\n}\n.we94-alch-badge.is-lg{width:74px;height:74px;border-radius:18px;}\n.we94-alch-badge.is-sm{width:40px;height:40px;border-radius:10px;}\n.we94-alch-badge svg{display:block;filter:drop-shadow(0 2px 4px rgba(18,28,62,.24));}\n.we94-tag{max-width:100%;white-space:normal;overflow-wrap:anywhere;word-break:break-word;}\n.we94-holo-card{\n  position:relative;border-radius:16px;padding:2.5px;overflow:hidden;\n  background:linear-gradient(128deg,#FFE8A3,#FF9BD2,#85D6FF,#B69CFF,#FFE8A3);\n  background-size:240% 240%;animation:we94HoloShift 4.5s ease infinite;\n  box-shadow:0 14px 32px rgba(68,54,136,.28);\n}\n.we94-holo-in{\n  position:relative;border-radius:13.5px;padding:14px 15px;overflow:hidden;\n  background:radial-gradient(circle at 22% 16%,#2B2458 0%,#161A3D 68%,#101530 100%);\n  color:#FFF9EB;display:flex;gap:13px;align-items:center;\n}\n.we94-holo-in::after{\n  content:'';position:absolute;inset:0;pointer-events:none;mix-blend-mode:color-dodge;opacity:.34;\n  background:repeating-linear-gradient(118deg,transparent 0 18px,rgba(255,214,132,.36) 18px 20px,rgba(140,224,255,.36) 24px 27px,transparent 32px 54px);\n}\n.we94-parch-cert{\n  position:relative;border-radius:11px;padding:13px 14px;\n  background:radial-gradient(ellipse at 50% 18%,#FFFDF6 0%,#F6E9D0 72%,#E8D4AE 100%);\n  border:1.8px solid #9E7438;color:#352412;\n  box-shadow:inset 0 0 0 2.5px rgba(255,253,246,.9),inset 0 0 0 4px rgba(158,116,56,.42),inset 0 0 22px rgba(138,98,42,.18);\n  display:flex;gap:12px;align-items:center;\n}\n.we94-root[data-tod=\"星夜\"] .we94-parch-cert{\n  background:linear-gradient(155deg,#252246,#1B2344);color:#FBF2DE;border-color:#D8B468;\n  box-shadow:inset 0 0 0 2px rgba(229,202,142,.22),inset 0 0 24px rgba(0,4,20,.45);\n}\n\n/* 移动端窄屏自适应（360px / 390px 零横向溢出、顶栏极致2行清爽、上半舞台宽敞不挤脸！） */\n@media (max-width: 860px){\n  .we94-hud{padding:4px 6px;gap:3px 4px;}\n  .we94-hud-grp{gap:3px;}\n  .we94-star-orb{width:24px;height:24px;font-size:10px;}\n  .we94-title-col strong{font-size:11px;max-width:116px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n  .we94-title-col span{display:none;}\n  .we94-pill,.we94-stage-btn{padding:2px 6px;font-size:9.5px;gap:3px;}\n  .we94-pill.is-mob-hide,.we94-pbar.is-mob-hide,.we94-btn.is-mob-hide{display:none !important;}\n  .we94-hud .we94-btn.is-sm{min-height:22px;padding:2px 7px;font-size:9.5px;}\n  .we94-pbar{padding:2px 5px;font-size:9px;gap:4px;}\n  .we94-ptrack{width:28px;height:6px;}\n  .we94-main{grid-template-columns:minmax(0,1fr);grid-template-rows:48% 52%;}\n  .we94-scene{min-height:230px;}\n  .we94-drawer{border-left:none;border-top:2px solid var(--gold-line);}\n  .we94-pin-core{width:20px;height:20px;}\n  .we94-pin-plate-in{padding:2px 7px;gap:4px;}\n  .we94-pin-nm{font-size:10px;}\n  .we94-pin-lv{font-size:8.5px;padding:1px 4px;}\n  .we94-scene-top{left:6px;right:6px;top:6px;gap:4px;flex-wrap:nowrap;align-items:center;}\n  .we94-scene-top .we94-tags{flex-wrap:nowrap;gap:4px;}\n  .we94-scene-top .we94-btn.is-sm{min-height:22px;padding:2px 7px;font-size:9.5px;}\n  .we94-scene-top .we94-btn.is-sm:not(.is-gold):not(.is-pri){background:rgba(255,252,246,.86);backdrop-filter:blur(6px);}\n  .we94-scene-top .we94-btn.is-mob-hide{display:none !important;}\n  .we94-stage-badge{padding:1.5px 5px;gap:3px;font-size:9.5px;background:rgba(14,22,48,.58);}\n  .we94-stage-badge > span,.we94-stage-badge > svg{display:none;}\n  .we94-time-pill{padding:3px 8px;font-size:9.5px;gap:3px;}\n  .we94-time-sub{display:none;}\n  .we94-ticker{font-size:10px;padding:4px 8px;max-width:94%;}\n  /* 手机端立绘：宽敞通透展示完整上半身与背景天空，绝不被顶栏和对话框夹扁！ */\n  .we94-gal-actor{bottom:10%;height:min(92%,315px);max-width:98%;}\n  .we94-gal-actor img{transform:scale(1.06);}\n  .we94-gal-dock{left:6px;right:6px;bottom:4px;width:auto;transform:none;max-width:none;}\n  .we94-gal-dock.is-pure-view .we94-gal-tbox-wrap{display:none;}\n  .we94-gal-dock.is-pure-view{bottom:6px;}\n  .we94-gal-tbox-wrap{padding:1.5px;filter:drop-shadow(0 8px 18px rgba(8,14,36,.32));}\n  #wm94-estate-overlay .we94-gal-tbox{\n    padding:7px 9px 6px !important;\n    background:linear-gradient(162deg,rgba(255,253,249,.86),rgba(250,244,232,.84)) !important;\n    backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);\n  }\n  #wm94-estate-overlay .we94-root[data-tod=\"星夜\"] .we94-gal-tbox{\n    background:linear-gradient(162deg,rgba(16,24,52,.84),rgba(14,20,44,.86)) !important;\n  }\n  .we94-gal-filigree{display:none;}\n  .we94-gal-plate{margin:0 0 -5px 8px;font-size:10px;padding:2px 11px 2px 7px;}\n  .we94-gal-line{font-size:11px;line-height:1.38;min-height:20px;padding-right:12px;}\n  #wm94-estate-overlay .we94-gal-chatlog{max-height:46px;margin-bottom:3px;gap:3px;}\n  #wm94-estate-overlay .we94-gal-msg{font-size:10.5px;padding:3.5px 7px;line-height:1.32;}\n  #wm94-estate-overlay .we94-gal-topics{flex-wrap:nowrap;overflow-x:auto;padding-bottom:1px;margin-bottom:3px;gap:4px;scrollbar-width:none;}\n  #wm94-estate-overlay button.we94-gal-topic{flex:none;white-space:nowrap;font-size:9.5px !important;padding:2.5px 7px !important;}\n  #wm94-estate-overlay input.we94-gal-input{font-size:10.5px !important;padding:4px 8px !important;}\n  .we94-gal-input-row .we94-btn.is-sm{min-height:24px;padding:2px 7px;font-size:10px;}\n  .we94-gal-foot{margin-top:4px;padding-top:4px;}\n  .we94-gal-foot .we94-btn.is-sm{min-height:22px;padding:2px 7px;font-size:10px;}\n  .we94-gal-hint{display:none;}\n  .we94-scene-pill-btn{font-size:9.5px;padding:2.5px 7px;}\n  .we94-stage-grid,.we94-req-grid,.we94-guide-steps{grid-template-columns:minmax(0,1fr);}\n  #wm94-estate-overlay .we94-toast{padding:10px 15px 12px;font-size:12.5px;max-width:92vw;}\n  .we94-ap-banner{margin:5px 7px 0;padding:6px 8px;}\n  .we94-ap-banner-tx strong{font-size:11.5px;}\n  .we94-ap-banner-tx span{font-size:10px;}\n}\n@media (prefers-reduced-motion: reduce){\n  .we94-pin-orbit,.we94-pin-orbit::after,.we94-end-orb::before,.we94-roundel-ring,.we94-gal-actor,.we94-mutant-banner{animation:none !important;}\n}\n\n/* ===== 全卡三档动效降级样式（low 省电极速 / mid 默认均衡 / high 华丽全效） ===== */\n#wm94-estate-overlay[data-wm94-fx=\"low\"] .we94-particles,#wm94-estate-overlay[data-wm94-fx=\"mid\"] .we94-particles{display:none!important;}\n#wm94-estate-overlay[data-wm94-fx=\"mid\"],#wm94-estate-overlay[data-wm94-fx=\"low\"]{--paper-tex:none!important;}\n#wm94-estate-overlay[data-wm94-fx=\"mid\"],#wm94-estate-overlay[data-wm94-fx=\"mid\"] *,#wm94-estate-overlay[data-wm94-fx=\"mid\"] *::before,#wm94-estate-overlay[data-wm94-fx=\"mid\"] *::after{\n  -webkit-backdrop-filter:none!important;backdrop-filter:none!important;mix-blend-mode:normal!important;\n}\n#wm94-estate-overlay[data-wm94-fx=\"low\"],#wm94-estate-overlay[data-wm94-fx=\"low\"] *,#wm94-estate-overlay[data-wm94-fx=\"low\"] *::before,#wm94-estate-overlay[data-wm94-fx=\"low\"] *::after{\n  -webkit-backdrop-filter:none!important;backdrop-filter:none!important;mix-blend-mode:normal!important;\n  animation:none!important;transition:none!important;\n}\n#wm94-estate-overlay[data-wm94-fx=\"low\"] *{\n  text-shadow:none!important;\n}\n#wm94-estate-overlay[data-wm94-fx=\"mid\"] .we94-pin-halo{animation:none!important;}\n#wm94-estate-overlay[data-wm94-fx=\"low\"] .we94-card,#wm94-estate-overlay[data-wm94-fx=\"low\"] .we94-hud{box-shadow:none!important;}\n";
  
  /* ===== 全卡统一动效三档控制（low 省电极速 / mid 默认均衡 / high 华丽全效）+ 宿主共享资源池 ===== */
  var WM94_FX_KEY = 'wm94_fx_level_v1';
  var WM94_FX_META = {
    low:  { code: 'low',  short: '低', name: '低 · 省电极速', desc: '关粒子、关毛玻璃与装饰动画，老手机和超长对话最稳最快' },
    mid:  { code: 'mid',  short: '中', name: '中 · 均衡推荐', desc: '默认档：关高耗能粒子与背景常驻动画，保留丝滑弹窗与切页反馈' },
    high: { code: 'high', short: '高', name: '高 · 华丽全效', desc: '开启星尘樱瓣粒子（视口安全封顶）、毛玻璃与完整光影特效' }
  };
  function wm94FxHost() {
    var h = window;
    try {
      for (var i = 0; i < 4; i++) {
        if (h.document && (h.document.getElementById('chat') || h.__WM94_SHARED || h.__wm94Terminal)) break;
        if (!h.parent || h.parent === h) break;
        h = h.parent;
      }
    } catch (e) { h = window; }
    return h;
  }
  function wm94NormFx(v) {
    return (v === 'low' || v === 'mid' || v === 'high') ? v : '';
  }
  function wm94GetFx() {
    try {
      var h = wm94FxHost();
      var hv = wm94NormFx(h && h.__WM94_FX_LEVEL);
      if (hv) return hv;
    } catch (e) {}
    try {
      var sv = wm94NormFx(localStorage.getItem(WM94_FX_KEY));
      if (sv) return sv;
    } catch (e) {}
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'low';
    } catch (e) {}
    try {
      /* 手机端窄屏/触屏默认启「低·省电极速」关毛玻璃与装饰循环动画（玩家仍可在设置页随时切回中/高档） */
      var isMob = (window.innerWidth || 900) <= 640 || (window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches);
      if (isMob) return 'low';
    } catch (e) {}
    return 'mid';
  }
  function wm94BroadcastFx(lvl) {
    var h = wm94FxHost();
    try { h.__WM94_FX_LEVEL = lvl; } catch (e) {}
    try { window.__WM94_FX_LEVEL = lvl; } catch (e) {}
    var fire = function (win) {
      if (!win || !win.dispatchEvent) return;
      try { win.dispatchEvent(new win.CustomEvent('wm94:fx-change', { detail: { level: lvl } })); } catch (e) {}
    };
    fire(window);
    if (h && h !== window) fire(h);
    try {
      var docs = [h && h.document];
      if (h && h.document) {
        var ifs = h.document.querySelectorAll('#chat iframe, iframe');
        for (var i = 0; i < ifs.length; i++) {
          try { if (ifs[i].contentWindow && ifs[i].contentWindow !== window) fire(ifs[i].contentWindow); } catch (e2) {}
        }
      }
    } catch (e) {}
  }
  function wm94SetFx(lvl) {
    var v = wm94NormFx(lvl) || 'mid';
    try { localStorage.setItem(WM94_FX_KEY, v); } catch (e) {}
    wm94BroadcastFx(v);
    return v;
  }
  function wm94CycleFx() {
    var cur = wm94GetFx();
    var nxt = cur === 'mid' ? 'low' : (cur === 'low' ? 'high' : 'mid');
    return wm94SetFx(nxt);
  }
  function wm94FxBtnText(prefix) {
    var m = WM94_FX_META[wm94GetFx()] || WM94_FX_META.mid;
    return (prefix == null ? '✦ 动效:' : prefix) + m.short;
  }
  function wm94BindFx(getRootEl, onChange) {
    var last = '';
    function sync(forced) {
      var lv = wm94NormFx(forced) || wm94GetFx();
      var el = typeof getRootEl === 'function' ? getRootEl() : getRootEl;
      if (el && el.setAttribute) el.setAttribute('data-wm94-fx', lv);
      if (lv !== last) {
        last = lv;
        if (typeof onChange === 'function') { try { onChange(lv); } catch (e) {} }
      }
    }
    sync();
    var onEv = function (ev) { sync(ev && ev.detail && ev.detail.level); };
    var onSt = function (ev) { if (!ev || !ev.key || ev.key === WM94_FX_KEY) sync(); };
    try { window.addEventListener('wm94:fx-change', onEv); } catch (e) {}
    try { window.addEventListener('storage', onSt); } catch (e) {}
    var h = wm94FxHost();
    if (h && h !== window) { try { h.addEventListener('wm94:fx-change', onEv); } catch (e) {} }
    return {
      sync: sync,
      dispose: function () {
        try { window.removeEventListener('wm94:fx-change', onEv); } catch (e) {}
        try { window.removeEventListener('storage', onSt); } catch (e) {}
        if (h && h !== window) { try { h.removeEventListener('wm94:fx-change', onEv); } catch (e) {} }
      }
    };
  }
  function wm94GetShared() {
    var h = wm94FxHost();
    return (h && h.__WM94_SHARED) || window.__WM94_SHARED || {};
  }
  function wm94OnSharedReady(cb) {
    if (typeof cb !== 'function') return;
    var fired = false;
    function tryFire() {
      if (fired) return;
      var sh = wm94GetShared();
      if (sh && sh.ready) {
        fired = true;
        try { cb(sh); } catch (e) {}
      }
    }
    tryFire();
    if (fired) return;
    var h = wm94FxHost();
    var onR = function () { tryFire(); };
    try { window.addEventListener('wm94:shared-ready', onR); } catch (e) {}
    if (h && h !== window) { try { h.addEventListener('wm94:shared-ready', onR); } catch (e) {} }
    setTimeout(tryFire, 180);
    setTimeout(tryFire, 850);
  }

  function getAlchIcons() {
    var sh = wm94GetShared();
    return (sh && sh.alchIcons) || {};
  }
  function getAudioBus() {
    try { return HOST.__WM94_AUDIO || window.__WM94_AUDIO || null; } catch (e) { return null; }
  }
  function playEstateSfx(k) {
    try { var a = getAudioBus(); if (a && typeof a.playSfx === 'function') a.playSfx(k); } catch (e) {}
  }
  function syncEstateBgm(tod) {
    try {
      var a = getAudioBus();
      if (!a || !UI.open) return;
      a.playBgm(tod === '星夜' ? 'estate_night' : 'estate_day');
    } catch (e) {}
  }
  function mkGalCorner(pos) {
    var s = PD.createElementNS(SVG_NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'we94-gal-filigree ' + pos);
    s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '1.3');
    s.setAttribute('aria-hidden', 'true');
    ['M2 16V4a2 2 0 0 1 2-2h12', 'M6 12V6h6', 'M10 2l2 2-2 2'].forEach(function (d) {
      var p = PD.createElementNS(SVG_NS, 'path'); p.setAttribute('d', d); s.appendChild(p);
    });
    return s;
  }

  var ENG = (function () {
    var module = { exports: {} };
    var exports = module.exports;
/* ============================================================================
 * 《全民魔女1994》空岛庭院 v3 · 纯原生双端共享内核 (Node.js 单测 & 浏览器 100% 同源)
 * 升级要点：阶位 AP 成长(3→4→5→6+)、时间流转×工期×AP督工强关联、显性空岛升阶仪式、
 *           4步新手开荒引导、LLM多轮谈心与全局动态导演、4骨干一键邀入主线正文
 * ============================================================================ */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.WM94_ESTATE_ENGINE = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  function clamp(n, lo, hi) {
    var v = Math.round(Number(n) || 0);
    return Math.max(lo, Math.min(hi, v));
  }

  function isPrime(n) {
    if (n < 2) return false;
    for (var i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function seededRand(seed) {
    var s = (seed >>> 0) || 19940720;
    return function () {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function findById(list, id) {
    if (!Array.isArray(list)) return null;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function ensureEconomy(sd) {
    if (!sd || typeof sd !== 'object') return null;
    if (!sd.经济与资产 || typeof sd.经济与资产 !== 'object') sd.经济与资产 = {};
    var eco = sd.经济与资产;
    if (typeof eco.现金_元 !== 'number') eco.现金_元 = 2500;
    if (typeof eco.负债_元 !== 'number') eco.负债_元 = 0;
    if (!eco.经营与工坊 || typeof eco.经营与工坊 !== 'object') {
      eco.经营与工坊 = { 已解锁配方: [], 据点列表: {}, 待领经营收益: { 累计天数: 0, 待领现金_元: 0, 待领素材: {} } };
    }
    return eco;
  }

  function pickCandidates(DATA, seed, count) {
    var rnd = seededRand(seed);
    var pool = (DATA.edicts || []).map(function (e) { return e.id; });
    var out = [];
    while (pool.length && out.length < (count || 3)) {
      var idx = Math.floor(rnd() * pool.length);
      out.push(pool.splice(idx, 1)[0]);
    }
    return out;
  }

  function getStageObj(DATA, stageNum) {
    return (DATA.stages || []).filter(function (s) { return s.stage === stageNum; })[0] || (DATA.stages || [])[0] || { stage: 1, baseAp: 3, name: 'I 阶 · 南城浮空小工坊' };
  }

  function calcMaxAp(y, DATA, slot) {
    var stg = getStageObj(DATA, (y && y.阶段) || 1);
    var base = Number(stg.baseAp) || (2 + Math.min(4, Math.max(1, (y && y.阶段) || 1)));
    /* 建筑实力反哺 AP：拥有 3 处及以上满级 Lv.5 场地额外 +1 AP */
    var maxLvCnt = 0;
    Object.keys((y && y.场地) || {}).forEach(function (k) {
      var p = y.场地[k];
      if (p && p.unlocked && (p.lv || 0) >= 5) maxLvCnt += 1;
    });
    if (maxLvCnt >= 3) base += 1;
    if (hasSpec(y, 'cat_wonder', 'world_tree')) base += 1;
    var ed = getActiveEdict(y, DATA);
    if (slot === '晴昼' && ed && ed.fx && ed.fx.extraApDay) base += ed.fx.extraApDay;
    return Math.min(8, base);
  }

  function ensureYardState(sd, DATA) {
    var eco = ensureEconomy(sd);
    var ops = eco.经营与工坊;
    if (!ops.空岛庭院 || typeof ops.空岛庭院 !== 'object') {
      var legacyCount = Object.keys(ops.据点列表 || {}).length;
      var initPlots = {};
      var initDeeds = {};
      (DATA.plots || []).forEach(function (pl) {
        var open = !!pl.unlockedByDefault || (legacyCount >= 2 && pl.id === 'kitchen_spa');
        initPlots[pl.id] = { unlocked: open, lv: open ? 1 : 0, spec: '' };
        if (!open && pl.deedParts > 0) {
          initDeeds[pl.id] = { paidParts: 0, totalParts: pl.deedParts };
        }
      });
      var initStaff = {};
      (DATA.staff || []).forEach(function (st) {
        initStaff[st.id] = { lv: 1, bond: 1, xp: 0, talkedToday: false, mood: 'neutral', talkTurnsLeft: 0, chatLog: [] };
      });
      var initBag = {
        mint_dew: 5,
        frost_petal: 4,
        moon_grass: 3,
        spirit_fish: 3,
        chili_powder: 3,
        ice_crystal: 2
      };
      var rawMat = (sd.物品与材料 && sd.物品与材料.魔药与素材) || {};
      (DATA.ingredients || []).forEach(function (ing) {
        if ((Number(rawMat[ing.name]) || 0) > 0) {
          initBag[ing.id] = (initBag[ing.id] || 0) + Math.min(3, Math.round(Number(rawMat[ing.name])));
        }
      });
      ops.空岛庭院 = {
        版本: 3,
        阶段: 1,
        星级: 1,
        天: 1,
        时段: '晴昼',
        行动力: 3,
        悠闲模式: false,
        同步主线时间: false,
        llm导演: true,
        引导已收起: false,
        引导奖励已领: false,
        魔压: 15,
        治安整洁: 74,
        探索度: legacyCount * 5,
        累计营收: 0,
        周期营收: 0,
        分期地契: initDeeds,
        场地: initPlots,
        在建工程: {},
        骨干: initStaff,
        仆从编队: { eastern_tech: legacyCount > 0 ? 1 : 0, weaver_crew: 0, abyss_imp: 0, catlamp_pet: 0, spartan_unit: 0 },
        庭院仓库: initBag,
        今日货架: [],
        已解锁图鉴: [],
        本周政令: '',
        候选政令: pickCandidates(DATA, 199401, 3),
        核心律令: [],
        历史政令: [],
        待处理事件: null,
        最近账单: null,
        最近AI评语: '',
        矿洞状态: null,
        已同步纪要天: 0,
        日志: ['✦ 欢迎来到 1994 南城空岛庭院！跟着顶部开荒指引先选本周风向政令，再体验炼金、扩建与骨干谈心吧！']
      };
    } else {
      var y = ops.空岛庭院;
      var oldVer = Number(y.版本) || 1;
      if (!y.场地) y.场地 = {};
      if (!y.分期地契) y.分期地契 = {};
      if (!y.在建工程 || typeof y.在建工程 !== 'object') y.在建工程 = {};
      if (!y.骨干) y.骨干 = {};
      if (!y.仆从编队) y.仆从编队 = {};
      if (!y.庭院仓库) y.庭院仓库 = {};
      if (!Array.isArray(y.今日货架)) y.今日货架 = [];
      if (!Array.isArray(y.已解锁图鉴)) y.已解锁图鉴 = [];
      if (!Array.isArray(y.核心律令)) y.核心律令 = [];
      if (!Array.isArray(y.历史政令)) y.历史政令 = [];
      if (!Array.isArray(y.候选政令)) y.候选政令 = [];
      if (!Array.isArray(y.日志)) y.日志 = [];
      if (typeof y.同步主线时间 !== 'boolean') y.同步主线时间 = false;
      if (typeof y.llm导演 !== 'boolean') y.llm导演 = true;
      if (typeof y.引导已收起 !== 'boolean') y.引导已收起 = false;
      if (typeof y.引导奖励已领 !== 'boolean') y.引导奖励已领 = false;
      if (typeof y.最近AI评语 !== 'string') y.最近AI评语 = '';
      (DATA.plots || []).forEach(function (pl) {
        if (!y.场地[pl.id]) y.场地[pl.id] = { unlocked: !!pl.unlockedByDefault, lv: pl.unlockedByDefault ? 1 : 0, spec: '' };
        if (!y.场地[pl.id].unlocked && !y.分期地契[pl.id] && pl.deedParts > 0) {
          y.分期地契[pl.id] = { paidParts: 0, totalParts: pl.deedParts };
        }
      });
      (DATA.staff || []).forEach(function (st) {
        if (!y.骨干[st.id]) y.骨干[st.id] = { lv: 1, bond: 1, xp: 0, talkedToday: false, mood: 'neutral', talkTurnsLeft: 0, chatLog: [] };
        if (!Array.isArray(y.骨干[st.id].chatLog)) y.骨干[st.id].chatLog = [];
        if (!y.骨干[st.id].mood) y.骨干[st.id].mood = 'neutral';
        if (typeof y.骨干[st.id].talkTurnsLeft !== 'number') y.骨干[st.id].talkTurnsLeft = 0;
      });
      (DATA.servants || []).forEach(function (sv) {
        if (typeof y.仆从编队[sv.id] !== 'number') y.仆从编队[sv.id] = 0;
      });
      /* v1→v3 温和迁移：如果原本满格 2 AP，自动顺升到新版基础 AP */
      if (oldVer < 3) {
        var newMax = calcMaxAp(y, DATA, y.时段);
        if ((y.行动力 || 0) >= 2 && y.行动力 < newMax) y.行动力 = newMax;
        y.版本 = 3;
      }
    }
    return ops.空岛庭院;
  }

  function pushLog(y, msg) {
    if (!Array.isArray(y.日志)) y.日志 = [];
    y.日志.unshift('第' + y.天 + '日·' + y.时段 + '｜' + msg);
    if (y.日志.length > 40) y.日志.length = 40;
  }

  function getActiveEdict(y, DATA) {
    return y && y.本周政令 ? findById(DATA.edicts, y.本周政令) : null;
  }

  function hasWonder(y, id) {
    return !!(y && Array.isArray(y.核心律令) && y.核心律令.indexOf(id) !== -1);
  }

  function hasSpec(y, plotId, specId) {
    return !!(y && y.场地 && y.场地[plotId] && y.场地[plotId].unlocked && y.场地[plotId].spec === specId);
  }

  function staffBond(y, staffId) {
    return (y && y.骨干 && y.骨干[staffId] && Number(y.骨干[staffId].bond)) || 1;
  }

  function calcBuildScore(y) {
    var total = 0;
    Object.keys((y && y.场地) || {}).forEach(function (k) {
      var p = y.场地[k];
      if (p && p.unlocked) total += (Number(p.lv) || 0) + (p.spec ? 1 : 0);
    });
    if (staffBond(y, 'silv') >= 9) total += 4;
    return total;
  }

  function getPressureBand(pressure) {
    var p = clamp(pressure, 0, 100);
    if (p <= 30) return { id: 'calm', label: '清正安稳', color: '#2E967E', revMult: 1.0, rareBonus: 0, auditRisk: 0, desc: '治安满分、零突击查税，稳健经营。' };
    if (p <= 70) return { id: 'gold', label: '黄金暴利区', color: '#C88E2E', revMult: 1.32, rareBonus: 0.25, auditRisk: 0.14, desc: '营收 +32%、稀有掉落提升，偶有隐秘圈层大单与轻度抽检。' };
    return { id: 'red', label: '高压红线', color: '#C84266', revMult: 1.48, rareBonus: 0.40, auditRisk: 0.45, desc: '暴利 +48%，但每晚高概率触发蓝衣警署查税或暗网夜袭！' };
  }

  function getMarketRates(DATA, day) {
    var rnd = seededRand((day || 1) * 7919 + 1994);
    var rates = {};
    (DATA.dishes || []).forEach(function (d) {
      rates[d.id] = Math.round((0.85 + rnd() * 0.55) * 100) / 100;
    });
    return rates;
  }

  function getBuildCostDiscount(y, DATA) {
    var disc = 0;
    if (staffBond(y, 'silv') >= 3) disc += 0.10;
    if (hasSpec(y, 'servant_camp', 'eastern_guild')) disc += 0.18;
    var ed = getActiveEdict(y, DATA);
    if (ed && ed.fx && ed.fx.buildDisc) disc += ed.fx.buildDisc;
    return Math.min(0.45, disc);
  }

  function getUpgradePrice(y, DATA, plotId) {
    var cfg = findById(DATA.plots, plotId);
    var st = y.场地 && y.场地[plotId];
    if (!cfg || !st || !st.unlocked || st.lv >= cfg.maxLv) return 0;
    var raw = cfg.upgradeCosts[st.lv] || 2000;
    return Math.max(100, Math.round(raw * (1 - getBuildCostDiscount(y, DATA))));
  }

  function getUpgradeWorkUnits(DATA, plotId, curLv) {
    var cfg = findById(DATA.plots, plotId);
    if (!cfg) return 1;
    if (Array.isArray(cfg.workUnits) && cfg.workUnits[curLv]) return cfg.workUnits[curLv];
    return curLv >= 3 ? 3 : (curLv >= 2 ? 2 : 1);
  }

  function getDeedPartPrice(y, DATA, plotId) {
    var cfg = findById(DATA.plots, plotId);
    if (!cfg || !cfg.deedParts) return 0;
    var disc = getBuildCostDiscount(y, DATA) + (staffBond(y, 'silv') >= 7 ? 0.12 : 0);
    return Math.max(200, Math.round((cfg.deedTotal / cfg.deedParts) * (1 - Math.min(0.50, disc))));
  }

  /* ===== 0. 显性空岛升阶进度 & 4步开荒引导追踪 ===== */
  function getStageProgress(y, DATA) {
    var curStage = y.阶段 || 1;
    var curStageObj = getStageObj(DATA, curStage);
    var nextStageObj = (DATA.stages || []).filter(function (s) { return s.stage === curStage + 1; })[0] || null;
    var bScore = calcBuildScore(y);
    if (!nextStageObj) {
      return {
        curStage: curStage,
        curStageObj: curStageObj,
        nextStageObj: null,
        target: null,
        canUpgrade: false,
        metrics: null,
        buildScore: bScore,
        unlockPlots: [],
        unlockMines: []
      };
    }
    var reqStar = nextStageObj.reqStar || (curStage === 1 ? 3 : (curStage === 2 ? 5 : 8));
    var target = (DATA.starTargets || []).filter(function (t) { return t.star === reqStar; })[0] || null;
    var metrics = target ? {
      rev: { cur: y.累计营收 || 0, req: target.rev, ok: (y.累计营收 || 0) >= target.rev },
      build: { cur: bScore, req: target.build, ok: bScore >= target.build },
      order: { cur: y.治安整洁 || 0, req: target.order, ok: (y.治安整洁 || 0) >= target.order },
      explore: { cur: y.探索度 || 0, req: target.explore, ok: (y.探索度 || 0) >= target.explore }
    } : null;
    var canUpgrade = !!(metrics && metrics.rev.ok && metrics.build.ok && metrics.order.ok && metrics.explore.ok);
    var unlockPlots = (DATA.plots || []).filter(function (p) { return p.unlockStage === nextStageObj.stage; });
    var unlockMines = (DATA.mineFloors || []).filter(function (m) { return m.reqStage === nextStageObj.stage; });
    return {
      curStage: curStage,
      curStageObj: curStageObj,
      nextStageObj: nextStageObj,
      target: target,
      canUpgrade: canUpgrade,
      metrics: metrics,
      buildScore: bScore,
      unlockPlots: unlockPlots,
      unlockMines: unlockMines
    };
  }

  function upgradeEstateStage(sd, DATA) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    var info = getStageProgress(y, DATA);
    if (!info.nextStageObj || !info.target) return { ok: false, msg: '空岛已达到最高 IV 阶传奇盛景！' };
    if (!info.canUpgrade) return { ok: false, msg: '尚有升阶指标未达标，请点击空岛升阶路线图查看进度' };
    var fromStage = y.阶段;
    var toStage = info.nextStageObj.stage;
    y.阶段 = toStage;
    y.星级 = Math.max(y.星级 || 1, info.target.star);
    var reward = info.target.rewardCash || 0;
    eco.现金_元 += reward;
    var newMaxAp = calcMaxAp(y, DATA, y.时段);
    y.行动力 = newMaxAp;
    /* 若已有足够星级且未解锁对应奇观律令，顺便融合成 1 条永久律令 */
    var availW = (DATA.wonderLaws || []).filter(function (w) { return y.核心律令.indexOf(w.id) === -1; });
    var newWonder = availW.length ? availW[0] : null;
    if (newWonder) y.核心律令.push(newWonder.id);
    pushLog(y, '🏝 举行空岛升阶仪式！晋升【' + info.nextStageObj.name + '】，AP 上限升至 ' + newMaxAp + ' 并回满，领奖 +' + reward + ' 元！');
    return {
      ok: true,
      fromStage: fromStage,
      toStage: toStage,
      stageObj: info.nextStageObj,
      starTitle: info.target.title,
      rewardCash: reward,
      newMaxAp: newMaxAp,
      newWonder: newWonder,
      unlockPlots: info.unlockPlots,
      unlockMines: info.unlockMines
    };
  }

  function getGuideState(y, DATA) {
    var talkedOrBuilt = calcBuildScore(y) > 3 || Object.keys(y.在建工程 || {}).length > 0;
    Object.keys(y.骨干 || {}).forEach(function (k) {
      var s = y.骨干[k];
      if (s && ((s.xp || 0) > 0 || (s.bond || 1) > 1 || (Array.isArray(s.chatLog) && s.chatLog.length > 0))) talkedOrBuilt = true;
    });
    var steps = [
      { id: 'edict', title: '选定本周风向政令', done: !!y.本周政令, hint: '决定本周客流、收益或基建折扣', action: 'edict' },
      { id: 'craft', title: '体验炼金或烹饪上架', done: (y.已解锁图鉴 && y.已解锁图鉴.length > 0) || (y.今日货架 && y.今日货架.length > 0), hint: '投 2～3 份素材看质数结晶异变弹窗', action: 'alchemy' },
      { id: 'grow',  title: '扩建场地或与骨干谈心', done: talkedOrBuilt, hint: '进入场地升级，或在舞台找丝缕/赤璃/糯绒/凛锋深聊', action: 'plots' },
      { id: 'cycle', title: '推进时段并打烊结算', done: (y.天 || 1) > 1 || y.时段 === '星夜', hint: '切星夜推进工期、打烊结账积累升阶进度', action: 'advance' }
    ];
    var doneCount = steps.filter(function (s) { return s.done; }).length;
    return {
      steps: steps,
      doneCount: doneCount,
      total: steps.length,
      allDone: doneCount === steps.length,
      rewardClaimed: !!y.引导奖励已领,
      collapsed: !!y.引导已收起
    };
  }

  function claimGuideReward(sd, DATA) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    var g = getGuideState(y, DATA);
    if (!g.allDone) return { ok: false, msg: '完成全部 4 项开荒步骤即可领取丝缕的开荒贺礼' };
    if (y.引导奖励已领) return { ok: false, msg: '已领取过开荒贺礼' };
    y.引导奖励已领 = true;
    y.引导已收起 = true;
    eco.现金_元 += 1200;
    y.庭院仓库.moon_grass = (y.庭院仓库.moon_grass || 0) + 2;
    y.庭院仓库.lizard_gem = (y.庭院仓库.lizard_gem || 0) + 1;
    y.探索度 = (y.探索度 || 0) + 6;
    pushLog(y, '🎁 领取丝缕的开荒贺礼：现金 +1,200 元、月见草×2、火蜥蜴结晶×1、探索度 +6！');
    return { ok: true, cash: 1200, items: ['月见草×2', '火蜥蜴结晶×1'], explore: 6 };
  }

  /* ===== 1. 政令、模式、主线同步开关与应急贷 ===== */
  function pickEdict(sd, DATA, edictId) {
    var y = ensureYardState(sd, DATA);
    var ed = findById(DATA.edicts, edictId);
    if (!ed) return { ok: false, msg: '未找到该政令' };
    if (y.候选政令.length && y.候选政令.indexOf(edictId) === -1) return { ok: false, msg: '不在本周候选政令中' };
    y.本周政令 = ed.id;
    y.候选政令 = [];
    if (y.历史政令.indexOf(ed.id) === -1) y.历史政令.push(ed.id);
    if (y.时段 === '晴昼' && ed.fx && ed.fx.extraApDay) {
      y.行动力 = Math.min(8, (y.行动力 || 0) + ed.fx.extraApDay);
    }
    pushLog(y, '📜 本周生效风向政令：【' + ed.name + '】' + ed.desc);
    return { ok: true, msg: '已颁布「' + ed.name + '」', edict: ed };
  }

  function toggleCasualMode(sd, DATA) {
    var y = ensureYardState(sd, DATA);
    y.悠闲模式 = !y.悠闲模式;
    pushLog(y, y.悠闲模式 ? '☕ 已切换为【无压力悠闲经营】，4 周考核只奖不罚！' : '✦ 已切换为【标准协会评级考核】模式。');
    return { ok: true, casual: y.悠闲模式 };
  }

  function toggleSyncMainTime(sd, DATA) {
    var y = ensureYardState(sd, DATA);
    y.同步主线时间 = !y.同步主线时间;
    pushLog(y, y.同步主线时间 ? '🕒 已开启【与主线日期/时段同步】：空岛昼夜流转将同步推进世界环境。' : '🕒 已切换为【空岛独立时间流转】：仅在点击「写入正文」时汇总上报。');
    return { ok: true, sync: y.同步主线时间 };
  }

  function toggleLlmDirector(sd, DATA) {
    var y = ensureYardState(sd, DATA);
    y.llm导演 = !y.llm导演;
    return { ok: true, enabled: y.llm导演 };
  }

  function takeEmergencyLoan(sd, DATA, amount) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    var amt = Math.max(1000, Math.min(50000, Math.round(Number(amount) || 5000)));
    eco.现金_元 += amt;
    eco.负债_元 += Math.round(amt * 1.08);
    pushLog(y, '🏦 向南城魔女银行申办经营周转贷 +' + amt + ' 元（含 8% 利息计入总负债）。');
    return { ok: true, msg: '周转贷已到账 +' + amt + ' 元' };
  }

  function repayLoan(sd, DATA, amount) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    if (eco.负债_元 <= 0) return { ok: false, msg: '当前无任何待还负债' };
    var pay = Math.min(eco.现金_元, eco.负债_元, Math.round(Number(amount) || eco.负债_元));
    if (pay <= 0) return { ok: false, msg: '当前现金不足还款' };
    eco.现金_元 -= pay;
    eco.负债_元 -= pay;
    pushLog(y, '💳 提前偿还经营贷款 ' + pay + ' 元，剩余负债 ' + eco.负债_元 + ' 元。');
    return { ok: true, msg: '已还款 ' + pay + ' 元' };
  }

  /* ===== 2. 场地地契分期、时间×AP强绑定扩建与 3 级专精 ===== */
  function payDeedPart(sd, DATA, plotId) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    var cfg = findById(DATA.plots, plotId);
    var st = y.场地[plotId];
    if (!cfg || !st) return { ok: false, msg: '场地不存在' };
    if (st.unlocked) return { ok: false, msg: '该地块已归属本领地' };
    if (y.阶段 < cfg.unlockStage) return { ok: false, msg: '需先晋升至第 ' + cfg.unlockStage + ' 阶段空岛解锁购买资格' };
    var price = getDeedPartPrice(y, DATA, plotId);
    if (eco.现金_元 < price) return { ok: false, msg: '现金不足（本期地契需 ' + price + ' 元，可先打烊营收或申办周转贷）' };
    eco.现金_元 -= price;
    var deed = y.分期地契[plotId] || { paidParts: 0, totalParts: cfg.deedParts || 1 };
    deed.paidParts += 1;
    y.分期地契[plotId] = deed;
    var dispName = (cfg.stageNames && cfg.stageNames[y.阶段 - 1]) || cfg.name;
    if (deed.paidParts >= deed.totalParts) {
      st.unlocked = true;
      st.lv = 1;
      delete y.分期地契[plotId];
      pushLog(y, '🏝 赎清全额地契！新地块【' + dispName + '】云开雾散、正式落成！');
      return { ok: true, unlocked: true, plotId: plotId, plotName: dispName, price: price, paidParts: deed.paidParts, totalParts: deed.totalParts, msg: '已赎清地契，解锁【' + dispName + '】！' };
    }
    pushLog(y, '📜 支付【' + dispName + '】分期地契 -' + price + ' 元（进度 ' + deed.paidParts + '/' + deed.totalParts + '）。');
    return { ok: true, unlocked: false, plotId: plotId, plotName: dispName, price: price, paidParts: deed.paidParts, totalParts: deed.totalParts, msg: '地契进度 ' + deed.paidParts + '/' + deed.totalParts };
  }

  function finishPlotBuild(y, DATA, plotId) {
    var cfg = findById(DATA.plots, plotId);
    var st = y.场地 && y.场地[plotId];
    var job = y.在建工程 && y.在建工程[plotId];
    if (!cfg || !st || !job) return null;
    var oldLv = st.lv || 1;
    var oldMaxAp = calcMaxAp(y, DATA, y.时段);
    st.lv = Math.min(cfg.maxLv || 5, job.targetLv || (oldLv + 1));
    delete y.在建工程[plotId];
    var newMaxAp = calcMaxAp(y, DATA, y.时段);
    if (newMaxAp > oldMaxAp) y.行动力 = Math.min(newMaxAp, (y.行动力 || 0) + (newMaxAp - oldMaxAp));
    var dispName = (cfg.stageNames && cfg.stageNames[y.阶段 - 1]) || cfg.name;
    pushLog(y, '✨ 【' + dispName + '】竣工落成！升至 Lv.' + st.lv + (newMaxAp > oldMaxAp ? ('（全岛 AP 上限 +1！）') : '！'));
    return {
      plotId: plotId,
      plotName: dispName,
      oldLv: oldLv,
      newLv: st.lv,
      needSpec: st.lv === 3 && !st.spec,
      apBonus: Math.max(0, newMaxAp - oldMaxAp),
      newMaxAp: newMaxAp
    };
  }

  function startPlotUpgrade(sd, DATA, plotId, rushWithAp) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    var cfg = findById(DATA.plots, plotId);
    var st = y.场地[plotId];
    if (!cfg || !st || !st.unlocked) return { ok: false, msg: '请先解锁该地块' };
    if (st.lv >= cfg.maxLv) return { ok: false, msg: '该场地已达满级 Lv.' + cfg.maxLv };
    if (y.在建工程[plotId]) return { ok: false, msg: '该场地已在施工中，可直接亲自督工加速或随昼夜推进自动竣工' };
    var useAp = rushWithAp !== false;
    if (useAp && (y.行动力 || 0) < 1) return { ok: false, msg: '本时段行动力不足（可改用「排班随时间施工 (0 AP)」或切星夜回满 AP）' };
    var price = getUpgradePrice(y, DATA, plotId);
    if (eco.现金_元 < price) return { ok: false, msg: '现金不足（需 ' + price + ' 元）' };
    eco.现金_元 -= price;
    var totalWork = getUpgradeWorkUnits(DATA, plotId, st.lv);
    var dispName = (cfg.stageNames && cfg.stageNames[y.阶段 - 1]) || cfg.name;
    y.在建工程[plotId] = {
      plotId: plotId,
      name: dispName,
      targetLv: st.lv + 1,
      progress: 0,
      totalWork: totalWork,
      cost: price
    };
    if (useAp) {
      y.行动力 -= 1;
      y.在建工程[plotId].progress += 2;
    }
    if (y.在建工程[plotId].progress >= totalWork) {
      var done = finishPlotBuild(y, DATA, plotId);
      return {
        ok: true,
        completed: true,
        lv: done.newLv,
        oldLv: done.oldLv,
        plotId: plotId,
        plotName: done.plotName,
        price: price,
        needSpec: done.needSpec,
        apBonus: done.apBonus,
        msg: done.plotName + ' 已竣工升至 Lv.' + done.newLv + '！'
      };
    }
    var job = y.在建工程[plotId];
    pushLog(y, '🏗 立项扩建【' + dispName + '】→ Lv.' + job.targetLv + '（-' + price + '元' + (useAp ? ' · 亲自督工进度 ' : ' · 随昼夜施工进度 ') + job.progress + '/' + job.totalWork + '）。');
    return {
      ok: true,
      completed: false,
      inProgress: true,
      plotId: plotId,
      plotName: dispName,
      price: price,
      progress: job.progress,
      totalWork: job.totalWork,
      targetLv: job.targetLv,
      msg: dispName + ' 已开工（进度 ' + job.progress + '/' + job.totalWork + '，切星夜/打烊或督工可推进）'
    };
  }

  /* 兼容旧接口签名：默认亲自督工(-1AP) */
  function upgradePlot(sd, DATA, plotId, rushWithAp) {
    return startPlotUpgrade(sd, DATA, plotId, rushWithAp !== false);
  }

  function superviseBuild(sd, DATA, plotId) {
    var y = ensureYardState(sd, DATA);
    var job = y.在建工程 && y.在建工程[plotId];
    if (!job) return { ok: false, msg: '该场地当前没有在建工程' };
    if ((y.行动力 || 0) < 1) return { ok: false, msg: '本时段行动力不足（需要 1 AP）' };
    y.行动力 -= 1;
    job.progress += 2;
    if (job.progress >= job.totalWork) {
      var done = finishPlotBuild(y, DATA, plotId);
      return {
        ok: true,
        completed: true,
        lv: done.newLv,
        oldLv: done.oldLv,
        plotId: plotId,
        plotName: done.plotName,
        needSpec: done.needSpec,
        apBonus: done.apBonus,
        msg: '亲自督工提速！【' + done.plotName + '】提前竣工升至 Lv.' + done.newLv + '！'
      };
    }
    pushLog(y, '🔨 亲自督工【' + job.name + '】扩建工程（-1 AP · 进度 ' + job.progress + '/' + job.totalWork + '）。');
    return { ok: true, completed: false, plotId: plotId, plotName: job.name, progress: job.progress, totalWork: job.totalWork, msg: job.name + ' 进度推进至 ' + job.progress + '/' + job.totalWork };
  }

  function advanceBuildsOnTimePass(y, DATA) {
    var completed = [];
    var step = 1 + ((y.仆从编队 && (y.仆从编队.weaver_crew || 0) >= 2) ? 1 : 0) + (hasSpec(y, 'sky_port', 'express_fleet') ? 1 : 0);
    Object.keys(y.在建工程 || {}).forEach(function (pid) {
      var job = y.在建工程[pid];
      if (!job) return;
      job.progress += step;
      if (job.progress >= job.totalWork) {
        var fin = finishPlotBuild(y, DATA, pid);
        if (fin) completed.push(fin);
      }
    });
    return completed;
  }

  function choosePlotSpec(sd, DATA, plotId, branchKey) {
    var y = ensureYardState(sd, DATA);
    var cfg = findById(DATA.plots, plotId);
    var st = y.场地[plotId];
    if (!cfg || !st || !st.unlocked || st.lv < 3) return { ok: false, msg: '需场地升至 Lv.3 才可选择专精路线' };
    var sp = cfg.specs && cfg.specs[branchKey];
    if (!sp) return { ok: false, msg: '无效专精分支' };
    var oldMaxAp = calcMaxAp(y, DATA, y.时段);
    st.spec = sp.id;
    var newMaxAp = calcMaxAp(y, DATA, y.时段);
    if (newMaxAp > oldMaxAp) y.行动力 = Math.min(newMaxAp, (y.行动力 || 0) + (newMaxAp - oldMaxAp));
    var dispName = (cfg.stageNames && cfg.stageNames[y.阶段 - 1]) || cfg.name;
    pushLog(y, '✦ 【' + dispName + '】定型专精路线：【' + sp.name + '】' + sp.desc);
    return { ok: true, spec: sp, plotName: dispName, msg: '已选择专精「' + sp.name + '」' };
  }

  /* ===== 3. 采购原料、自由数值炼金坩埚 & 温泉药膳厨房 ===== */
  function buyIngredient(sd, DATA, ingId, qty) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    var ing = findById(DATA.ingredients, ingId);
    var n = Math.max(1, Math.min(20, Math.round(Number(qty) || 1)));
    if (!ing) return { ok: false, msg: '未知原料' };
    var cost = ing.buy * n;
    if (eco.现金_元 < cost) return { ok: false, msg: '现金不足（需 ' + cost + ' 元）' };
    eco.现金_元 -= cost;
    y.庭院仓库[ing.id] = (y.庭院仓库[ing.id] || 0) + n;
    pushLog(y, '🛒 补货采购【' + ing.name + '】×' + n + '（-' + cost + '元）。');
    return { ok: true, msg: '已购入 ' + ing.name + ' ×' + n };
  }

  function previewAlchemy(DATA, ingIds) {
    var list = (Array.isArray(ingIds) ? ingIds : []).map(function (id) { return findById(DATA.ingredients, id); }).filter(Boolean);
    if (list.length < 2 || list.length > 3) return null;
    var sumVal = 0;
    var elemCount = {};
    list.forEach(function (it) {
      sumVal += it.val;
      elemCount[it.elem] = (elemCount[it.elem] || 0) + 1;
    });
    var topElem = '';
    var topCnt = 0;
    Object.keys(elemCount).forEach(function (e) {
      if (elemCount[e] > topCnt) { topCnt = elemCount[e]; topElem = e; }
    });
    var candidates = (DATA.alchemyRecipes || []).filter(function (r) { return sumVal >= r.minV && sumVal <= r.maxV; });
    var picked = null;
    if (candidates.length) {
      picked = candidates.filter(function (r) { return r.elemPref === topElem; })[0] || candidates[0];
    } else {
      var bestDiff = 9999;
      (DATA.alchemyRecipes || []).forEach(function (r) {
        var mid = (r.minV + r.maxV) / 2;
        var df = Math.abs(mid - sumVal);
        if (df < bestDiff) { bestDiff = df; picked = r; }
      });
    }
    var primeHit = isPrime(sumVal);
    var elemSync = topCnt >= 2;
    return {
      sumVal: sumVal,
      topElem: topElem,
      primeHit: primeHit,
      elemSync: elemSync,
      isMutant: primeHit || elemSync,
      mutantReason: primeHit ? ('质数共鸣(' + sumVal + ')') : (elemSync ? ('同系元素共鸣·' + topElem) : ''),
      recipe: picked
    };
  }

  function brewAlchemy(sd, DATA, ingIds, autoShelf) {
    var y = ensureYardState(sd, DATA);
    if (!y.场地.alchemy_room || !y.场地.alchemy_room.unlocked) return { ok: false, msg: '炼金间未解锁' };
    if ((y.行动力 || 0) < 1) return { ok: false, msg: '本时段行动力不足（需要 1 AP）' };
    var ids = Array.isArray(ingIds) ? ingIds.slice(0, 3) : [];
    if (ids.length < 2) return { ok: false, msg: '自由炼金需至少投入 2 种素材（最多 3 种）' };
    var needMap = {};
    ids.forEach(function (id) { needMap[id] = (needMap[id] || 0) + 1; });
    var missing = Object.keys(needMap).filter(function (id) { return (y.庭院仓库[id] || 0) < needMap[id]; });
    if (missing.length) return { ok: false, msg: '仓库对应素材库存不足' };

    var prev = previewAlchemy(DATA, ids);
    if (!prev || !prev.recipe) return { ok: false, msg: '无法推导配方' };

    var usedMats = [];
    var savedThird = false;
    ids.forEach(function (id, idx) {
      var ig = findById(DATA.ingredients, id);
      if (ig) usedMats.push(ig.name);
      if (idx === 2 && staffBond(y, 'chili') >= 7 && Math.random() < 0.35) {
        savedThird = true;
        return;
      }
      y.庭院仓库[id] = Math.max(0, (y.庭院仓库[id] || 0) - 1);
    });
    y.行动力 -= 1;

    var alcLv = y.场地.alchemy_room.lv || 1;
    var ed = getActiveEdict(y, DATA);
    var priceMult = 1 + (alcLv - 1) * 0.08;
    if (staffBond(y, 'chili') >= 3) priceMult += 0.12;
    if (hasSpec(y, 'alchemy_room', 'master_crucible')) priceMult += 0.28;
    if (hasWonder(y, 'w_eternal_kiln')) priceMult += 0.20;
    if (ed && ed.fx && ed.fx.alcPriceMult) priceMult *= ed.fx.alcPriceMult;

    var isMutant = prev.isMutant || (hasSpec(y, 'alchemy_room', 'master_crucible') && Math.random() < 0.30) || (hasWonder(y, 'w_eternal_kiln') && Math.random() < 0.35);
    var mutMult = isMutant ? (staffBond(y, 'chili') >= 5 ? 1.80 : 1.65) : 1.0;
    var finalPrice = Math.round(prev.recipe.price * priceMult * mutMult);
    var qty = 1;
    if (hasSpec(y, 'alchemy_room', 'fast_line') && Math.random() < 0.50) qty = 2;

    var finalName = prev.recipe.name + (isMutant ? '·结晶奇珍' : '');
    var isFirstUnlock = y.已解锁图鉴.indexOf(prev.recipe.id) === -1;
    if (isFirstUnlock) y.已解锁图鉴.push(prev.recipe.id);

    var bonusMatName = '';
    if (staffBond(y, 'chili') >= 9 && DATA.ingredients.length) {
      var randIng = DATA.ingredients[Math.floor(Math.random() * Math.min(6, DATA.ingredients.length))];
      y.庭院仓库[randIng.id] = (y.庭院仓库[randIng.id] || 0) + 1;
      bonusMatName = randIng.name;
    }

    for (var q = 0; q < qty; q++) {
      y.今日货架.push({
        uid: 'alc_' + Date.now() + '_' + q + '_' + Math.floor(Math.random() * 999),
        kind: 'potion',
        refId: prev.recipe.id,
        name: finalName,
        price: finalPrice,
        freshLeft: 5,
        mutant: isMutant
      });
    }
    pushLog(y, '⚗ 赤璃开釜炼出【' + finalName + '】×' + qty + '（数值和 ' + prev.sumVal + (isMutant ? (' · ✦ ' + (prev.mutantReason || '精炼异变')) : '') + ' · 估值 ' + finalPrice + '元/份，已自动上架' + (savedThird ? ' · 赤璃省下第3辅材' : '') + '）。');
    return {
      ok: true,
      kind: 'alchemy',
      name: finalName,
      grade: prev.recipe.grade || '1级',
      desc: prev.recipe.desc || '',
      topElem: prev.topElem,
      usedMats: usedMats,
      qty: qty,
      price: finalPrice,
      isMutant: isMutant,
      isFirstUnlock: isFirstUnlock,
      savedThird: savedThird,
      sumVal: prev.sumVal,
      mutantReason: prev.mutantReason || (isMutant ? '宗师火候结晶异变' : ''),
      bonusMatName: bonusMatName
    };
  }

  function cookDish(sd, DATA, dishId) {
    var y = ensureYardState(sd, DATA);
    if (!y.场地.kitchen_spa || !y.场地.kitchen_spa.unlocked) return { ok: false, msg: '请先赎回地契解锁「温泉药膳猫咖」' };
    if ((y.行动力 || 0) < 1) return { ok: false, msg: '本时段行动力不足（需要 1 AP）' };
    var dish = findById(DATA.dishes, dishId);
    if (!dish) return { ok: false, msg: '菜谱不存在' };
    var req = dish.req || {};
    var miss = Object.keys(req).filter(function (k) { return (y.庭院仓库[k] || 0) < req[k]; });
    if (miss.length) return { ok: false, msg: '所需食材不足' };
    var usedMats = [];
    Object.keys(req).forEach(function (k) {
      var ig = findById(DATA.ingredients, k);
      usedMats.push((ig ? ig.name : k) + '×' + req[k]);
      y.庭院仓库[k] = Math.max(0, (y.庭院仓库[k] || 0) - req[k]);
    });
    y.行动力 -= 1;

    var rates = getMarketRates(DATA, y.天);
    var rate = rates[dish.id] || 1.0;
    var kLv = y.场地.kitchen_spa.lv || 1;
    var nuMult = (staffBond(y, 'nuorong') >= 5 ? 1.10 : 1.0) * (1 + (kLv - 1) * 0.10);
    var fresh = staffBond(y, 'nuorong') >= 5 ? 4 : 3;
    var sellPrice = Math.round(dish.price * rate * nuMult);
    y.今日货架.push({
      uid: 'dish_' + Date.now() + '_' + Math.floor(Math.random() * 999),
      kind: 'dish',
      refId: dish.id,
      name: dish.name,
      price: sellPrice,
      freshLeft: fresh,
      mutant: rate >= 1.25
    });
    var isFirstUnlock = y.已解锁图鉴.indexOf(dish.id) === -1;
    if (isFirstUnlock) y.已解锁图鉴.push(dish.id);
    pushLog(y, '🍜 糯绒烹制【' + dish.name + '】上架今日菜单（当日行情 ×' + rate.toFixed(2) + ' → 定价 ' + sellPrice + '元，保鲜 ' + fresh + '日）。');
    return {
      ok: true,
      kind: 'dish',
      name: dish.name,
      tag: dish.tag || '药膳',
      desc: dish.desc || '',
      usedMats: usedMats,
      price: sellPrice,
      rate: rate,
      fresh: fresh,
      isHot: rate >= 1.20,
      isFirstUnlock: isFirstUnlock
    };
  }

  function wholesaleClearShelf(sd, DATA) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    if (!y.今日货架.length) return { ok: false, msg: '当前货架为空' };
    var total = 0;
    var cnt = y.今日货架.length;
    y.今日货架.forEach(function (it) { total += Math.round((it.price || 100) * 0.72); });
    y.今日货架 = [];
    eco.现金_元 += total;
    y.累计营收 += total;
    y.周期营收 += total;
    pushLog(y, '📦 一键批给南城行商清仓 ' + cnt + ' 件存货，即时回款 +' + total + ' 元！');
    return { ok: true, total: total, count: cnt, msg: '已批给行商清仓 ' + cnt + ' 件，入账 +' + total + ' 元！' };
  }

  /* ===== 4. 异界矿洞扫雷挖矿小游戏 ===== */
  function startMineRun(sd, DATA, floorNum) {
    var y = ensureYardState(sd, DATA);
    if (!y.场地.mine_shaft || !y.场地.mine_shaft.unlocked) return { ok: false, msg: '请先赎回地契解锁「异界折叠矿井口」' };
    var cfg = (DATA.mineFloors || []).filter(function (f) { return f.floor === floorNum; })[0] || DATA.mineFloors[0];
    if (y.阶段 < cfg.reqStage) return { ok: false, msg: '需达到第 ' + cfg.reqStage + ' 阶段空岛才可下探此层' };
    if ((y.行动力 || 0) < cfg.energyCost) return { ok: false, msg: '本时段行动力不足（需要 ' + cfg.energyCost + ' AP）' };
    y.行动力 -= cfg.energyCost;

    var sz = cfg.size;
    var cells = [];
    for (var i = 0; i < sz * sz; i++) {
      cells.push({ idx: i, revealed: false, flagged: false, isMine: false, adj: 0, loot: null });
    }
    var sonar = 1 + (staffBond(y, 'linfeng') >= 3 ? 1 : 0) + (hasSpec(y, 'mine_shaft', 'sonar_rig') ? 1 : 0) + (hasWonder(y, 'w_deep_beacon') ? 1 : 0);
    var ropes = hasSpec(y, 'mine_shaft', 'sonar_rig') ? 1 : 0;
    y.矿洞状态 = {
      active: true,
      floor: cfg.floor,
      name: cfg.name,
      size: sz,
      minesTotal: cfg.mines,
      placed: false,
      sonarLeft: sonar,
      ropesLeft: ropes,
      cells: cells,
      bagLoot: {},
      bagCash: 0,
      bagExplore: 0,
      clearedSafe: 0,
      safeTotal: sz * sz - cfg.mines,
      status: 'mining',
      lastMsg: '已进入【' + cfg.name + '】！点击任意格开挖（首格绝对安全），右键或切换插旗标记塌方点！'
    };
    pushLog(y, '⛏ 凛锋率队下探【' + cfg.name + '】（声呐×' + sonar + ' · 安全绳×' + ropes + '）。');
    return { ok: true, mine: y.矿洞状态 };
  }

  function placeMinesAfterFirst(m, cfg, firstIdx) {
    var sz = m.size;
    var total = sz * sz;
    var candidates = [];
    for (var i = 0; i < total; i++) if (i !== firstIdx) candidates.push(i);
    for (var k = 0; k < m.minesTotal && candidates.length; k++) {
      var pick = Math.floor(Math.random() * candidates.length);
      var pos = candidates.splice(pick, 1)[0];
      m.cells[pos].isMine = true;
    }
    for (var idx = 0; idx < total; idx++) {
      var r = Math.floor(idx / sz), c = idx % sz, cnt = 0;
      for (var dr = -1; dr <= 1; dr++) {
        for (var dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          var nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < sz && nc >= 0 && nc < sz && m.cells[nr * sz + nc].isMine) cnt++;
        }
      }
      m.cells[idx].adj = cnt;
    }
    m.placed = true;
  }

  function settleMineRun(sd, DATA, keepRatio, endReason) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    var m = y.矿洞状态;
    if (!m || !m.active) return { ok: false, msg: '当前未在矿洞中' };
    m.active = false;
    var finalCash = Math.round((m.bagCash || 0) * keepRatio);
    var finalExp = Math.max(1, Math.round((m.bagExplore || 0) * keepRatio));
    var finalLoot = {};
    Object.keys(m.bagLoot || {}).forEach(function (k) {
      var q = keepRatio >= 1 ? m.bagLoot[k] : Math.max(1, Math.floor(m.bagLoot[k] * keepRatio));
      if (q > 0) {
        finalLoot[k] = q;
        y.庭院仓库[k] = (y.庭院仓库[k] || 0) + q;
      }
    });
    eco.现金_元 += finalCash;
    y.探索度 = (y.探索度 || 0) + finalExp;
    m.status = keepRatio >= 1 ? 'cleared' : 'collapsed';
    m.lastMsg = endReason + '：带回现金 +' + finalCash + ' 元、探索度 +' + finalExp + '、矿材 ' + Object.keys(finalLoot).length + ' 种！';
    pushLog(y, '⛏ ' + m.lastMsg);
    return { ok: true, cash: finalCash, explore: finalExp, loot: finalLoot, status: m.status, msg: m.lastMsg };
  }

  function revealMineCell(sd, DATA, idx) {
    var y = ensureYardState(sd, DATA);
    var m = y.矿洞状态;
    if (!m || !m.active) return { ok: false, msg: '当前未在矿洞中' };
    var cell = m.cells[idx];
    if (!cell || cell.revealed || cell.flagged) return { ok: false, msg: '该格不可点击' };
    var cfg = (DATA.mineFloors || []).filter(function (f) { return f.floor === m.floor; })[0] || DATA.mineFloors[0];
    if (!m.placed) placeMinesAfterFirst(m, cfg, idx);

    if (cell.isMine) {
      if (m.ropesLeft > 0) {
        m.ropesLeft -= 1;
        cell.flagged = true;
        m.lastMsg = '🪢 触发【安全绳】惊险拉回！已自动标出此塌方点，可继续稳健掘进！';
        return { ok: true, savedByRope: true, mine: m };
      }
      cell.revealed = true;
      var keep = staffBond(y, 'linfeng') >= 7 ? 0.85 : 0.55;
      return settleMineRun(sd, DATA, keep, '💥 踩中塌方点紧急撤离（保底保留 ' + Math.round(keep * 100) + '% 收获）');
    }

    var ed = getActiveEdict(y, DATA);
    var expMult = (ed && ed.fx && ed.fx.mineMult ? ed.fx.mineMult : 1) * (hasWonder(y, 'w_deep_beacon') ? 1.30 : 1);
    var rareRate = 0.28 + (hasSpec(y, 'mine_shaft', 'deep_vein') ? 0.16 : 0) + (y.时段 === '星夜' ? 0.08 : 0);
    var queue = [idx];
    var gotItems = [];
    while (queue.length) {
      var cur = queue.shift();
      var cc = m.cells[cur];
      if (!cc || cc.revealed || cc.isMine || cc.flagged) continue;
      cc.revealed = true;
      m.clearedSafe += 1;
      m.bagExplore += Math.max(1, Math.round((cfg.baseExplore + (hasSpec(y, 'mine_shaft', 'deep_vein') ? 1 : 0)) * expMult * 0.5));
      if (Math.random() < rareRate) {
        var pool = cfg.lootPool || ['ice_crystal'];
        var lootId = pool[Math.floor(Math.random() * pool.length)];
        cc.loot = lootId;
        m.bagLoot[lootId] = (m.bagLoot[lootId] || 0) + 1;
        gotItems.push(lootId);
      } else if (Math.random() < 0.32) {
        m.bagCash += Math.round(cfg.bonusCash * (0.25 + Math.random() * 0.35));
      }
      if (cc.adj === 0) {
        var sz = m.size, r = Math.floor(cur / sz), c = cur % sz;
        for (var dr = -1; dr <= 1; dr++) {
          for (var dc = -1; dc <= 1; dc++) {
            var nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < sz && nc >= 0 && nc < sz) {
              var ni = nr * sz + nc;
              if (!m.cells[ni].revealed && !m.cells[ni].isMine) queue.push(ni);
            }
          }
        }
      }
    }
    if (m.clearedSafe >= m.safeTotal) {
      m.bagCash += cfg.bonusCash;
      m.bagExplore += cfg.baseExplore * 3;
      return settleMineRun(sd, DATA, 1.0, '✦ 全层安全贯通！额外获得清层赏金');
    }
    m.lastMsg = gotItems.length ? ('✦ 掘出 ' + gotItems.length + ' 份珍贵矿材！当前累计现金 ' + m.bagCash + '元。') : ('安全掘进（已开 ' + m.clearedSafe + '/' + m.safeTotal + ' 格），数字代表周围 8 格塌方数。');
    return { ok: true, mine: m };
  }

  function flagMineCell(sd, DATA, idx) {
    var y = ensureYardState(sd, DATA);
    var m = y.矿洞状态;
    if (!m || !m.active) return { ok: false, msg: '当前未在矿洞中' };
    var cell = m.cells[idx];
    if (!cell || cell.revealed) return { ok: false, msg: '已翻开格子无法插旗' };
    cell.flagged = !cell.flagged;
    return { ok: true, flagged: cell.flagged };
  }

  function useSonarProbe(sd, DATA) {
    var y = ensureYardState(sd, DATA);
    var m = y.矿洞状态;
    if (!m || !m.active) return { ok: false, msg: '当前未在矿洞中' };
    if ((m.sonarLeft || 0) <= 0) return { ok: false, msg: '本趟声呐探测次数已用尽' };
    var cfg = (DATA.mineFloors || []).filter(function (f) { return f.floor === m.floor; })[0] || DATA.mineFloors[0];
    if (!m.placed) placeMinesAfterFirst(m, cfg, 0);
    var unflaggedMine = m.cells.filter(function (c) { return c.isMine && !c.flagged && !c.revealed; })[0];
    var safeCell = m.cells.filter(function (c) { return !c.isMine && !c.revealed && !c.flagged; })[0];
    m.sonarLeft -= 1;
    if (unflaggedMine) unflaggedMine.flagged = true;
    if (safeCell) {
      var res = revealMineCell(sd, DATA, safeCell.idx);
      if (m.active) m.lastMsg = '📡 声呐扫描完毕！已标出 1 处塌方并安全掘开 1 格！';
      return res;
    }
    return { ok: true, mine: m };
  }

  function retreatMineRun(sd, DATA) {
    return settleMineRun(sd, DATA, 1.0, '✦ 见好就收安全撤离矿洞（100% 带走收获）');
  }

  /* ===== 5. 骨干 LLM 多轮谈心、送礼、邀入主线正文 & 仆从军管理 ===== */
  function grantStaffBondXp(y, DATA, staffId, xpGain) {
    var st = y.骨干[staffId];
    if (!st) return { bond: 1, leveled: false };
    st.xp = (st.xp || 0) + xpGain;
    var leveled = false;
    while (st.bond < 10 && st.xp >= st.bond * 30) {
      st.xp -= st.bond * 30;
      st.bond += 1;
      leveled = true;
    }
    return { bond: st.bond, leveled: leveled };
  }

  function startStaffTalkSession(sd, DATA, staffId) {
    var y = ensureYardState(sd, DATA);
    var cfg = findById(DATA.staff, staffId);
    var st = y.骨干[staffId];
    if (!cfg || !st) return { ok: false, msg: '未找到骨干' };
    if ((st.talkTurnsLeft || 0) > 0) {
      return { ok: true, alreadyActive: true, turnsLeft: st.talkTurnsLeft, bond: st.bond };
    }
    if ((y.行动力 || 0) < 1) return { ok: false, msg: '本时段行动力不足（开启 3 轮深度谈心需要 1 AP）' };
    y.行动力 -= 1;
    st.talkTurnsLeft = 3;
    st.talkedToday = true;
    if (staffId === 'nuorong' && st.bond >= 7) y.魔压 = clamp(y.魔压 - 5, 0, 100);
    pushLog(y, '💬 与【' + cfg.name + '】开启深度谈心（-1 AP · 可连聊 3 轮）。');
    return { ok: true, turnsLeft: 3, bond: st.bond };
  }

  function recordStaffTalkTurn(sd, DATA, staffId, playerText, aiReply, mood) {
    var y = ensureYardState(sd, DATA);
    var cfg = findById(DATA.staff, staffId);
    var st = y.骨干[staffId];
    if (!cfg || !st) return { ok: false, msg: '未找到骨干' };
    if (!Array.isArray(st.chatLog)) st.chatLog = [];
    if (playerText) st.chatLog.push({ role: 'player', text: String(playerText).slice(0, 260), day: y.天, slot: y.时段 });
    if (aiReply) st.chatLog.push({ role: 'staff', text: String(aiReply).slice(0, 480), mood: mood || 'neutral', day: y.天, slot: y.时段 });
    if (st.chatLog.length > 20) st.chatLog = st.chatLog.slice(-20);
    st.mood = mood || st.mood || 'neutral';
    st.talkTurnsLeft = Math.max(0, (st.talkTurnsLeft || 1) - 1);

    var ed = getActiveEdict(y, DATA);
    var xpGain = Math.round(12 * (ed && ed.fx && ed.fx.bondMult ? ed.fx.bondMult : 1));
    var g = grantStaffBondXp(y, DATA, staffId, xpGain);
    var bonusGift = '';
    if (st.talkTurnsLeft === 0 && DATA.ingredients && DATA.ingredients.length) {
      var giftIng = findById(DATA.ingredients, staffId === 'silv' ? 'star_gear' : (staffId === 'chili' ? 'lizard_gem' : (staffId === 'nuorong' ? 'cat_fur' : 'ice_crystal')));
      if (giftIng && Math.random() < 0.65) {
        y.庭院仓库[giftIng.id] = (y.庭院仓库[giftIng.id] || 0) + 1;
        bonusGift = giftIng.name;
      }
      pushLog(y, '💬 与【' + cfg.name + '】促膝长谈完毕（羁绊 Lv.' + g.bond + (bonusGift ? (' · 临别赠你【' + bonusGift + '】×1') : '') + '）。');
    }
    return { ok: true, bond: g.bond, leveled: g.leveled, xpGain: xpGain, turnsLeft: st.talkTurnsLeft, mood: st.mood, bonusGift: bonusGift };
  }

  /* 保留旧接口 interactStaff 兼容既有单测 */
  function interactStaff(sd, DATA, staffId) {
    var y = ensureYardState(sd, DATA);
    var cfg = findById(DATA.staff, staffId);
    var st = y.骨干[staffId];
    if (!cfg || !st) return { ok: false, msg: '未找到骨干' };
    if ((y.行动力 || 0) < 1) return { ok: false, msg: '本时段行动力不足（需要 1 AP）' };
    y.行动力 -= 1;
    var ed = getActiveEdict(y, DATA);
    var xpGain = Math.round(25 * (ed && ed.fx && ed.fx.bondMult ? ed.fx.bondMult : 1));
    var g = grantStaffBondXp(y, DATA, staffId, xpGain);
    st.talkedToday = true;
    if (staffId === 'nuorong' && st.bond >= 7) y.魔压 = clamp(y.魔压 - 5, 0, 100);
    pushLog(y, '💬 与【' + cfg.name + '】巡查谈心，好感经验 +' + xpGain + (g.leveled ? (' → ✦ 好感升至 Lv.' + g.bond + '！') : '。'));
    return { ok: true, bond: g.bond, leveled: g.leveled, quote: cfg.quote };
  }

  function giftStaff(sd, DATA, staffId, ingId) {
    var y = ensureYardState(sd, DATA);
    var cfg = findById(DATA.staff, staffId);
    var st = y.骨干[staffId];
    var ing = findById(DATA.ingredients, ingId);
    if (!cfg || !st || !ing) return { ok: false, msg: '参数无效' };
    if ((y.庭院仓库[ing.id] || 0) < 1) return { ok: false, msg: '仓库暂无该礼物' };
    y.庭院仓库[ing.id] -= 1;
    var isFav = ing.name === cfg.favGift;
    var xpGain = isFav ? 55 : 22;
    var g = grantStaffBondXp(y, DATA, staffId, xpGain);
    st.mood = isFav ? 'happy' : 'shy';
    pushLog(y, '🎁 赠予【' + cfg.name + '】一份「' + ing.name + '」' + (isFav ? '（正中喜好！双倍心动）' : '') + '，好感经验 +' + xpGain + (g.leveled ? (' → ✦ 升至 Lv.' + g.bond + '！') : '。'));
    return { ok: true, isFav: isFav, bond: g.bond, leveled: g.leveled, mood: st.mood };
  }

  function inviteStaffToMainStory(sd, DATA, staffId, asPartyMember) {
    var y = ensureYardState(sd, DATA);
    var cfg = findById(DATA.staff, staffId);
    if (!cfg) return { ok: false, msg: '未找到骨干' };
    if (!sd.角色关系 || typeof sd.角色关系 !== 'object') sd.角色关系 = {};
    var bond = staffBond(y, staffId);
    var mappedAff = clamp(180 + (bond - 1) * 82, 180, 920);
    var prof = cfg.combatProfile || {};
    var locId = (sd.地图与探索 && sd.地图与探索.当前地标ID) || 'nut_villa';
    var existing = sd.角色关系[cfg.name];
    var finalAff = existing && typeof existing.好感度 === 'number' ? Math.max(existing.好感度, mappedAff) : mappedAff;
    sd.角色关系[cfg.name] = Object.assign({}, existing || {}, {
      在场: true,
      是否队友: asPartyMember !== false,
      所在区域: locId,
      好感度: finalAff,
      关系: '空岛庭院' + cfg.title + (bond >= 7 ? ' · 深厚信赖' : ' · 核心骨干'),
      立绘键: cfg.portraitKey || ('estate_' + staffId),
      血统: prof.血统 || cfg.race,
      资格与职业: prof.资格与职业 || ('A2 魔女正式资格证 ｜ ' + cfg.title),
      专精学派: prof.专精学派 || '综合魔导学派',
      魔宠: prof.魔宠 || '无',
      魔力上限_公仑: prof.魔力上限_公仑 || 3200,
      当前魔力_公仑: (existing && typeof existing.当前魔力_公仑 === 'number') ? existing.当前魔力_公仑 : (prof.魔力上限_公仑 || 3200),
      生命上限: prof.生命上限 || 650,
      当前生命: (existing && typeof existing.当前生命 === 'number') ? existing.当前生命 : (prof.生命上限 || 650),
      护盾上限: prof.护盾上限 || 12000,
      当前护盾: (existing && typeof existing.当前护盾 === 'number') ? existing.当前护盾 : (prof.护盾上限 || 12000),
      特性与专长: prof.特性与专长 || [],
      技能与法术: prof.技能与法术 || [],
      装备: prof.装备 || [],
      备注: prof.备注 || cfg.duty
    });
    var stg = getStageObj(DATA, y.阶段 || 1);
    var curPlace = (sd.地图与探索 && sd.地图与探索.当前场所) || '南城街头';
    var introPrompt = [
      '【空岛庭院 · 骨干应召入场（角色档案与好感已静默写入角色关系，请自然承接演出，勿重复改变量）】',
      '- 应召登场角色：' + cfg.name + '（' + cfg.title + ' · ' + cfg.race + ' · 空岛羁绊 Lv.' + bond + ' → 好感 ' + finalAff + '/1000）',
      '- 出场契机：我通过魔导通讯向空岛庭院（' + stg.name + '）发去消息，邀请' + cfg.name + '暂放下手头杂务，乘扫帚或传送书赶来【' + curPlace + '】与我汇合同行。',
      '- 请按《全民魔女1994》世界书中的' + cfg.name + '人设与外貌声线，自然描写她带着些许空岛气息赶来汇合的鲜活一幕，并自然融入当前主线氛围。'
    ].join('\n');
    pushLog(y, '✦ 已邀请【' + cfg.name + '】加入主线剧情同行（已写入角色关系 · 好感 ' + finalAff + '/1000）！');
    return { ok: true, name: cfg.name, affinity: finalAff, promptText: introPrompt };
  }

  function hireServant(sd, DATA, svId) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    if (!y.场地.servant_camp || !y.场地.servant_camp.unlocked) return { ok: false, msg: '请先赎回地契解锁「仆从军与技工营」' };
    var sv = findById(DATA.servants, svId);
    if (!sv) return { ok: false, msg: '未知班组' };
    var cur = y.仆从编队[sv.id] || 0;
    if (cur >= sv.maxCount) return { ok: false, msg: '该班组已达满编上限 ' + sv.maxCount + ' 队' };
    if (eco.现金_元 < sv.hireCost) return { ok: false, msg: '招募资金不足（需 ' + sv.hireCost + ' 元）' };
    eco.现金_元 -= sv.hireCost;
    y.仆从编队[sv.id] = cur + 1;
    pushLog(y, '🚩 招募【' + sv.name + '】入营（当前 ' + (cur + 1) + '/' + sv.maxCount + ' 队，-' + sv.hireCost + '元）。');
    return { ok: true, count: cur + 1 };
  }

  function dismissServant(sd, DATA, svId) {
    var y = ensureYardState(sd, DATA);
    var sv = findById(DATA.servants, svId);
    if (!sv || (y.仆从编队[sv.id] || 0) <= 0) return { ok: false, msg: '当前未雇佣该班组' };
    y.仆从编队[sv.id] -= 1;
    pushLog(y, '📋 遣散 1 队【' + sv.name + '】（剩余 ' + y.仆从编队[sv.id] + ' 队）。');
    return { ok: true, count: y.仆从编队[sv.id] };
  }

  /* ===== 6. 时段切换、主线时间同步、LLM 动态事件与打烊结账 ===== */
  function syncMainWorldClock(sd, isNewDay) {
    try {
      if (!sd.世界与环境 || typeof sd.世界与环境 !== 'object') return;
      if (!isNewDay) {
        sd.世界与环境.时段 = '夜晚';
      } else {
        sd.世界与环境.时段 = '清晨';
        var dt = String(sd.世界与环境.日期 || '');
        if (/第\s*(\d+)\s*日/.test(dt)) {
          sd.世界与环境.日期 = dt.replace(/第\s*(\d+)\s*日/, function (_, n) { return '第' + (Number(n) + 1) + '日'; });
        }
      }
    } catch (e) {}
  }

  function advanceToNight(sd, DATA) {
    var y = ensureYardState(sd, DATA);
    if (y.时段 === '星夜') return { ok: false, msg: '当前已是星夜，请直接点击「🌙 打烊结账」进入明日' };
    y.时段 = '星夜';
    y.行动力 = calcMaxAp(y, DATA, '星夜');
    var completedBuilds = advanceBuildsOnTimePass(y, DATA);
    if (y.同步主线时间) syncMainWorldClock(sd, false);
    pushLog(y, '🌙 暮色降临，空岛灯火次第亮起！星夜行动力已回满（' + y.行动力 + ' AP）' + (completedBuilds.length ? ('，' + completedBuilds.length + ' 项扩建工程竣工！') : '。'));
    return { ok: true, ap: y.行动力, completedBuilds: completedBuilds };
  }

  function setDynamicEvent(sd, DATA, rawEv) {
    var y = ensureYardState(sd, DATA);
    if (!rawEv || typeof rawEv !== 'object' || !rawEv.title || !Array.isArray(rawEv.choices) || !rawEv.choices.length) {
      return { ok: false, msg: '动态事件格式不完整' };
    }
    var safeChoices = rawEv.choices.slice(0, 3).map(function (c) {
      var fx = (c && c.fx && typeof c.fx === 'object') ? c.fx : {};
      var safeFx = {};
      if (fx.cash) safeFx.cash = clamp(fx.cash, -1800, 3600);
      if (fx.pressure) safeFx.pressure = clamp(fx.pressure, -20, 18);
      if (fx.order) safeFx.order = clamp(fx.order, -10, 12);
      if (fx.explore) safeFx.explore = clamp(fx.explore, 0, 15);
      if (fx.items && typeof fx.items === 'object') {
        var sit = {};
        Object.keys(fx.items).slice(0, 2).forEach(function (k) {
          if (findById(DATA.ingredients, k)) sit[k] = clamp(fx.items[k], 1, 3);
        });
        if (Object.keys(sit).length) safeFx.items = sit;
      }
      return {
        label: String(c.label || '妥善处置').slice(0, 90),
        fx: safeFx,
        result: String(c.result || '事情在骨干们的配合下顺利收尾。').slice(0, 160)
      };
    });
    y.待处理事件 = {
      id: 'ai_ev_' + Date.now(),
      kind: 'ai',
      isAi: true,
      title: String(rawEv.title).slice(0, 36),
      desc: String(rawEv.desc || '').slice(0, 260),
      choices: safeChoices
    };
    return { ok: true, event: y.待处理事件 };
  }

  function resolveEventChoice(sd, DATA, choiceIdx) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    var ev = y.待处理事件;
    if (!ev || !Array.isArray(ev.choices) || !ev.choices[choiceIdx]) return { ok: false, msg: '无待处理事件' };
    var ch = ev.choices[choiceIdx];
    var fx = ch.fx || {};
    var cashDelta = Number(fx.cash || 0);
    if (fx.cashPct) {
      var rawP = Math.round(eco.现金_元 * fx.cashPct);
      if (fx.cashMin && rawP > fx.cashMin) rawP = fx.cashMin;
      if (rawP < 0 && hasWonder(y, 'w_calm_sky')) rawP = Math.round(rawP * 0.50);
      if (rawP < 0 && hasSpec(y, 'arcane_vault', 'audit_chamber')) rawP = Math.round(rawP * 0.65);
      if (rawP < 0 && staffBond(y, 'linfeng') >= 5) rawP = Math.round(rawP * 0.80);
      cashDelta += rawP;
    }
    eco.现金_元 = Math.max(0, eco.现金_元 + cashDelta);
    if (cashDelta > 0) { y.累计营收 += cashDelta; y.周期营收 += cashDelta; }
    if (fx.pressure) y.魔压 = clamp(y.魔压 + fx.pressure, 0, 100);
    if (fx.order) y.治安整洁 = clamp(y.治安整洁 + fx.order, 0, 100);
    if (fx.explore) y.探索度 = (y.探索度 || 0) + fx.explore;
    if (fx.items) {
      Object.keys(fx.items).forEach(function (k) {
        y.庭院仓库[k] = (y.庭院仓库[k] || 0) + fx.items[k];
      });
    }
    y.待处理事件 = null;
    pushLog(y, '🎭 事件【' + ev.title + '】落幕：' + ch.result);
    return { ok: true, result: ch.result, cashDelta: cashDelta };
  }

  function closeDay(sd, DATA) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    if (y.待处理事件) return { ok: false, msg: '请先处理当前突发抉择事件后再打烊' };
    if (y.矿洞状态 && y.矿洞状态.active) settleMineRun(sd, DATA, 1.0, '🌙 临近打烊，矿队携货返回地面');

    var ed = getActiveEdict(y, DATA);
    var pBand = getPressureBand(y.魔压);
    var ctr = y.场地.counter || { unlocked: true, lv: 1, spec: '' };
    var guestCount = 4 + (ctr.lv || 1) * 2 + (staffBond(y, 'nuorong') >= 3 ? 2 : 0);
    if (hasSpec(y, 'counter', 'lively_hall')) guestCount = Math.round(guestCount * 1.35);
    if (hasSpec(y, 'cat_wonder', 'cat_golf')) guestCount = Math.round(guestCount * 1.50);
    if (y.场地.sky_port && y.场地.sky_port.unlocked) guestCount += 3 + (y.场地.sky_port.lv || 1);
    if (ed && ed.fx && ed.fx.guestMult) guestCount = Math.round(guestCount * ed.fx.guestMult);

    var revMult = pBand.revMult;
    if (hasSpec(y, 'counter', 'vip_salon')) revMult *= 1.35;
    if (hasSpec(y, 'kitchen_spa', 'night_tavern')) revMult *= 1.25;
    if (hasSpec(y, 'arcane_vault', 'leyline_core')) revMult *= 1.22;
    if (hasSpec(y, 'sky_port', 'overseas_trade')) revMult *= 1.28;
    if (hasWonder(y, 'w_golden_ledger')) revMult *= 1.18;
    if (staffBond(y, 'nuorong') >= 9) revMult *= 1.15;
    if (ed && ed.fx && ed.fx.revMult) revMult *= ed.fx.revMult;
    if (ed && ed.fx && ed.fx.priceMult) revMult *= ed.fx.priceMult;

    var GUEST_NAMES = ['梦花园新生', '万象街商女巫', '海湾牧海者', '猫环区访客', '猎手俱乐部外勤', '人偶街订制师', '古堡夜游客', '岚海关大主顾', '海外飞艇商团'];
    var guestTicks = [];
    var shelfRevenue = 0;
    var baseServiceRev = 0;
    var soldCount = 0;
    var rnd = seededRand(y.天 * 4219 + (y.累计营收 % 997));

    for (var gi = 0; gi < guestCount; gi++) {
      var gName = GUEST_NAMES[Math.floor(rnd() * GUEST_NAMES.length)];
      if (y.今日货架.length > 0 && rnd() < 0.78) {
        var sIdx = Math.floor(rnd() * y.今日货架.length);
        var item = y.今日货架.splice(sIdx, 1)[0];
        var pay = Math.round((item.price || 150) * revMult);
        shelfRevenue += pay;
        soldCount += 1;
        guestTicks.push({ guest: gName, item: item.name, gold: pay, highlight: !!item.mutant });
      } else {
        var teaFee = Math.round((75 + (ctr.lv || 1) * 32 + (y.阶段 - 1) * 65) * revMult);
        baseServiceRev += teaFee;
        guestTicks.push({ guest: gName, item: y.场地.kitchen_spa && y.场地.kitchen_spa.unlocked ? '温泉猫咖入场券' : '魔导柜台零散茶水', gold: teaFee, highlight: false });
      }
    }

    var nextShelf = [];
    y.今日货架.forEach(function (it) {
      it.freshLeft = (it.freshLeft || 1) - 1;
      if (it.freshLeft > 0) {
        if (it.kind === 'dish' && it.freshLeft === 1) it.price = Math.round(it.price * 0.85);
        nextShelf.push(it);
      }
    });
    y.今日货架 = nextShelf;

    var servantRev = 0, totalWage = 0, pressureDelta = 0, orderDelta = 0;
    var svMult = staffBond(y, 'linfeng') >= 9 ? 1.20 : 1.0;
    var wageMult = (hasSpec(y, 'servant_camp', 'eastern_guild') ? 0.80 : 1.0) * (staffBond(y, 'silv') >= 9 ? 0.85 : 1.0) * (ed && ed.fx && ed.fx.wageMult ? ed.fx.wageMult : 1.0);
    (DATA.servants || []).forEach(function (sv) {
      var cnt = y.仆从编队[sv.id] || 0;
      if (cnt <= 0) return;
      servantRev += Math.round(sv.revBonus * cnt * svMult);
      totalWage += Math.round(sv.dailyWage * cnt * wageMult);
      pressureDelta += sv.pressureDelta * cnt;
      orderDelta += sv.orderDelta * cnt;
    });

    if (hasSpec(y, 'kitchen_spa', 'healing_spa')) { pressureDelta -= 6; orderDelta += 3; }
    if (hasSpec(y, 'kitchen_spa', 'night_tavern')) pressureDelta += 5;
    if (hasSpec(y, 'arcane_vault', 'audit_chamber')) pressureDelta -= 8;
    if (hasSpec(y, 'servant_camp', 'spartan_guard')) orderDelta += 5;
    if (hasWonder(y, 'w_calm_sky')) pressureDelta -= 5;
    if (staffBond(y, 'linfeng') >= 5) orderDelta += 3;
    if (ed && ed.fx && ed.fx.pressureDaily) pressureDelta += ed.fx.pressureDaily;
    if (ed && ed.fx && ed.fx.orderDaily) orderDelta += ed.fx.orderDaily;

    /* 3. 花圃、飞艇港每日产出 */
    var farmYield = {};
    var gp = y.场地.garden_pond;
    if (gp && gp.unlocked) {
      var fMult = (ed && ed.fx && ed.fx.farmMult ? ed.fx.farmMult : 1);
      var baseCnt = Math.max(1, Math.ceil((gp.lv || 1) * 0.8) + (staffBond(y, 'silv') >= 5 ? 1 : 0)) * fMult;
      farmYield.mint_dew = baseCnt;
      farmYield.frost_petal = Math.max(1, Math.floor(baseCnt * 0.8));
      if (hasSpec(y, 'garden_pond', 'herb_dome')) { farmYield.moon_grass = 2 * fMult; farmYield.frost_petal += fMult; }
      else if (hasSpec(y, 'garden_pond', 'spirit_pond')) { farmYield.spirit_fish = 2 * fMult; }
      else { farmYield.spirit_fish = 1 * fMult; }
      Object.keys(farmYield).forEach(function (k) { y.庭院仓库[k] = (y.庭院仓库[k] || 0) + farmYield[k]; });
    }
    if (hasSpec(y, 'sky_port', 'overseas_trade')) {
      farmYield.star_gear = (farmYield.star_gear || 0) + 1;
      y.庭院仓库.star_gear = (y.庭院仓库.star_gear || 0) + 1;
    }
    if (hasSpec(y, 'sky_port', 'express_fleet')) {
      y.探索度 = (y.探索度 || 0) + 8;
    }

    var grossRev = shelfRevenue + baseServiceRev + servantRev;
    var netCash = grossRev - totalWage;
    eco.现金_元 = Math.max(0, eco.现金_元 + netCash);
    y.累计营收 += grossRev;
    y.周期营收 += grossRev;
    y.魔压 = clamp(y.魔压 + pressureDelta, 0, 100);
    y.治安整洁 = clamp(y.治安整洁 + orderDelta, 0, 100);

    /* 4. 推进工期与检查同阶晋星 / 跨阶升阶提醒（跨阶由玩家亲手点仪式升阶！） */
    var completedBuilds = advanceBuildsOnTimePass(y, DATA);
    var reviewNote = null;
    var bScore = calcBuildScore(y);
    var nextTarget = (DATA.starTargets || []).filter(function (t) { return t.star === y.星级 + 1; })[0];

    if (y.天 % 28 === 0) {
      if (nextTarget) {
        var passed = y.累计营收 >= nextTarget.rev && bScore >= nextTarget.build && y.治安整洁 >= nextTarget.order && y.探索度 >= nextTarget.explore;
        if (passed && nextTarget.stage <= y.阶段) {
          y.星级 = nextTarget.star;
          eco.现金_元 += nextTarget.rewardCash;
          var availW = (DATA.wonderLaws || []).filter(function (w) { return y.核心律令.indexOf(w.id) === -1; });
          var newWonder = availW.length ? availW[0] : null;
          if (newWonder) y.核心律令.push(newWonder.id);
          reviewNote = {
            passed: true,
            title: '✦ 第 ' + (y.天 / 28) + ' 期协会考核圆满晋星 → ' + nextTarget.title,
            detail: '发放评级奖金 +' + nextTarget.rewardCash + ' 元' + (newWonder ? ('，并融合成永久【' + newWonder.name + '】！') : '！')
          };
        } else if (passed && nextTarget.stage > y.阶段) {
          reviewNote = {
            passed: true,
            stageReady: true,
            title: '🏝 已满足升阶条件！请点击顶栏「空岛升阶」举行晋升仪式',
            detail: '晋升下一阶空岛将立刻扩充 AP 上限、换装高阶全景画卷并解锁全新地标！'
          };
        } else {
          var availW2 = (DATA.wonderLaws || []).filter(function (w) { return y.核心律令.indexOf(w.id) === -1; });
          var bonusW = (y.星级 >= 2 && y.核心律令.length < Math.min(4, Math.floor(y.星级 / 2)) && availW2.length) ? availW2[0] : null;
          if (bonusW) y.核心律令.push(bonusW.id);
          reviewNote = {
            passed: false,
            casual: !!y.悠闲模式,
            title: y.悠闲模式 ? ('☕ 第 ' + (y.天 / 28) + ' 期悠闲巡礼（维持 ' + y.星级 + ' 星，无惩罚）') : ('⚠ 第 ' + (y.天 / 28) + ' 期考核暂未达下星（维持 ' + y.星级 + ' 星）'),
            detail: '距离 ' + nextTarget.star + ' 星尚需：营收 ' + y.累计营收 + '/' + nextTarget.rev + '、建设 ' + bScore + '/' + nextTarget.build + '、治安 ' + y.治安整洁 + '/' + nextTarget.order + '、探索 ' + y.探索度 + '/' + nextTarget.explore + (bonusW ? (' ｜ ✦ 本期政令融合解锁【' + bonusW.name + '】！') : '')
          };
        }
      }
      y.周期营收 = 0;
    } else if (nextTarget && y.累计营收 >= nextTarget.rev && bScore >= nextTarget.build && y.治安整洁 >= nextTarget.order && y.探索度 >= nextTarget.explore) {
      if (nextTarget.stage <= y.阶段) {
        y.星级 = nextTarget.star;
        eco.现金_元 += nextTarget.rewardCash;
        reviewNote = { passed: true, title: '✦ 提前达成晋星 → ' + nextTarget.title, detail: '协会即时核发晋星奖金 +' + nextTarget.rewardCash + ' 元！' };
      } else {
        reviewNote = { passed: true, stageReady: true, title: '🏝 已满足空岛升阶条件！快点击顶栏「空岛升阶」解锁新阶！', detail: '升阶后将提升 AP 上限、切换高阶全景画卷并解锁全新地标与矿层！' };
      }
    }

    var bill = {
      day: y.天,
      grossRev: grossRev,
      shelfRevenue: shelfRevenue,
      baseServiceRev: baseServiceRev,
      servantRev: servantRev,
      totalWage: totalWage,
      netCash: netCash,
      guestCount: guestCount,
      soldCount: soldCount,
      pressureBand: pBand.label,
      pressureAfter: y.魔压,
      orderAfter: y.治安整洁,
      farmYield: farmYield,
      guestTicks: guestTicks,
      completedBuilds: completedBuilds,
      reviewNote: reviewNote
    };
    y.最近账单 = bill;

    /* 5. 推进到次日晴昼、同步主线时间（若开启）、刷新政令、抽事件 */
    y.天 += 1;
    y.时段 = '晴昼';
    if (y.同步主线时间) syncMainWorldClock(sd, true);
    Object.keys(y.骨干 || {}).forEach(function (k) { y.骨干[k].talkedToday = false; });
    if ((y.天 - 1) % 7 === 0) {
      y.本周政令 = '';
      y.候选政令 = pickCandidates(DATA, y.天 * 131 + 1994, 3);
    }
    y.行动力 = calcMaxAp(y, DATA, '晴昼');

    var guardHalf = hasSpec(y, 'servant_camp', 'spartan_guard') || (ed && ed.fx && ed.fx.auditGuard);
    var pRisk = pBand.auditRisk * (guardHalf ? 0.50 : 1.0);
    var pEvents = (DATA.events || []).filter(function (e) { return e.kind === 'pressure' && y.魔压 >= (e.minPressure || 50); });
    var nEvents = (DATA.events || []).filter(function (e) { return e.kind === 'normal'; });
    if (pEvents.length && rnd() < pRisk) {
      y.待处理事件 = pEvents[Math.floor(rnd() * pEvents.length)];
    } else if (nEvents.length && rnd() < 0.42) {
      y.待处理事件 = nEvents[Math.floor(rnd() * nEvents.length)];
    }

    pushLog(y, '🌙 第 ' + bill.day + ' 日打烊：接待 ' + guestCount + ' 客，总营收 +' + grossRev + ' 元，薪资 -' + totalWage + ' 元，净收益 ' + (netCash >= 0 ? '+' : '') + netCash + ' 元！');
    return { ok: true, bill: bill, event: y.待处理事件, completedBuilds: completedBuilds };
  }

  function buildStorySummary(sd, DATA) {
    var eco = ensureEconomy(sd);
    var y = ensureYardState(sd, DATA);
    var stg = getStageObj(DATA, y.阶段);
    var openPlots = (DATA.plots || []).filter(function (p) { return y.场地[p.id] && y.场地[p.id].unlocked; }).map(function (p) {
      return (p.stageNames[y.阶段 - 1] || p.name) + '(Lv.' + y.场地[p.id].lv + ')';
    });
    var buildingList = Object.keys(y.在建工程 || {}).map(function (k) {
      var j = y.在建工程[k];
      return j.name + '→Lv.' + j.targetLv + '(' + j.progress + '/' + j.totalWork + ')';
    });
    var bill = y.最近账单;
    var recentTalks = [];
    (DATA.staff || []).forEach(function (s) {
      var log = (y.骨干[s.id] && y.骨干[s.id].chatLog) || [];
      if (log.length) {
        var last = log[log.length - 1];
        recentTalks.push(s.name + '：「' + String(last.text || '').slice(0, 60) + '」');
      }
    });
    var lines = [
      '【空岛庭院 · 阶段经营纪要（前端已静默同步最新资金与领地数据，请勿重复扣款或发钱）】',
      '- 当前空岛规模：' + stg.name + '（协会评级 ' + y.星级 + ' 星 · 经营第 ' + y.天 + ' 日 · ' + y.时段 + '）',
      '- 已落成核心场地：' + openPlots.join('、') + (buildingList.length ? (' ｜ 扩建施工中：' + buildingList.join('、')) : ''),
      '- 领地实况：现金 ' + eco.现金_元.toLocaleString() + ' 元' + (eco.负债_元 > 0 ? ('（负债 ' + eco.负债_元.toLocaleString() + ' 元）') : '') + ' ｜ 累计营收 ' + y.累计营收.toLocaleString() + ' 元 ｜ 魔压 ' + y.魔压 + '/100（' + getPressureBand(y.魔压).label + '）｜ 治安整洁 ' + y.治安整洁 + '/100 ｜ 探索度 ' + y.探索度,
      '- 骨干默契：' + (DATA.staff || []).map(function (s) { return s.name + '(好感Lv.' + staffBond(y, s.id) + ')'; }).join('、'),
      recentTalks.length ? ('- 近期与骨干谈心印象：' + recentTalks.slice(0, 2).join('；')) : '',
      bill ? ('- 最近打烊账单（第' + bill.day + '日）：接待 ' + bill.guestCount + ' 位主顾，总营收 +' + bill.grossRev + ' 元、薪资 -' + bill.totalWage + ' 元、净收益 ' + (bill.netCash >= 0 ? '+' : '') + bill.netCash + ' 元' + (bill.reviewNote ? ('；' + bill.reviewNote.title) : '')) : '- 刚刚完成一轮庭院排班与筹备。',
      '请结合以上 1994 现代魔女空岛实况与丝缕/赤璃/糯绒/凛锋等骨干的日常互动，自然演出一段生动鲜活的空岛领地经营日常或小插曲（正文严禁出现“AP/魔压值/系统结算”等出戏字眼）。'
    ].filter(Boolean);
    y.已同步纪要天 = y.天;
    return lines.join('\n');
  }

  return {
    ensureYardState: ensureYardState,
    getStageObj: getStageObj,
    getStageProgress: getStageProgress,
    upgradeEstateStage: upgradeEstateStage,
    getGuideState: getGuideState,
    claimGuideReward: claimGuideReward,
    calcBuildScore: calcBuildScore,
    calcMaxAp: calcMaxAp,
    getPressureBand: getPressureBand,
    getMarketRates: getMarketRates,
    getUpgradePrice: getUpgradePrice,
    getUpgradeWorkUnits: getUpgradeWorkUnits,
    getDeedPartPrice: getDeedPartPrice,
    pickEdict: pickEdict,
    toggleCasualMode: toggleCasualMode,
    toggleSyncMainTime: toggleSyncMainTime,
    toggleLlmDirector: toggleLlmDirector,
    takeEmergencyLoan: takeEmergencyLoan,
    repayLoan: repayLoan,
    payDeedPart: payDeedPart,
    startPlotUpgrade: startPlotUpgrade,
    upgradePlot: upgradePlot,
    superviseBuild: superviseBuild,
    choosePlotSpec: choosePlotSpec,
    buyIngredient: buyIngredient,
    previewAlchemy: previewAlchemy,
    brewAlchemy: brewAlchemy,
    cookDish: cookDish,
    wholesaleClearShelf: wholesaleClearShelf,
    wholesaleShelf: wholesaleClearShelf,
    startMineRun: startMineRun,
    revealMineCell: revealMineCell,
    flagMineCell: flagMineCell,
    useSonarProbe: useSonarProbe,
    retreatMineRun: retreatMineRun,
    startStaffTalkSession: startStaffTalkSession,
    recordStaffTalkTurn: recordStaffTalkTurn,
    interactStaff: interactStaff,
    giftStaff: giftStaff,
    inviteStaffToMainStory: inviteStaffToMainStory,
    hireServant: hireServant,
    dismissServant: dismissServant,
    advanceToNight: advanceToNight,
    setDynamicEvent: setDynamicEvent,
    resolveEventChoice: resolveEventChoice,
    closeDay: closeDay,
    buildStorySummary: buildStorySummary
  };
});

    return module.exports;
  })();

  var HOST = window;
  try {
    for (var hi = 0; hi < 4; hi++) {
      if (HOST.document && HOST.document.getElementById('chat')) break;
      if (!HOST.parent || HOST.parent === HOST) break;
      HOST = HOST.parent;
    }
  } catch (e) { HOST = window; }
  var PD = HOST.document || document;

  /* ==========================================================================
   * 1. 鸣潮晶格 × 哈迪斯描金 纯手绘 SVG 矢量图标库（零简陋 Emoji！）
   * ========================================================================== */
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var SVG_PATHS = {
    island:   ['M3 15c3.2-2.2 6.4-2.2 9 0 2.6 2.2 5.8 2.2 9 0', 'M6 14l6-9 6 9', 'M9 14l3-4.5 3 4.5', 'M12 2.5v2.5'],
    cauldron: ['M7 10h10a5.5 5.5 0 0 1-10 0z', 'M5.5 10h13', 'M9 19l-1.5 2M15 19l1.5 2', 'M10 6.5c0-1.4 1.2-2 1.2-3.5', 'M14 7c0-1.2 1-1.8 1-3'],
    tea:      ['M4 11h12v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3z', 'M16 12h2a2 2 0 0 1 0 4h-2', 'M7 7.5c0-1.2 1-1.8 1-3M11 7.5c0-1.2 1-1.8 1-3'],
    pickaxe:  ['M4 20l10-10', 'M11 4c3.8.5 6.8 3.2 8.5 7l-2.5 1.2c-1.3-2.6-3.4-4.5-6.5-5.2z'],
    staff:    ['M12 3l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 8.3l5-.7z'],
    scroll:   ['M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M8.5 9h7M8.5 12.5h7M8.5 16h4.5'],
    sun:      ['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', 'M12 2.5v2M12 19.5v2M4.8 4.8l1.5 1.5M17.7 17.7l1.5 1.5M2.5 12h2M19.5 12h2M4.8 19.2l1.5-1.5M17.7 6.3l1.5-1.5'],
    moon:     ['M18.6 14.4A7 7 0 0 1 9.6 5.4a7.3 7.3 0 1 0 9 9z', 'M17.5 4.5l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8z'],
    bolt:     ['M13 2.5L5 13h6l-1 8.5L19 11h-6z'],
    shield:   ['M12 3l7.5 3.2v5.6c0 4.6-3.1 7.8-7.5 9.2-4.4-1.4-7.5-4.6-7.5-9.2V6.2z', 'M12 8v7'],
    compass:  ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M15.5 8.5l-2.2 5.2-5.2 2.2 2.2-5.2z'],
    coin:     ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 7v10', 'M9.5 9.5h4a1.5 1.5 0 0 1 0 3h-3a1.5 1.5 0 0 0 0 3h4'],
    quill:    ['M19.5 4.5c-5.5.8-10 4.8-12.5 11L5 19l3.5-2c6.2-2.5 10.2-7 11-12.5z', 'M11 13l-6 6'],
    close:    ['M6 6l12 12', 'M18 6L6 18'],
    back:     ['M15 5l-7 7 7 7', 'M8 12h11'],
    spark:    ['M12 2.5l2.2 6.8L21 11.5l-6.8 2.2L12 20.5l-2.2-6.8L3 11.5l6.8-2.2z'],
    lock:     ['M7 11V8a5 5 0 0 1 10 0v3', 'M5.5 11h13v9h-13z', 'M12 14.5v2.5'],
    hammer:   ['M14.5 5.5l4 4-2.2 2.2-4-4z', 'M13.5 9.5L5 18l1.5 1.5 8.5-8.5', 'M11 4.5l3.5 1'],
    gem:      ['M6 4h12l3 5-9 11-9-11z', 'M3 9h18', 'M12 20L8.5 9 12 4l3.5 5z'],
    flag:     ['M6 3v18', 'M6 4.5h11.5l-2.8 4 2.8 4H6'],
    sonar:    ['M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0', 'M7.8 7.8a6 6 0 0 1 8.4 0', 'M5 5a10 10 0 0 1 14 0', 'M16.2 16.2a6 6 0 0 1-8.4 0'],
    bomb:     ['M11 7a6.5 6.5 0 1 0 6.5 6.5A6.5 6.5 0 0 0 11 7z', 'M15.5 8.5l2.8-2.8', 'M18.5 3.5l1 2 2 1-2 1-1 2-1-2-2-1 2-1z'],
    heart:    ['M12 19.5s-7-4.4-7-9.6A4 4 0 0 1 12 7a4 4 0 0 1 7 2.9c0 5.2-7 9.6-7 9.6z'],
    gift:     ['M4 10h16v10H4z', 'M3 7h18v3H3z', 'M12 7v13', 'M12 7c-1.5-3-5-3-5-1s3.5 1 5 1c1.5 0 5 1 5-1s-3.5-2-5 1z'],
    chat:     ['M4 5.5h16v10H9l-4.5 3.5v-3.5H4z', 'M8.5 10.5h7'],
    stage:    ['M4 5h16v11H4z', 'M9 19h6', 'M12 16v3', 'M8 12l2.5-2.5 2 2 3-3.2L18 12'],
    leaf:     ['M5 19C5 11 11 5 19 5c0 8-6 14-14 14z', 'M5 19l9-9'],
    pressure: ['M12 4a8 8 0 1 0 8 8', 'M12 12l5-5', 'M12 4v2M4 12h2'],
    trophy:   ['M7 4h10v5a5 5 0 0 1-10 0V4z', 'M7 6H4v2a3 3 0 0 0 3 3', 'M17 6h3v2a3 3 0 0 1-3 3', 'M12 14v4M8.5 20h7'],
    check:    ['M5 12.5l4.5 4.5L19 7.5']
  };

  function mkSvg(name, cls) {
    var s = PD.createElementNS(SVG_NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none');
    s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '1.85');
    s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
    s.setAttribute('class', cls || 'we94-ico');
    s.setAttribute('aria-hidden', 'true');
    (SVG_PATHS[name] || SVG_PATHS.spark).forEach(function (d) {
      var p = PD.createElementNS(SVG_NS, 'path'); p.setAttribute('d', d); s.appendChild(p);
    });
    return s;
  }

  /* 哈迪斯星月角花 SVG */
  function addHadesCorners(box) {
    ['tl', 'tr', 'bl', 'br'].forEach(function (pos) {
      var s = PD.createElementNS(SVG_NS, 'svg');
      s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none');
      s.setAttribute('class', 'we94-orn ' + pos); s.setAttribute('aria-hidden', 'true');
      var p1 = PD.createElementNS(SVG_NS, 'path');
      p1.setAttribute('d', 'M2 16V4a2 2 0 0 1 2-2h12'); p1.setAttribute('stroke', 'currentColor'); p1.setAttribute('stroke-width', '1.6');
      var p2 = PD.createElementNS(SVG_NS, 'path');
      p2.setAttribute('d', 'M7 7l1.2 2.4L10.6 10.6 8.2 11.8 7 14.2 5.8 11.8 3.4 10.6 5.8 9.4z');
      p2.setAttribute('fill', 'currentColor');
      s.appendChild(p1); s.appendChild(p2);
      box.appendChild(s);
    });
  }

  /* 哈迪斯八角切角双层鎏金框工厂 */
  function mkFxCard(extraCls) {
    var outer = el('div', 'we94-fx' + (extraCls ? (' ' + extraCls) : ''));
    var inner = el('div', 'we94-fx-in');
    addHadesCorners(inner);
    outer.appendChild(inner);
    return { outer: outer, inner: inner };
  }

  function mkRibbon(code, title, icoName, cls) {
    var r = el('span', 'we94-ribbon' + (cls ? (' ' + cls) : ''));
    if (icoName) r.appendChild(mkSvg(icoName, 'we94-ico we94-ico-sm'));
    if (code) r.appendChild(el('span', 'k', code));
    r.appendChild(el('span', '', title));
    return r;
  }

  /* 镂空玻璃水印 SVG */
  function mkWm(name) {
    return mkSvg(name, 'we94-wm');
  }

  /* 带图标按钮助手 */
  function mkBtn(cls, icoName, label, onClick) {
    var b = el('button', 'we94-btn' + (cls ? (' ' + cls) : ''));
    b.type = 'button';
    if (icoName) b.appendChild(mkSvg(icoName, 'we94-ico we94-ico-sm'));
    if (label) b.appendChild(el('span', '', label));
    if (onClick) b.onclick = onClick;
    return b;
  }

  /* ==========================================================================
   * 2. Galgame 场地内景与骨干动态情景台词映射
   * ========================================================================== */
  var PLOT_ICON_KEY = {
    counter:      'plot_counter',
    alchemy_room: 'plot_alchemy',
    garden_pond:  'plot_garden',
    kitchen_spa:  'plot_kitchen',
    mine_shaft:   'plot_mine',
    servant_camp: 'plot_camp',
    arcane_vault: 'plot_vault',
    cat_wonder:   'plot_wonder',
    sky_port:     'plot_skyport'
  };

  var ING_ICON_KEY = {
    mint_dew:     'ing_mint_dew',
    frost_petal:  'ing_frost_petal',
    moon_grass:   'ing_moon_grass',
    spirit_fish:  'ing_spirit_fish',
    chili_powder: 'ing_chili_powder',
    ice_crystal:  'ing_ice_crystal',
    lizard_gem:   'ing_lizard_gem',
    ghost_tea:    'ing_ghost_tea',
    cat_fur:      'ing_cat_fur',
    star_gear:    'ing_star_gear',
    dragon_scale: 'ing_dragon_scale',
    abyss_core:   'ing_abyss_core'
  };

  var DISH_ICON_KEY = {
    d_cat_tea:      'ing_mint_dew',
    d_steam_fish:   'dish_fish',
    d_spicy_fish:   'dish_fish',
    d_moon_pudding: 'dish_pudding',
    d_ghost_tea:    'ing_ghost_tea',
    d_cat_soup:     'dish_bowl',
    d_dragon_roast: 'ing_dragon_scale',
    d_star_feast:   'dish_lantern'
  };

  var alchGradSeq = 0;
  function mkAlchBadge(iconKey, sizeCls) {
    var icons = getAlchIcons();
    var rec = (icons && icons[iconKey]) || (icons && icons.alc_potion);
    var wrap = el('div', 'we94-alch-badge' + (sizeCls ? (' ' + sizeCls) : ''));
    if (!rec || !Array.isArray(rec.d) || !rec.d.length) {
      wrap.appendChild(mkSvg('spark', 'we94-ico'));
      return wrap;
    }
    var c1 = rec.c1 || '#C9A45C', c2 = rec.c2 || '#7BA8EE';
    wrap.style.setProperty('--ic-bd', c1);
    wrap.style.setProperty('--ic-soft', c1 + '33');
    var sz = sizeCls === 'is-lg' ? 56 : (sizeCls === 'is-sm' ? 30 : 34);
    var svg = PD.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 512 512');
    svg.setAttribute('width', String(sz));
    svg.setAttribute('height', String(sz));
    svg.setAttribute('aria-hidden', 'true');
    var gid = 'we94ag_' + (++alchGradSeq);
    var defs = PD.createElementNS(SVG_NS, 'defs');
    var lg = PD.createElementNS(SVG_NS, 'linearGradient');
    lg.setAttribute('id', gid); lg.setAttribute('x1', '0%'); lg.setAttribute('y1', '0%'); lg.setAttribute('x2', '100%'); lg.setAttribute('y2', '100%');
    var st1 = PD.createElementNS(SVG_NS, 'stop'); st1.setAttribute('offset', '0%'); st1.setAttribute('stop-color', c1);
    var st2 = PD.createElementNS(SVG_NS, 'stop'); st2.setAttribute('offset', '100%'); st2.setAttribute('stop-color', c2);
    lg.appendChild(st1); lg.appendChild(st2); defs.appendChild(lg); svg.appendChild(defs);
    rec.d.forEach(function (dp) {
      var p = PD.createElementNS(SVG_NS, 'path');
      p.setAttribute('d', dp);
      p.setAttribute('fill', 'url(#' + gid + ')');
      svg.appendChild(p);
    });
    wrap.appendChild(svg);
    return wrap;
  }

  var STAFF_META = {
    silv:    { sprite: 'estate_sprite_silv',    col: 'linear-gradient(95deg,#2F6FD0,#5E8AE6)', en: 'ARCHITECT' },
    chili:   { sprite: 'estate_sprite_chili',   col: 'linear-gradient(95deg,#C83E46,#DE7A36)', en: 'ALCHEMIST' },
    nuorong: { sprite: 'estate_sprite_nuorong', col: 'linear-gradient(95deg,#8E64DC,#D46DA2)', en: 'HOSTESS' },
    linfeng: { sprite: 'estate_sprite_linfeng', col: 'linear-gradient(95deg,#288C6C,#3C72B8)', en: 'GUARDIAN' }
  };

  var VALID_MOODS = ['neutral', 'happy', 'shy', 'smug', 'surprised', 'serious', 'thinking', 'angry', 'tired', 'welcome', 'work', 'night'];
  var MOOD_LABELS = {
    neutral: '从容', happy: '欣喜', shy: '害羞', smug: '得意', surprised: '惊讶',
    serious: '专注', thinking: '思索', angry: '炸毛', tired: '微倦', welcome: '迎客', work: '忙碌', night: '星夜柔光'
  };

  var STAFF_LINES = {
    silv: {
      day: [
        '“领主大人早安。今日浮空岛的魔导承重阵读数很稳，我已经把各块地契与扩建蓝图按收益排好序了。”',
        '“织女族最看重工期与资金节奏——扩建可以交给我按昼夜自动施工，您急用时再花精力亲自督工提速就好。”',
        '“蓝警署那边最近总盯着高魔压领地，记得让花圃与护卫队保持好治安，别给稽查员留借口。”'
      ],
      night: [
        '“星夜风凉，我把今日白天的账册都誊写好了。今晚的客流看着不错，等打烊时再一起核对净盈吧。”',
        '“等我们把空岛升到更高阶，不止能多出整片新地标，每日能调度的行动力也会宽裕许多呢。”'
      ]
    },
    chili: {
      day: [
        '“嘿嘿，领主大人可算来坩埚室啦！挑两三份素材丢进来——只要数值之和凑出质数，保准让你见识红龙火候的结晶异变！”',
        '“常规蓝瓶哪够赚大钱？同系共鸣熬出来的结晶奇珍，万象街那些挑剔女巫可都是抢着加价收的！”',
        '“放心放心，这次坩埚外圈焊了双层防爆铜箍，就算加北方金辣椒粉也不会把屋顶掀翻……大概吧！”'
      ],
      night: [
        '“星夜炼金最出极品！炉火正旺，领主大人要不要趁着打烊前再开一釜高价魔药摆上柜台？”',
        '“刚才有位古堡来的夜客专门问起咱们的结晶珍品呢，看来我的丹道手艺在南城已经传开啦。”'
      ]
    },
    nuorong: {
      day: [
        '“欢迎回来喵嗷～刚泡好的薄荷花茶和星光布丁已经摆在温泉露台啦，猫头泉眼今天也冒着暖呼呼的白气呢！”',
        '“领主大人今天想看今日市价表吗？趁着某道药膳溢价暴涨的时候多做几份上架，打烊时柜台会叮当作响哦喵嗷～”',
        '“小猫灯学徒们刚才在柜台擦瓶子擦得闪闪发亮，夸夸它们的话，它们会干得更起劲的喵嗷！”'
      ],
      night: [
        '“星夜的露天温泉最受魔女姐姐们欢迎了喵嗷～热腾腾的药膳汤锅配冰镇果茶，客人们都舍不得走呢。”',
        '“领主大人忙碌了一整天辛苦啦，待会儿打烊以后，猫专门给您留了一份温热的灵鱼夜宵喵嗷～”'
      ]
    },
    linfeng: {
      day: [
        '“矿井通道已核检完毕。首格由我先探路绝不会塌方，遇到可疑晶格记得插旗或启动声呐——安全绳随时备着。”',
        '“斯巴达护卫的铁律是稳中求胜：矿包塞满高纯矿晶后见好就收，100% 完整带回才是真正的赢家。”',
        '“领地魔压一高，暗市流民和深渊短工就会蠢蠢欲动。交给我来盯防，绝不会让宵小坏了庭院秩序。”'
      ],
      night: [
        '“星夜时分异界矿脉的灵光更活跃，稀有矿晶的掉率比白天高出不少——如果还有余力，值得下井走一趟。”',
        '“夜巡灯已经点亮了。不管领地扩张到哪一步，空岛的城垛与矿洞都由我替您守着。”'
      ]
    }
  };

  /* ==========================================================================
   * 3. 轻量魔法粒子 Canvas 引擎（仅高档启用，尺寸封顶 <= 960x760，30fps，关闭或切中/低档自动停帧清显存）
   * ========================================================================== */
  var partCanvas = null, partRaf = 0, particles = [];
  function stopParticles() {
    if (partRaf) { cancelAnimationFrame(partRaf); partRaf = 0; }
    if (partCanvas) {
      try { partCanvas.width = 0; partCanvas.height = 0; partCanvas.style.display = 'none'; } catch (e) {}
    }
  }
  function startParticles() {
    if (!partCanvas) return;
    if (!UI.open || wm94GetFx() !== 'high') { stopParticles(); return; }
    cancelAnimationFrame(partRaf); partRaf = 0;
    partCanvas.style.display = 'block';
    var ctx = partCanvas.getContext('2d');
    if (!ctx) return;

    function resize() {
      if (!partCanvas || !overlayEl) return;
      var r = overlayEl.getBoundingClientRect();
      partCanvas.width = Math.min(960, Math.max(260, Math.round(r.width)));
      partCanvas.height = Math.min(760, Math.max(260, Math.round(r.height)));
    }
    resize();

    var cnt = (partCanvas.width < 760) ? 10 : 18;
    particles = [];
    for (var i = 0; i < cnt; i++) {
      var rnd = Math.random();
      particles.push({
        x: Math.random() * partCanvas.width,
        y: Math.random() * partCanvas.height,
        r: rnd < 0.24 ? (4 + Math.random() * 3.5) : (rnd < 0.42 ? (3 + Math.random() * 2.5) : (1.2 + Math.random() * 2.0)),
        vx: (Math.random() - 0.5) * 0.52,
        vy: rnd < 0.24 ? (0.36 + Math.random() * 0.42) : (-0.22 - Math.random() * 0.36),
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.032,
        phase: Math.random() * Math.PI * 2,
        kind: rnd < 0.24 ? 'petal' : (rnd < 0.42 ? 'star' : 'dust')
      });
    }

    var lastTs = 0;
    function tick(ts) {
      partRaf = 0;
      if (!UI.open || !partCanvas || wm94GetFx() !== 'high') { stopParticles(); return; }
      if (PD && PD.hidden) { partRaf = requestAnimationFrame(tick); return; }
      if (ts && lastTs && (ts - lastTs) < 33) { partRaf = requestAnimationFrame(tick); return; }
      lastTs = ts || 0;
      var w = partCanvas.width, h = partCanvas.height;
      ctx.clearRect(0, 0, w, h);
      var isNight = rootEl && rootEl.getAttribute('data-tod') === '星夜';

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx + Math.sin(p.phase) * 0.18;
        p.y += p.vy;
        p.rot += p.vrot;
        p.phase += 0.038;
        if (p.y < -14) { p.y = h + 12; p.x = Math.random() * w; }
        if (p.y > h + 14) { p.y = -12; p.x = Math.random() * w; }
        if (p.x < -14) p.x = w + 12;
        if (p.x > w + 14) p.x = -12;
        var al = 0.28 + 0.38 * (0.5 + 0.5 * Math.sin(p.phase * 1.4));

        if (p.kind === 'petal' && !isNight) {
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.fillStyle = 'rgba(244,186,208,' + al.toFixed(2) + ')';
          ctx.beginPath();
          ctx.moveTo(0, -p.r * 0.6);
          ctx.bezierCurveTo(p.r, -p.r, p.r * 1.1, p.r * 0.4, 0, p.r * 0.75);
          ctx.bezierCurveTo(-p.r * 1.1, p.r * 0.4, -p.r, -p.r, 0, -p.r * 0.6);
          ctx.fill(); ctx.restore();
        } else if (p.kind === 'star') {
          ctx.save(); ctx.translate(p.x, p.y);
          ctx.fillStyle = isNight ? ('rgba(244,224,158,' + (al * 0.95).toFixed(2) + ')') : ('rgba(218,176,82,' + (al * 0.85).toFixed(2) + ')');
          var r = p.r;
          ctx.beginPath();
          ctx.moveTo(0, -r * 1.4); ctx.quadraticCurveTo(0, 0, r * 1.4, 0);
          ctx.quadraticCurveTo(0, 0, 0, r * 1.4); ctx.quadraticCurveTo(0, 0, -r * 1.4, 0);
          ctx.quadraticCurveTo(0, 0, 0, -r * 1.4);
          ctx.fill(); ctx.restore();
        } else {
          ctx.fillStyle = isNight ? ('rgba(142,202,255,' + (al * 0.88).toFixed(2) + ')') : ('rgba(232,192,102,' + (al * 0.78).toFixed(2) + ')');
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        }
      }
      partRaf = requestAnimationFrame(tick);
    }
    partRaf = requestAnimationFrame(tick);
  }

  /* ==========================================================================
   * 4. MVU 状态持久化、LLM 全局通道（无缝复用小手机主/副 API）与隐形记忆桥
   * ========================================================================== */
  var PREVIEW_KEY = 'wm94_estate_preview_v3';
  var ESTATE_INJECT_ID = 'wm94-estate-digest';
  var liveScope = { type: 'message', message_id: 'latest' };

  function isInTavern() {
    try { return !!(HOST.SillyTavern || typeof getVariables === 'function' || HOST.TavernHelper); } catch (e) { return false; }
  }

  function readLiveStat() {
    function ok(sd) { return sd && typeof sd === 'object' && sd.经济与资产; }
    try {
      var gv = typeof getVariables === 'function' ? getVariables
        : (HOST.TavernHelper && typeof HOST.TavernHelper.getVariables === 'function' ? HOST.TavernHelper.getVariables : null);
      if (gv) {
        var v = gv({ type: 'message', message_id: 'latest' });
        if (v && ok(v.stat_data)) { liveScope = { type: 'message', message_id: 'latest' }; return v.stat_data; }
      }
    } catch (e) {}
    try {
      var ctx = HOST.SillyTavern && HOST.SillyTavern.getContext && HOST.SillyTavern.getContext();
      if (ctx && Array.isArray(ctx.chat)) {
        for (var k = ctx.chat.length - 1; k >= 0; k--) {
          var m = ctx.chat[k]; if (!m) continue;
          var vs = m.variables, vv = Array.isArray(vs) ? (vs[m.swipe_id || 0] || vs[vs.length - 1]) : vs;
          if (vv && ok(vv.stat_data)) { liveScope = { type: 'message', message_id: k }; return vv.stat_data; }
        }
      }
    } catch (e) {}
    return null;
  }

  function makeDemoStat() {
    try {
      var raw = localStorage.getItem(PREVIEW_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && p.经济与资产) return p;
      }
    } catch (e) {}
    return {
      世界与环境: { 日期: '1994年夏 · 第1日', 时段: '午后', 天气: '晴朗微风' },
      地图与探索: { 当前地标ID: 'nut_villa', 当前场所: '坚果别墅区·社区航道' },
      玩家: { 姓名: '林晚晴', 魔力上限_公仑: 2500, 血脉与体质: { 血脉支系: '普通人类血脉' } },
      经济与资产: {
        现金_元: 8800, 魔女金条_400盎司: 0, 女巫金条_100盎司: 0, 负债_元: 0,
        经营与工坊: {
          已解锁配方: ['标准蓝瓶魔力药剂', '急救治愈魔药', '冰薄荷解暑茶'],
          据点列表: { '坚果别墅实验角': { 类别: '工坊', 等级: 1 } },
          待领经营收益: { 累计天数: 0, 待领现金_元: 0, 待领素材: {} }
        }
      },
      物品与材料: { 魔药与素材: { '薄荷露': 3, '凝霜花瓣': 3, '月见草': 2 } },
      角色关系: {}
    };
  }
  var demoStat = makeDemoStat();

  function getStat() { return readLiveStat() || demoStat; }

  function syncEstateDigestInject(sd, y) {
    try {
      var inj = typeof injectPrompts === 'function' ? injectPrompts : (HOST.TavernHelper && HOST.TavernHelper.injectPrompts);
      var uninj = typeof uninjectPrompts === 'function' ? uninjectPrompts : (HOST.TavernHelper && HOST.TavernHelper.uninjectPrompts);
      if (typeof uninj === 'function') { try { uninj([ESTATE_INJECT_ID]); } catch (e0) {} }
      if (typeof inj !== 'function' || !y) return;
      var stg = ENG.getStageObj(DATA, y.阶段 || 1);
      var talks = [];
      (DATA.staff || []).forEach(function (s) {
        var st = y.骨干 && y.骨干[s.id];
        if (st && Array.isArray(st.chatLog) && st.chatLog.length) {
          var last = st.chatLog[st.chatLog.length - 1];
          talks.push(s.name + '(羁绊Lv.' + (st.bond || 1) + ')最近聊过：' + String(last.text || '').slice(0, 70));
        }
      });
      var content = [
        '【1994空岛庭院·后台轻记忆备忘（仅供主线自然呼应，勿主动刷出游戏术语）】',
        '- 领地近况：' + stg.name + '（' + (y.星级 || 1) + '星 · 经营第' + (y.天 || 1) + '日 · 魔压' + (y.魔压 || 0) + ' · 治安' + (y.治安整洁 || 74) + '）',
        talks.length ? ('- 近期骨干私聊印象：' + talks.slice(0, 3).join('；')) : ''
      ].filter(Boolean).join('\n');
      inj([{ id: ESTATE_INJECT_ID, position: 'in_chat', depth: 1, role: 'system', should_scan: true, content: content }]);
    } catch (e) {}
  }

  function persistChange(mutator, okMsg) {
    var upd = typeof updateVariablesWith === 'function' ? updateVariablesWith
      : (HOST.TavernHelper && typeof HOST.TavernHelper.updateVariablesWith === 'function' ? HOST.TavernHelper.updateVariablesWith : null);
    if (upd && readLiveStat()) {
      Promise.resolve(upd(function (vars) {
        if (vars && vars.stat_data) {
          mutator(vars.stat_data);
          if (HOST.WM94_AUTO_CALC && typeof HOST.WM94_AUTO_CALC.normalizeStatData === 'function') {
            HOST.WM94_AUTO_CALC.normalizeStatData(vars.stat_data);
          }
          var y0 = vars.stat_data.经济与资产 && vars.stat_data.经济与资产.经营与工坊 && vars.stat_data.经济与资产.经营与工坊.空岛庭院;
          if (y0) syncEstateDigestInject(vars.stat_data, y0);
        }
        return vars;
      }, liveScope)).then(function () {
        if (okMsg) showToast(okMsg);
        render();
      }).catch(function (err) {
        showToast('同步失败：' + (err && err.message ? err.message : String(err)));
      });
    } else {
      mutator(demoStat);
      try { localStorage.setItem(PREVIEW_KEY, JSON.stringify(demoStat)); } catch (e) {}
      if (okMsg) showToast(okMsg);
      render();
    }
  }

  function describeEstateAi() {
    try {
      if (HOST.__wm94Terminal && typeof HOST.__wm94Terminal.describeApi === 'function') {
        return HOST.__wm94Terminal.describeApi();
      }
    } catch (e) {}
    var hasGen = typeof generateRaw === 'function' || !!(HOST.TavernHelper && typeof HOST.TavernHelper.generateRaw === 'function');
    return {
      isSub: false,
      badge: hasGen ? '酒馆主 API' : '离线演练',
      detail: hasGen ? '直连酒馆助手 generateRaw（可在小手机右上角配置独立副 API）' : '本地离线预览模拟响应'
    };
  }

  function runEstateAi(opts) {
    opts = opts || {};
    try {
      if (HOST.__wm94Terminal && typeof HOST.__wm94Terminal.runAi === 'function') {
        return HOST.__wm94Terminal.runAi(opts);
      }
    } catch (e) {}
    var genRawFn = typeof generateRaw === 'function' ? generateRaw
      : (HOST.TavernHelper && typeof HOST.TavernHelper.generateRaw === 'function' ? HOST.TavernHelper.generateRaw : null);
    if (!genRawFn && !isInTavern()) {
      return new Promise(function (resolve) {
        setTimeout(function () {
          resolve(typeof opts.previewFallback === 'function' ? opts.previewFallback() : '[mood:happy] 空岛一切运转顺利，南城微风正好。');
        }, 380);
      });
    }
    if (!genRawFn) return Promise.reject(new Error('未检测到酒馆助手 generateRaw 接口，请确认已启用酒馆助手'));
    var genId = 'wm94-estate-' + Date.now() + '-' + Math.floor(Math.random() * 9999);
    var genCfg = {
      generation_id: genId,
      should_silence: true,
      should_stream: false,
      max_chat_history: 0,
      ordered_prompts: [
        { role: 'system', content: String(opts.system || '') },
        { role: 'user', content: String(opts.user || '') }
      ]
    };
    var timeoutMs = opts.timeoutMs || 38000;
    return new Promise(function (resolve, reject) {
      var done = false;
      var timer = setTimeout(function () {
        if (done) return; done = true;
        reject(new Error('大模型响应超时，已切回本地响应'));
      }, timeoutMs);
      Promise.resolve(genRawFn(genCfg)).then(function (txt) {
        if (done) return; done = true; clearTimeout(timer);
        resolve(typeof txt === 'string' ? txt : String(txt || ''));
      }).catch(function (err) {
        if (done) return; done = true; clearTimeout(timer);
        reject(err);
      });
    });
  }

  function readMainExcerpt() {
    try {
      if (HOST.__wm94Terminal && typeof HOST.__wm94Terminal.readStoryExcerpt === 'function') {
        return String(HOST.__wm94Terminal.readStoryExcerpt() || '').slice(0, 420);
      }
    } catch (e) {}
    return '';
  }

  function parseMoodTag(rawTxt, fallbackMood) {
    var txt = String(rawTxt || '').trim();
    var mood = fallbackMood || 'neutral';
    var m = txt.match(/\[mood\s*[:：]\s*([a-z_]+)\]/i);
    if (m) {
      var cand = m[1].toLowerCase();
      if (VALID_MOODS.indexOf(cand) !== -1) mood = cand;
      txt = txt.replace(m[0], '').trim();
    }
    return { mood: mood, text: txt || '……' };
  }

  function sendToChat(text, toastMsg) {
    try {
      var ta = PD.getElementById('send_textarea'), btn = PD.getElementById('send_but');
      if (ta) {
        ta.value = text;
        ta.dispatchEvent(new Event('input', { bubbles: true }));
        if (btn) btn.click();
        showToast(toastMsg || '已发送至正文');
        close();
        return;
      }
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        Promise.resolve(navigator.clipboard.writeText(text)).catch(function () {});
        showToast((toastMsg || '内容已生成并复制') + '（离线预览）');
        return;
      }
    } catch (e2) {}
    showToast((toastMsg || '内容已生成') + '（离线预览）');
  }

  function resolveStageImg(stageNum, tod) {
    var st = ENG.getStageObj(DATA, stageNum);
    var key = tod === '星夜' ? st.nightAsset : st.dayAsset;
    if (MEDIA.estate && MEDIA.estate[key]) return MEDIA.estate[key];
    return (MEDIA.locs && MEDIA.locs[st.fallbackLoc]) || '';
  }

  function resolveSpotBg(plotId, stageNum, tod) {
    var pl = (DATA.plots || []).filter(function (p) { return p.id === plotId; })[0];
    var key = pl && pl.spotBg;
    if (key && MEDIA.estate && MEDIA.estate[key]) return MEDIA.estate[key];
    if (MEDIA.estate && MEDIA.estate.estate_spot_sanctum && (plotId === 'servant_camp' || plotId === 'arcane_vault' || plotId === 'cat_wonder' || plotId === 'sky_port')) {
      return MEDIA.estate.estate_spot_sanctum;
    }
    return resolveStageImg(stageNum, tod);
  }

  function resolvePlotPos(pl, stageNum, tod) {
    var sp = pl && pl.stagePos && pl.stagePos[String(stageNum)];
    if (sp) {
      var pair = tod === '星夜' ? (sp.night || sp.day) : (sp.day || sp.night);
      if (Array.isArray(pair) && pair.length === 2) return pair;
    }
    return [pl.x || 50, pl.y || 50];
  }

  function resolveStaffImg(staffObj) {
    if (!staffObj) return '';
    if (MEDIA.estate && MEDIA.estate[staffObj.asset]) return MEDIA.estate[staffObj.asset];
    return (MEDIA.portraits && MEDIA.portraits[staffObj.fallbackPortrait]) || '';
  }

  function resolveStaffSprite(staffId, mood) {
    var meta = STAFF_META[staffId];
    var m = mood && VALID_MOODS.indexOf(mood) !== -1 ? mood : 'neutral';
    if (MEDIA.estate) {
      if (m !== 'neutral' && MEDIA.estate['estate_sprite_' + staffId + '_' + m]) return MEDIA.estate['estate_sprite_' + staffId + '_' + m];
      if (MEDIA.estate['estate_sprite_' + staffId + '_neutral']) return MEDIA.estate['estate_sprite_' + staffId + '_neutral'];
      if (meta && MEDIA.estate[meta.sprite]) return MEDIA.estate[meta.sprite];
    }
    var obj = (DATA.staff || []).filter(function (s) { return s.id === staffId; })[0];
    return resolveStaffImg(obj);
  }

  function el(tag, cls, txt) {
    var n = PD.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined && txt !== null) n.textContent = String(txt);
    return n;
  }
  function fmt(n) { return Math.round(Number(n) || 0).toLocaleString('zh-CN'); }

  function elemClass(elem) {
    if (elem === '草' || elem === '植') return 'is-elem-herb';
    if (elem === '冰' || elem === '水') return 'is-elem-ice';
    if (elem === '火' || elem === '辣') return 'is-elem-fire';
    if (elem === '星' || elem === '灵') return 'is-elem-star';
    return 'is-elem-ore';
  }

  var UI = {
    open: false,
    viewMode: 'panorama', /* 'panorama' | 'gal' */
    hidePins: false,
    galPlotId: 'counter',
    galStaffId: 'nuorong',
    galLineIdx: 0,
    galTalkMode: false,
    galHideBox: false,
    galTalkBusy: false,
    galDraft: '',
    tab: 'plots',
    selPlot: 'counter',
    alcPicked: [],
    alcLast: null,
    mineFloor: 1,
    mineFlagMode: false,
    giftOpen: '',
    billModal: null,
    billShownCount: 0,
    billTimer: 0,
    billAiNote: '',
    billAiBusy: false,
    loanModal: false,
    stageModal: false,
    directorModal: false,
    upgradeConfirm: null,   /* plotId */
    resultModal: null,      /* { kind, title, sub, iconKey, isHolo, isParch, staffId, staffQuote, badges:[], details:[], nextBtn } */
    inviteModal: null       /* staffId */
  };

  function enterGalStage(plotId, staffIdOverride, openTalk) {
    var pl = (DATA.plots || []).filter(function (p) { return p.id === plotId; })[0] || DATA.plots[0];
    UI.selPlot = pl.id;
    UI.galPlotId = pl.id;
    UI.galStaffId = staffIdOverride || pl.staffId || 'silv';
    UI.galLineIdx = 0;
    UI.galTalkMode = !!openTalk;
    UI.viewMode = 'gal';
  }

  var styleEl = null, overlayEl = null, rootEl = null, toastEl = null, toastTimer = 0, toastSeq = 0;
  var hudElRef = null, apPillRef = null, cashPillRef = null;
  function hideToast() {
    clearTimeout(toastTimer);
    toastTimer = 0;
    toastSeq++;
    if (toastEl) {
      toastEl.classList.remove('is-show');
      toastEl.style.display = 'none';
    }
  }
  function flashHudChip(chipEl) {
    if (!chipEl) return;
    chipEl.classList.remove('is-flash-err');
    try { void chipEl.offsetWidth; } catch (e) {}
    chipEl.classList.add('is-flash-err');
    setTimeout(function () { try { chipEl.classList.remove('is-flash-err'); } catch (e) {} }, 1650);
  }
  function classifyToastKind(msg, explicitKind) {
    if (explicitKind) return explicitKind;
    var s = String(msg || '');
    if (/不足|不够|缺少|暂空|无法|失败|踩中|塌方|尚未|请先|需先|至少|未解锁|不存在|满级|暂忙/.test(s)) return 'err';
    if (/✦|奇珍|升至|升阶|非常喜欢|赠你|恭喜|落成|竣工/.test(s)) return 'gold';
    if (/已到账|已切换|已偿还|已解锁|已发送|已展开|已调整|已颁布|已赠礼|已切入|成功|补齐|回满|已购入|购入|带走|撤离/.test(s)) return 'ok';
    return 'warn';
  }
  function showToast(msg, kind) {
    if (!toastEl || !msg) return;
    var k = classifyToastKind(msg, kind);
    var holdMs = (k === 'err' || k === 'warn') ? 3200 : 2500;
    var seq = ++toastSeq;
    clearTimeout(toastTimer);
    var iconMap = { err: '!', warn: '✦', ok: '✓', gold: '★', info: 'i' };
    toastEl.textContent = '';
    toastEl.className = 'we94-toast is-' + k;
    toastEl.style.setProperty('--toast-ms', holdMs + 'ms');
    toastEl.appendChild(el('span', 'we94-toast-ic', iconMap[k] || '✦'));
    toastEl.appendChild(el('span', 'we94-toast-tx', String(msg)));
    toastEl.appendChild(el('span', 'we94-toast-x', '×'));
    toastEl.appendChild(el('span', 'we94-toast-bar'));
    /* 电脑端弹在视野中下部（约 48% 高度、略偏操作侧 56%），手机端弹在下半操作抽屉上方（约 62% 高度），醒目直击视线且绝不遮挡角色立绘脸部！ */
    try {
      var vw = (overlayEl && overlayEl.clientWidth) || HOST.innerWidth || 1280;
      var vh = (overlayEl && overlayEl.clientHeight) || HOST.innerHeight || 800;
      var hudH = (hudElRef && hudElRef.offsetHeight) || 64;
      if (vw > 860) {
        toastEl.style.left = '56%';
        toastEl.style.top = Math.max(hudH + 90, Math.round(vh * 0.48)) + 'px';
      } else {
        toastEl.style.left = '50%';
        toastEl.style.top = Math.max(hudH + 180, Math.round(vh * 0.62)) + 'px';
      }
    } catch (e) {
      toastEl.style.left = '50%';
      toastEl.style.top = '52%';
    }
    toastEl.style.display = 'flex';
    try { void toastEl.offsetWidth; } catch (e) {}
    toastEl.classList.add('is-show');
    if (k === 'err') {
      playEstateSfx('ui_click');
      var s = String(msg);
      if (/行动力|\bAP\b/i.test(s)) flashHudChip(apPillRef);
      if (/现金|元|贷款|负债/.test(s)) flashHudChip(cashPillRef);
    } else if (k === 'gold') {
      playEstateSfx('cast_holy');
    }
    toastTimer = setTimeout(function () {
      if (seq !== toastSeq) return;
      hideToast();
    }, holdMs);
  }

  function syncViewport() {
    if (!overlayEl) return;
    try {
      var vv = HOST.visualViewport;
      if (vv && vv.height > 200) {
        overlayEl.style.top = Math.round(vv.offsetTop || 0) + 'px';
        overlayEl.style.left = Math.round(vv.offsetLeft || 0) + 'px';
        overlayEl.style.width = Math.round(vv.width) + 'px';
        overlayEl.style.height = Math.round(vv.height) + 'px';
      }
    } catch (e) {}
  }

  function mount() {
    if (!styleEl) {
      styleEl = PD.getElementById('wm94-estate-css') || PD.createElement('style');
      styleEl.id = 'wm94-estate-css';
      styleEl.textContent = CSS_TEXT;
      (PD.head || PD.documentElement).appendChild(styleEl);
    }
    if (!overlayEl) {
      overlayEl = PD.getElementById('wm94-estate-overlay') || PD.createElement('div');
      overlayEl.id = 'wm94-estate-overlay';
      overlayEl.setAttribute('role', 'dialog');
      overlayEl.setAttribute('aria-modal', 'true');
      overlayEl.setAttribute('aria-label', '1994空岛庭院');
      PD.body.appendChild(overlayEl);
    }
    if (!rootEl) {
      overlayEl.textContent = '';
      rootEl = el('div', 'we94-root');
      partCanvas = PD.createElement('canvas');
      partCanvas.className = 'we94-particles';
      partCanvas.setAttribute('aria-hidden', 'true');
      toastEl = el('div', 'we94-toast');
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.title = '点击立即关闭提示';
      toastEl.onclick = hideToast;
      overlayEl.appendChild(rootEl);
      overlayEl.appendChild(partCanvas);
      overlayEl.appendChild(toastEl);
    }
  }

  function open(initialTab) {
    mount();
    if (initialTab) UI.tab = initialTab;
    UI.open = true;
    overlayEl.classList.add('is-open');
    var lv = wm94GetFx();
    overlayEl.setAttribute('data-wm94-fx', lv);
    if (rootEl) rootEl.setAttribute('data-wm94-fx', lv);
    syncViewport();
    render();
    startParticles();
    try { var sd0 = getStat(), y0 = ENG.ensureYardState(sd0, DATA); syncEstateBgm(y0.时段); } catch (e) {}
  }

  function close() {
    UI.open = false;
    hideToast();
    clearInterval(UI.billTimer);
    stopParticles();
    try { var a = getAudioBus(); if (a) a.stopBgm(); } catch (e) {}
    if (overlayEl) overlayEl.classList.remove('is-open');
  }

  function onKeyDown(ev) {
    if (UI.open && ev.key === 'Escape') {
      if (toastEl && toastEl.classList.contains('is-show')) { hideToast(); return; }
      if (UI.resultModal) { UI.resultModal = null; render(); return; }
      if (UI.upgradeConfirm) { UI.upgradeConfirm = null; render(); return; }
      if (UI.inviteModal) { UI.inviteModal = null; render(); return; }
      if (UI.stageModal) { UI.stageModal = false; render(); return; }
      if (UI.directorModal) { UI.directorModal = false; render(); return; }
      if (UI.billModal) { UI.billModal = null; clearInterval(UI.billTimer); render(); return; }
      if (UI.loanModal) { UI.loanModal = false; render(); return; }
      if (UI.viewMode === 'gal') { UI.viewMode = 'panorama'; UI.galTalkMode = false; render(); return; }
      close();
    }
  }

  /* ==========================================================================
   * 4B. LLM 驱动功能：骨干深度谈心 & 全局导演动态事件 / 打烊评语
   * ========================================================================== */
  function sendStaffLlmTalk(staffId, userMsg) {
    var txt = String(userMsg || '').trim();
    if (!txt || UI.galTalkBusy) return;
    var sd = getStat();
    var y = ENG.ensureYardState(sd, DATA);
    var stf = (DATA.staff || []).filter(function (s) { return s.id === staffId; })[0];
    if (!stf) return;
    var stState = y.骨干[staffId] || { bond: 1, talkTurnsLeft: 0, chatLog: [] };
    if ((stState.talkTurnsLeft || 0) <= 0) {
      var stRes = null;
      persistChange(function (d) { stRes = ENG.startStaffTalkSession(d, DATA, staffId); }, '');
      if (!stRes || !stRes.ok) { showToast((stRes && stRes.msg) || '行动力不足'); return; }
    }
    UI.galTalkBusy = true;
    UI.galDraft = '';
    render();

    var stg = ENG.getStageObj(DATA, y.阶段 || 1);
    var plName = (sd.玩家 && sd.玩家.姓名) || '领主大人';
    var plBlood = (sd.玩家 && sd.玩家.血脉与体质 && sd.玩家.血脉与体质.血脉支系) || '人类魔女';
    var hist = (stState.chatLog || []).slice(-6).map(function (m) {
      return (m.role === 'player' ? plName : stf.name) + '：' + m.text;
    }).join('\n');
    var excerpt = readMainExcerpt();

    var sysPrompt = [
      '你正在《全民魔女1994》世界观的空岛庭院内扮演骨干角色「' + stf.name + '（' + stf.title + '）」。',
      '【角色人设】' + (stf.persona || stf.duty),
      '【当前实况】空岛规模：' + stg.name + '（第' + y.天 + '日·' + y.时段 + '，魔压' + y.魔压 + '/100，治安' + y.治安整洁 + '/100，现金' + fmt((sd.经济与资产 && sd.经济与资产.现金_元) || 0) + '元）；领主称呼：' + plName + '（血脉：' + plBlood + '）；当前羁绊等级 Lv.' + (stState.bond || 1) + '/10。',
      excerpt ? ('【主线最近一幕参考（自然了解即可，勿机械复述）】' + excerpt) : '',
      '【回复要求】',
      '1. 必须在回复最开头输出一个情绪标签，格式严格为 [mood:标签]，标签仅限：neutral, happy, shy, smug, surprised, serious, thinking, angry, tired, welcome, work, night。',
      '2. 紧接着用 1994 现代奇幻轻小说口吻写 2～4 句鲜活对白与微小神态动作（约 70～150 字），严格贴合角色性格与羁绊亲疏，严禁出现“AP/数值/系统”等出戏词。',
      stf.id === 'nuorong' ? '3. 糯绒是猫灯魔女，放松/开心/撒娇时自然带出原著双音节「喵嗷」。' : '3. 严禁给非猫灯血统角色添加猫娘口癖。'
    ].filter(Boolean).join('\n');

    var usrPrompt = (hist ? ('【刚才的谈心记录】\n' + hist + '\n\n') : '') + plName + ' 对你说：「' + txt + '」\n请以 ' + stf.name + ' 的身份直接回复：';

    var offlineReplies = {
      silv: '[mood:happy] “唔，' + plName + '能想到这一点真是帮大忙了。”丝缕合上黄铜圆规，唇角弯起一抹温和的弧度，“刚才我还担心高空阵纹的排期会太紧，既然你亲自来看过，那接下来的扩建蓝图我就按更宽裕的方案推进吧。”',
      chili: '[mood:smug] “哈，我就知道领主大人最懂行！”赤璃指尖一弹，小龙角映着炉火泛出暖红光泽，“刚才那炉结晶的火候正巧稳下来了，等你空了咱们再试一釜高阶配方，保准让万象街那群挑剔家伙看直眼！”',
      nuorong: '[mood:shy] “喵嗷～领主大人突然这么说，猫的耳朵都要发烫啦……”糯绒捧着温热的薄荷花茶小步凑近，毛茸茸的猫耳轻轻抖了抖，“今日温泉露台的风可舒服了，忙完这阵一定让猫给你端一碗热腾腾的灵鱼汤呀！”',
      linfeng: '[mood:serious] “了解，领主大人。”凛锋将矿灯轻放在石案边，翠眸里透着一贯的沉稳，耳尖却在听见关心时微不可察地泛起一丝红意，“护卫班组与矿井安全绳我都复核过了。只要你在岛上，这里绝不会出任何岔子。”'
    };

    runEstateAi({
      system: sysPrompt,
      user: usrPrompt,
      maxTokens: 360,
      previewFallback: function () { return offlineReplies[staffId] || offlineReplies.silv; }
    }).then(function (raw) {
      var parsed = parseMoodTag(raw, 'happy');
      var res = null;
      persistChange(function (d) {
        res = ENG.recordStaffTalkTurn(d, DATA, staffId, txt, parsed.text, parsed.mood);
      }, '');
      UI.galTalkBusy = false;
      UI.galPreviewMood = null;
      if (res && res.ok) {
        var extra = res.leveled ? (' ✦ 羁绊升至 Lv.' + res.bond + '！') : '';
        if (res.bonusGift) extra += ' 🎁 临别赠你【' + res.bonusGift + '】×1！';
        if (extra) showToast(stf.name + extra);
      }
      render();
    }).catch(function (err) {
      var parsed = parseMoodTag(offlineReplies[staffId] || offlineReplies.silv, 'neutral');
      persistChange(function (d) {
        ENG.recordStaffTalkTurn(d, DATA, staffId, txt, parsed.text, parsed.mood);
      }, '');
      UI.galTalkBusy = false;
      UI.galPreviewMood = null;
      showToast('回应暂忙，已切换为日常寒暄：' + ((err && err.message) || ''));
      render();
    });
  }

  function requestDirectorDayNote(bill, y) {
    if (!y || !y.llm导演) return;
    UI.billAiBusy = true;
    UI.billAiNote = '';
    render();
    var stg = ENG.getStageObj(DATA, y.阶段 || 1);
    var sys = '你是《全民魔女1994》南城空岛庭院的旁白与骨干群像导演。请根据今日打烊账单，写 1 段 50～90 字鲜活的 1994 现代魔女南城街坊传闻或四位骨干（丝缕/赤璃/糯绒/凛锋）之一打烊后的闲聊点评。纯文本，不要出现游戏术语。';
    var usr = '空岛：' + stg.name + ' 第' + bill.day + '日打烊。接待' + bill.guestCount + '客，总营收' + bill.grossRev + '元，净收益' + bill.netCash + '元，魔压' + bill.pressureAfter + '/100，治安' + bill.orderAfter + '/100。';
    runEstateAi({
      system: sys,
      user: usr,
      maxTokens: 180,
      timeoutMs: 22000,
      previewFallback: function () {
        return '打烊钟声落定，糯绒在露台挂起暖黄猫灯，赤璃正得意地炫耀今日高价脱手的结晶瓶，丝缕合上账簿笑道：「照这个势头，南城魔女周刊很快又要来约专访了。」';
      }
    }).then(function (txt) {
      UI.billAiBusy = false;
      UI.billAiNote = String(txt || '').trim().slice(0, 220);
      persistChange(function (d) {
        var yy = ENG.ensureYardState(d, DATA);
        yy.最近AI评语 = UI.billAiNote;
      }, '');
      render();
    }).catch(function () {
      UI.billAiBusy = false;
      render();
    });
  }

  function requestDirectorDynamicEvent(sd, y) {
    if (!y || !y.llm导演 || y.待处理事件) return;
    var stg = ENG.getStageObj(DATA, y.阶段 || 1);
    var excerpt = readMainExcerpt();
    var sys = [
      '你是《全民魔女1994》空岛庭院的全局动态事件导演。请结合领地现状，创作 1 则 1994 现代魔女世界观突发经营事件（严格输出纯 JSON，不要任何 Markdown 代码块或多余解释）。',
      'JSON 结构：{"title":"不超过14字标题","desc":"60~110字生动情景","choices":[{"label":"选项1描述（附简短倾向）","fx":{"cash":数字,"pressure":数字,"order":数字,"explore":数字},"result":"40~80字结果反馈"},{"label":"选项2描述","fx":{"cash":数字,"pressure":数字,"order":数字,"explore":数字},"result":"结果反馈"}]}',
      '数值范围：cash 在 -1200 到 +2800，pressure 在 -15 到 +14，order 在 -8 到 +10，explore 在 0 到 +12。'
    ].join('\n');
    var usr = '空岛：' + stg.name + '（第' + y.天 + '日，现金' + ((sd.经济与资产 && sd.经济与资产.现金_元) || 0) + '元，魔压' + y.魔压 + '/100，治安' + y.治安整洁 + '/100，探索' + y.探索度 + '）。' + (excerpt ? ('主线背景参考：' + excerpt) : '');
    runEstateAi({
      system: sys,
      user: usr,
      maxTokens: 480,
      timeoutMs: 26000,
      previewFallback: function () {
        return JSON.stringify({
          title: '梦花园魔药社团包场探访',
          desc: '几位背着扫帚与笔记簿的梦花园高年级女巫慕名飞上空岛，想观摩赤璃的丹道坩埚并顺道在猫咖开一场考前茶话会。',
          choices: [
            { label: '盛情接待并顺势推销特调魔药（+1,450元 · 治安+4 · 魔压+3）', fx: { cash: 1450, order: 4, pressure: 3, explore: 3 }, result: '学姐们一边撸猫一边扫空了半排柜台，临走还约定下周带同学再来！' },
            { label: '让丝缕与赤璃免费交流一次炼金心得（探索+9 · 治安+6 · 魔压-6）', fx: { cash: 0, order: 6, pressure: -6, explore: 9 }, result: '一场干货满满的沙龙让庭院在梦花园口碑大涨，还换来了几条实用异界线索！' }
          ]
        });
      }
    }).then(function (raw) {
      var s = String(raw || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
      var m = s.match(/\{[\s\S]*\}/);
      if (!m) return;
      var obj = JSON.parse(m[0]);
      persistChange(function (d) {
        var yy = ENG.ensureYardState(d, DATA);
        if (!yy.待处理事件) ENG.setDynamicEvent(d, DATA, obj);
      }, '');
    }).catch(function () {});
  }

  /* ==========================================================================
   * 5. 新手 4 步开荒引导条 + 右侧 6 大玩法面板
   * ========================================================================== */
  function renderGuideBar(drawer, sd, y) {
    var g = ENG.getGuideState(y, DATA);
    if (g.collapsed) return;
    var bar = el('div', 'we94-guide-bar');
    var top = el('div', 'we94-row');
    top.appendChild(el('strong', '', '✦ 丝缕的新手开荒指引（' + g.doneCount + '/' + g.total + '）'));
    var rBtns = el('div', 'we94-tags');
    if (g.allDone && !g.rewardClaimed) {
      rBtns.appendChild(mkBtn('is-sm is-gold', 'gift', '领开荒贺礼 +1,200元', function () {
        var res = null;
        persistChange(function (d) { res = ENG.claimGuideReward(d, DATA); }, '');
        if (res && res.ok) {
          UI.resultModal = {
            kind: 'guide',
            title: '丝缕的开荒贺礼已签收！',
            sub: '你已完全掌握空岛庭院的核心经营循环',
            iconKey: 'orn_scroll',
            isParch: true,
            staffId: 'silv',
            staffQuote: '「太棒了领主大人！接下来一边攒营收、建设与探索，一边留意顶栏的『空岛升阶』按钮，就能换上更宏伟的高阶空岛画卷与更多行动力哦！」',
            badges: ['现金 +1,200 元', '月见草 ×2', '火蜥蜴结晶 ×1', '探索度 +6']
          };
          render();
        }
      }));
    }
    rBtns.appendChild(mkBtn('is-sm', 'close', '收起', function () {
      persistChange(function (d) { ENG.ensureYardState(d, DATA).引导已收起 = true; }, '');
    }));
    top.appendChild(rBtns);
    bar.appendChild(top);

    var grid = el('div', 'we94-guide-steps');
    g.steps.forEach(function (st, idx) {
      var btn = el('button', 'we94-gstep' + (st.done ? ' is-done' : ''));
      btn.type = 'button'; btn.title = st.hint;
      btn.appendChild(el('span', 'we94-gstep-dot', st.done ? '✓' : String(idx + 1)));
      btn.appendChild(el('span', '', st.title));
      btn.onclick = function () {
        if (st.action === 'edict') UI.tab = 'edicts';
        else if (st.action === 'alchemy') UI.tab = 'alchemy';
        else if (st.action === 'plots') UI.tab = 'plots';
        else if (st.action === 'advance') { triggerCloseOrNight(y); return; }
        render();
      };
      grid.appendChild(btn);
    });
    bar.appendChild(grid);
    drawer.appendChild(bar);
  }

  function getBuildingSummary(y) {
    var jobs = y && y.在建工程 ? Object.keys(y.在建工程).map(function (k) { return y.在建工程[k]; }).filter(Boolean) : [];
    var nearDone = jobs.filter(function (j) { return ((j.totalWork || 1) - (j.progress || 0)) <= 1; });
    return { count: jobs.length, nearDone: nearDone.length, jobs: jobs };
  }

  function renderApDepletedBanner(drawer, y) {
    if ((y.行动力 || 0) > 0) return;
    var bInfo = getBuildingSummary(y);
    var isDay = y.时段 === '晴昼';
    var ban = el('div', 'we94-ap-banner');
    var tx = el('div', 'we94-ap-banner-tx');
    tx.appendChild(el('strong', '', '⚡ 本时段行动力已耗尽（0 AP）'));
    var sub = isDay
      ? '切入星夜即可回满 AP，并触发夜场特产与稀有掉落'
      : '立即打烊结账结算今日营收，次日晴昼回满 AP';
    if (bInfo.count > 0) {
      sub += '（还将推进 ' + bInfo.count + ' 处在建工地 +1 工时' + (bInfo.nearDone ? '，含即将竣工！' : '') + '）';
    }
    tx.appendChild(el('span', '', sub));
    ban.appendChild(tx);
    ban.appendChild(mkBtn('is-sm is-gold', isDay ? 'moon' : 'sun', isDay ? '立即切入星夜' : '立即打烊结账', function () {
      triggerCloseOrNight(y);
    }));
    drawer.appendChild(ban);
  }

  function renderRosterSummaryCard(body, y) {
    var c3 = mkFxCard();
    var c3Hd = el('div', 'we94-row');
    c3Hd.appendChild(mkRibbon('ROSTER', '驻岛骨干与今日营业速览', 'staff', 'is-sky'));
    var shelfItems = Array.isArray(y.今日货架) ? y.今日货架 : [];
    var potionCnt = shelfItems.filter(function (it) { return it && it.kind !== 'dish'; }).length;
    var dishCnt = shelfItems.filter(function (it) { return it && it.kind === 'dish'; }).length;
    var shBtn = mkBtn('is-sm ' + (shelfItems.length ? 'is-gold' : ''), 'coin', '货架 ' + shelfItems.length + ' 件（药' + potionCnt + '·膳' + dishCnt + '）', function () {
      playEstateSfx('ui_click'); UI.tab = 'kitchen'; render();
    });
    c3Hd.appendChild(shBtn);
    c3.inner.appendChild(c3Hd);
    var sg = el('div', 'we94-staff-mini-grid');
    (DATA.staff || []).forEach(function (stf) {
      var stState = (y.骨干 && y.骨干[stf.id]) || { bond: 1, mood: 'neutral', talkTurnsLeft: 0 };
      var pCfg = (DATA.plots || []).filter(function (pp) { return pp.staffId === stf.id; })[0] || DATA.plots[0];
      var mb = el('button', 'we94-staff-mini'); mb.type = 'button';
      var av = el('div', 'we94-staff-mini-av');
      var avSrc = resolveStaffSprite(stf.id, stState.mood || 'neutral');
      if (avSrc) { var im = PD.createElement('img'); im.src = avSrc; im.alt = stf.name; im.decoding = 'async'; av.appendChild(im); }
      mb.appendChild(av);
      var tx = el('div', 'we94-staff-mini-tx');
      tx.appendChild(el('strong', '', stf.name + ' · Lv.' + (stState.bond || 1)));
      tx.appendChild(el('span', '', (pCfg ? pCfg.name : stf.title) + (stState.talkTurnsLeft > 0 ? (' · 谈心余' + stState.talkTurnsLeft + '轮') : ' · 点击进舞台')));
      mb.appendChild(tx);
      mb.onclick = function () {
        playEstateSfx('ui_click');
        UI.selPlot = pCfg ? pCfg.id : UI.selPlot;
        enterGalStage(pCfg ? pCfg.id : UI.selPlot, stf.id, false);
        render();
      };
      sg.appendChild(mb);
    });
    c3.inner.appendChild(sg);
    var qAct = el('div', 'we94-tags'); qAct.style.marginTop = '4px';
    qAct.appendChild(mkBtn('is-sm is-gold', 'cauldron', '⚗ 炼金上架', function () { playEstateSfx('ui_click'); UI.tab = 'alchemy'; render(); }));
    qAct.appendChild(mkBtn('is-sm', 'tea', '🍵 货架/厨房', function () { playEstateSfx('ui_click'); UI.tab = 'kitchen'; render(); }));
    qAct.appendChild(mkBtn('is-sm', 'pickaxe', '⛏ 下井采矿', function () { playEstateSfx('ui_click'); UI.tab = 'mine'; render(); }));
    qAct.appendChild(mkBtn('is-sm is-pri', 'scroll', '📜 本周政令', function () { playEstateSfx('ui_click'); UI.tab = 'edicts'; render(); }));
    c3.inner.appendChild(qAct);
    body.appendChild(c3.outer);
  }

  function renderPlotsTab(body, sd, y) {
    var curCash = (sd.经济与资产 && sd.经济与资产.现金_元) || 0;
    var curAp = y.行动力 || 0;
    var cfg = (DATA.plots || []).filter(function (p) { return p.id === UI.selPlot; })[0] || DATA.plots[0];
    var st = y.场地[cfg.id] || { unlocked: false, lv: 0, spec: '' };
    var job = y.在建工程 && y.在建工程[cfg.id];
    var staffCfg = (DATA.staff || []).filter(function (s) { return s.id === cfg.staffId; })[0];

    var c1 = mkFxCard();
    var hd = el('div', 'we94-row');
    var hdL = el('div', 'we94-row'); hdL.style.gap = '8px';
    hdL.appendChild(mkAlchBadge(PLOT_ICON_KEY[cfg.id] || 'plot_counter', 'is-sm'));
    hdL.appendChild(mkRibbon('ESTATE', cfg.stageNames[y.阶段 - 1] || cfg.name, '', st.unlocked ? '' : 'is-rose'));
    hd.appendChild(hdL);
    hd.appendChild(el('span', 'we94-tag is-gold', st.unlocked ? ('Lv.' + st.lv + ' / ' + cfg.maxLv) : '未解锁'));
    c1.inner.appendChild(hd);
    c1.inner.appendChild(el('div', 'we94-muted', cfg.desc));

    if (staffCfg) {
      var stRow = el('div', 'we94-row');
      stRow.appendChild(el('span', 'we94-tag is-mint', '主理骨干 · ' + staffCfg.name + '（' + staffCfg.title + '）'));
      stRow.appendChild(mkBtn('is-sm is-gold', 'stage', UI.viewMode === 'gal' && UI.galPlotId === cfg.id ? '已在场地舞台' : '进入场地舞台', function () {
        enterGalStage(cfg.id, cfg.staffId, false); render();
      }));
      c1.inner.appendChild(stRow);
    }

    if (!st.unlocked) {
      var deed = y.分期地契[cfg.id] || { paidParts: 0, totalParts: cfg.deedParts || 1 };
      var partCost = ENG.getDeedPartPrice(y, DATA, cfg.id);
      var stageLocked = y.阶段 < cfg.unlockStage;
      c1.inner.appendChild(el('div', 'we94-muted', stageLocked
        ? ('🔒 需先在顶栏「空岛升阶」晋升至第 ' + cfg.unlockStage + ' 阶段后，才开放签购分期地契。')
        : ('分期地契进度：' + deed.paidParts + ' / ' + deed.totalParts + ' 期（每期 ' + fmt(partCost) + ' 元，赎清即刻落成！）')));
      var actD = el('div', 'we94-tags');
      if (stageLocked) {
        actD.appendChild(mkBtn('is-gold', 'trophy', '查看空岛升阶条件', function () { UI.stageModal = true; render(); }));
      } else {
        var deedShort = Math.max(0, partCost - curCash);
        if (deedShort > 0) {
          actD.appendChild(mkBtn('is-warn-act', 'coin', '现金差 ' + fmt(deedShort) + ' 元（需 ' + fmt(partCost) + ' 元）', function () {
            showToast('现金不足：本期地契需 ' + fmt(partCost) + ' 元，还差 ' + fmt(deedShort) + ' 元，可申办银行周转贷或打烊营收', 'err');
          }));
          actD.appendChild(mkBtn('is-sm is-gold', 'coin', '去银行周转贷', function () { UI.loanModal = true; render(); }));
        } else {
          actD.appendChild(mkBtn('is-gold', 'scroll', '支付本期地契（-' + fmt(partCost) + ' 元）', function () {
            var r = null;
            persistChange(function (d) { r = ENG.payDeedPart(d, DATA, cfg.id); }, '');
            if (r && r.ok) {
              UI.resultModal = {
                kind: 'deed',
                title: r.unlocked ? ('✦ 新场地落成：' + r.plotName) : ('📜 分期地契已签署（' + r.paidParts + '/' + r.totalParts + '期）'),
                sub: r.unlocked ? '云开雾散，全新魔导设施正式并入空岛版图！' : ('再付 ' + (r.totalParts - r.paidParts) + ' 期即可彻底赎清地契开业！'),
                iconKey: PLOT_ICON_KEY[cfg.id] || 'orn_scroll',
                isParch: true,
                staffId: 'silv',
                staffQuote: r.unlocked ? '「地契已盖完南城协会骑缝章！我已经通知负责骨干就位，随时可以开工营业啦。」' : '「分期回执我妥善归档进地契匣了，领主大人不用急，攒够营收再付下一期就好。」',
                badges: ['支出 -' + fmt(r.price) + ' 元', r.unlocked ? '正式解锁 Lv.1' : ('进度 ' + r.paidParts + '/' + r.totalParts)]
              };
              render();
            } else if (r) showToast(r.msg, 'err');
          }));
        }
      }
      c1.inner.appendChild(actD);
    } else {
      /* 在建工程进度条 & 督工加速 */
      if (job) {
        var progBox = el('div', 'we94-build-prog');
        var prTop = el('div', 'we94-row');
        prTop.appendChild(el('strong', '', '🏗 扩建施工中 → Lv.' + job.targetLv));
        prTop.appendChild(el('span', 'we94-tag is-gold', '工期进度 ' + job.progress + ' / ' + job.totalWork));
        progBox.appendChild(prTop);
        var pline = el('div', 'we94-pbar-line');
        var pfill = el('i'); pfill.style.width = Math.min(100, Math.round(job.progress / Math.max(1, job.totalWork) * 100)) + '%';
        pline.appendChild(pfill); progBox.appendChild(pline);
        progBox.appendChild(el('div', 'we94-muted', '每次「切入星夜」或「打烊进次日」自动推进 +1 工时；也可消耗 1 AP 亲自督工立即 +2 工时！'));
        if (curAp <= 0) {
          progBox.appendChild(mkBtn('is-warn-act is-sm', y.时段 === '晴昼' ? 'moon' : 'sun', '⚡ AP不足 · 点此' + (y.时段 === '晴昼' ? '切入星夜(+1工时并回满AP)' : '打烊结账(+1工时)'), function () {
            triggerCloseOrNight(y);
          }));
        } else {
          progBox.appendChild(mkBtn('is-pri is-sm', 'hammer', '亲自督工提速 +2 工时（-1 AP）', function () {
            var r = null;
            persistChange(function (d) { r = ENG.superviseBuild(d, DATA, cfg.id); }, '');
            if (r && r.ok && r.completed) {
              UI.resultModal = {
                kind: 'build_done',
                title: '✦ 扩建竣工：' + r.plotName + ' Lv.' + r.lv,
                sub: '亲自督工效率倍增，全新规模已正式启用！',
                iconKey: PLOT_ICON_KEY[cfg.id] || 'plot_counter',
                isParch: true,
                staffId: 'silv',
                staffQuote: r.needSpec ? '「恭喜升至 Lv.3！现在可以在场地卡下方为它定型一条专属专精路线啦！」' : '「阵纹验收全部合格！接下来每日产出与客流表现都会再上一个台阶。」',
                badges: ['Lv.' + r.oldLv + ' → Lv.' + r.lv, r.apBonus ? ('AP 上限 +' + r.apBonus) : '建设度 +1', r.needSpec ? '✦ 解锁 Lv.3 专精二选一' : '即刻生效']
              };
              render();
            } else if (r) showToast(r.msg, r.ok ? 'ok' : 'err');
          }));
        }
        c1.inner.appendChild(progBox);
      }

      var actRow = el('div', 'we94-tags');
      if (st.lv < cfg.maxLv && !job) {
        var upCost = ENG.getUpgradePrice(y, DATA, cfg.id);
        var needWork = ENG.getUpgradeWorkUnits(DATA, cfg.id, st.lv);
        var upShort = Math.max(0, upCost - curCash);
        actRow.appendChild(mkBtn(upShort > 0 ? 'is-warn-act' : 'is-pri', 'hammer',
          upShort > 0
            ? ('扩建需 ' + fmt(upCost) + '元（现金差 ' + fmt(upShort) + '元）')
            : ('扩建至 Lv.' + (st.lv + 1) + '（' + fmt(upCost) + '元 · ' + needWork + '工时）'),
          function () { UI.upgradeConfirm = cfg.id; render(); }));
      }
      var curShelfN = (y.今日货架 || []).length;
      if (cfg.id === 'alchemy_room') actRow.appendChild(mkBtn('', 'cauldron', '自由炼金', function () { UI.tab = 'alchemy'; render(); }));
      else if (cfg.id === 'kitchen_spa' || cfg.id === 'counter') actRow.appendChild(mkBtn('', 'tea', '货架与菜单' + (curShelfN ? ('（' + curShelfN + '件）') : ''), function () { UI.tab = 'kitchen'; render(); }));
      else if (cfg.id === 'mine_shaft') actRow.appendChild(mkBtn('', 'pickaxe', '下井扫雷', function () { UI.tab = 'mine'; render(); }));
      else if (cfg.id === 'servant_camp') actRow.appendChild(mkBtn('', 'flag', '编排仆从军', function () { UI.tab = 'staff'; render(); }));
      c1.inner.appendChild(actRow);

      if (st.lv >= 3 && cfg.specs) {
        c1.inner.appendChild(el('div', 'we94-muted', 'Lv.3 专精路线（可自由切换）：'));
        var spWrap = el('div', 'we94-grid-2');
        ['a', 'b'].forEach(function (bk) {
          var sp = cfg.specs[bk];
          var isOn = st.spec === sp.id;
          var sb = el('button', 'we94-glass is-elem-star' + (isOn ? ' is-on' : ''));
          sb.type = 'button';
          sb.appendChild(mkWm('spark'));
          sb.appendChild(el('strong', '', (isOn ? '已激活 · ' : '分支 · ') + sp.name));
          sb.appendChild(el('div', 'we94-muted', sp.desc));
          sb.onclick = function () {
            var r = null;
            persistChange(function (d) { r = ENG.choosePlotSpec(d, DATA, cfg.id, bk); }, '');
            if (r && r.ok) {
              UI.resultModal = {
                kind: 'spec',
                title: '✦ 专精定型：' + sp.name,
                sub: r.plotName + ' 已切换至专属经营流派',
                iconKey: PLOT_ICON_KEY[cfg.id] || 'orn_rose_circle',
                isParch: true,
                staffId: cfg.staffId || 'silv',
                staffQuote: '「' + sp.name + '的配套阵纹已切换就绪！效果即日起正式生效。」',
                badges: [sp.name, sp.desc]
              };
              render();
            }
          };
          spWrap.appendChild(sb);
        });
        c1.inner.appendChild(spWrap);
      }
    }
    body.appendChild(c1.outer);

    /* 本阶开放地块 + 高阶预告 */
    var curPlots = (DATA.plots || []).filter(function (p) { return p.unlockStage <= y.阶段; });
    var futPlots = (DATA.plots || []).filter(function (p) { return p.unlockStage > y.阶段; });

    var c2 = mkFxCard();
    c2.inner.appendChild(mkRibbon('ATLAS', '本阶空岛地块（' + curPlots.length + ' 处）', 'compass', 'is-gold'));
    var g2 = el('div', 'we94-grid-2');
    curPlots.forEach(function (p) {
      var ps = y.场地[p.id] || { unlocked: false, lv: 0 };
      var pj = y.在建工程 && y.在建工程[p.id];
      var dd = y.分期地契[p.id];
      var b = el('button', 'we94-glass ' + (ps.unlocked ? 'is-elem-ice' : 'is-elem-ore') + (UI.selPlot === p.id ? ' is-on' : ''));
      b.type = 'button';
      var r = el('div', 'we94-row');
      var rl = el('div', 'we94-row'); rl.style.gap = '7px';
      rl.appendChild(mkAlchBadge(PLOT_ICON_KEY[p.id] || 'plot_counter', 'is-sm'));
      rl.appendChild(el('strong', '', p.stageNames[y.阶段 - 1] || p.name));
      r.appendChild(rl);
      var tagTxt = pj ? ('施工 ' + pj.progress + '/' + pj.totalWork) : (ps.unlocked ? ('Lv.' + ps.lv) : (dd ? (dd.paidParts + '/' + dd.totalParts + '期') : '待赎'));
      r.appendChild(el('span', 'we94-tag ' + (pj ? 'is-gold' : (ps.unlocked ? 'is-mint' : '')), tagTxt));
      b.appendChild(r);
      b.onclick = function () { UI.selPlot = p.id; enterGalStage(p.id, p.staffId, false); render(); };
      g2.appendChild(b);
    });
    c2.inner.appendChild(g2);
    if (futPlots.length) {
      var fRow = el('div', 'we94-row'); fRow.style.marginTop = '6px';
      fRow.appendChild(el('span', 'we94-muted', '✨ 升阶后还将解锁 ' + futPlots.length + ' 处高阶奇观新地标（' + futPlots.map(function (x) { return x.name; }).join('、') + '）'));
      fRow.appendChild(mkBtn('is-sm is-gold', 'trophy', '看升阶蓝图', function () { UI.stageModal = true; render(); }));
      c2.inner.appendChild(fRow);
    }
    body.appendChild(c2.outer);

    renderRosterSummaryCard(body, y);
  }

  function renderAlchemyTab(body, sd, y) {
    var curCash = (sd.经济与资产 && sd.经济与资产.现金_元) || 0;
    var curAp = y.行动力 || 0;
    var c1 = mkFxCard();
    var hd = el('div', 'we94-row');
    hd.appendChild(mkRibbon('ALCHEMY', '自由数值炼金坩埚', 'cauldron', 'is-rose'));
    var unlockedCnt = (DATA.alchemyRecipes || []).filter(function (r) { return y.已解锁图鉴.indexOf(r.id) !== -1; }).length;
    hd.appendChild(el('span', 'we94-tag is-gold', '图鉴 ' + unlockedCnt + ' / ' + (DATA.alchemyRecipes || []).length));
    c1.inner.appendChild(hd);

    var ah = el('div', 'we94-alc-head');
    var rd = el('div', 'we94-roundel');
    rd.appendChild(el('div', 'we94-roundel-ring'));
    var rcore = el('div', 'we94-roundel-core');
    rcore.appendChild(mkAlchBadge('alc_cauldron', 'is-sm'));
    rd.appendChild(rcore);
    ah.appendChild(rd);
    var aInfo = el('div', ''); aInfo.style.cssText = 'display:flex;flex-direction:column;gap:5px;';
    aInfo.appendChild(el('div', 'we94-muted', '赤璃主理：投入 2～3 份素材自由配比！数值和为质数（11/13/17/19/23/29/31）或同系共鸣必触发「结晶异变」全息奇珍！'));
    aInfo.appendChild(mkBtn('is-sm', 'stage', '进入赤璃炼金室舞台', function () { enterGalStage('alchemy_room', 'chili', false); render(); }));
    ah.appendChild(aInfo);
    c1.inner.appendChild(ah);

    var slots = el('div', 'we94-slots');
    for (var si = 0; si < 3; si++) {
      (function (idx) {
        var iid = UI.alcPicked[idx];
        var ing = iid ? (DATA.ingredients || []).filter(function (x) { return x.id === iid; })[0] : null;
        var sl = el('button', 'we94-slot' + (ing ? ' is-filled' : ''));
        sl.type = 'button';
        if (ing) {
          var sTop = el('div', 'we94-row'); sTop.style.justifyContent = 'center'; sTop.style.gap = '5px';
          sTop.appendChild(mkAlchBadge(ING_ICON_KEY[ing.id] || 'alc_flask', 'is-sm'));
          sTop.appendChild(el('span', '', ing.name));
          sl.appendChild(sTop);
          sl.appendChild(el('div', 'we94-muted', '[' + ing.elem + ' · 值' + ing.val + '] 点撤回'));
          sl.onclick = function () { UI.alcPicked.splice(idx, 1); render(); };
        } else {
          sl.textContent = idx < 2 ? ('主材槽 0' + (idx + 1)) : '可选辅材槽';
        }
        slots.appendChild(sl);
      })(si);
    }
    c1.inner.appendChild(slots);

    var prev = ENG.previewAlchemy(DATA, UI.alcPicked);
    if (prev && prev.recipe) {
      var pvTxt = '数值和 ' + prev.sumVal + '（主系 ' + prev.topElem + '） → 【' + prev.recipe.name + '】' + (prev.isMutant ? (' · ✦ 触发 ' + prev.mutantReason + '（售价×1.65+）') : '');
      c1.inner.appendChild(el('div', prev.isMutant ? 'we94-mutant-banner' : 'we94-tag is-gold', pvTxt));
    }

    var brewNeedAp = UI.alcPicked.length >= 2 && curAp <= 0;
    var brewBtn = mkBtn(brewNeedAp ? 'is-warn-act' : 'is-pri', brewNeedAp ? (y.时段 === '晴昼' ? 'moon' : 'sun') : 'spark',
      UI.alcPicked.length < 2
        ? '请从下方仓库点选 2～3 份素材'
        : (brewNeedAp ? ('⚡ AP不足 · 点此' + (y.时段 === '晴昼' ? '切入星夜回满AP' : '打烊进次日回满AP')) : '开釜炼金并上架货架（-1 AP）'),
      function () {
        if (brewNeedAp) { triggerCloseOrNight(y); return; }
        var r = null;
        var copy = UI.alcPicked.slice();
        persistChange(function (d) { r = ENG.brewAlchemy(d, DATA, copy, true); }, '');
        if (r && r.ok) {
          UI.alcLast = r;
          UI.alcPicked = [];
          var badges = [r.grade + '魔药', '估值 ' + fmt(r.price) + ' 元 ×' + r.qty, '数值和 ' + r.sumVal];
          if (r.isMutant) badges.unshift('✦ ' + (r.mutantReason || '结晶异变'));
          if (r.isFirstUnlock) badges.push('📖 新解锁图鉴');
          if (r.savedThird) badges.push('赤璃省下第3辅材');
          if (r.bonusMatName) badges.push('额外赠 ' + r.bonusMatName);
          UI.resultModal = {
            kind: 'alchemy',
            title: r.name,
            sub: r.desc || '已自动陈列至临街魔导柜台货架，打烊时由过往魔女竞价选购！',
            iconKey: r.isMutant ? 'alc_round_potion' : 'alc_potion',
            isHolo: !!r.isMutant,
            isParch: !r.isMutant,
            staffId: 'chili',
            staffQuote: r.isMutant
              ? '「漂亮！！瞧这层龙焰折光——质数共鸣的结晶奇珍可不是随便哪家工坊都能炼出来的，今晚准保卖爆！」'
              : '「成色很稳，火候拿捏得刚刚好！下次试试把素材数值凑成质数，我给你催出结晶奇珍来！」',
            badges: badges,
            details: ['投入素材：' + (r.usedMats || []).join(' + '), '自动上架：已陈列至今日待售货架（保鲜 5 日）']
          };
          render();
        } else if (r) showToast(r.msg, 'err');
      });
    brewBtn.disabled = UI.alcPicked.length < 2;
    c1.inner.appendChild(brewBtn);
    body.appendChild(c1.outer);

    /* 仓库素材专属彩色 SVG 玻璃闪卡 */
    var c2 = mkFxCard();
    c2.inner.appendChild(mkRibbon('STOCK', '仓库炼金素材（专属矢量徽标 · 点击投入或直购）', 'leaf', 'is-mint'));
    var g2 = el('div', 'we94-grid-2');
    (DATA.ingredients || []).forEach(function (ing) {
      var cnt = y.庭院仓库[ing.id] || 0;
      var usedCnt = UI.alcPicked.filter(function (x) { return x === ing.id; }).length;
      var rem = cnt - usedCnt;
      var ch = el('div', 'we94-glass ' + elemClass(ing.elem));
      ch.style.cursor = 'default';
      var top = el('div', 'we94-row');
      var tl = el('div', 'we94-row'); tl.style.gap = '8px';
      tl.appendChild(mkAlchBadge(ING_ICON_KEY[ing.id] || 'alc_flask', 'is-sm'));
      var nmCol = el('div', ''); nmCol.style.cssText = 'display:flex;flex-direction:column;line-height:1.25;';
      nmCol.appendChild(el('strong', '', ing.name));
      nmCol.appendChild(el('span', 'we94-muted', ing.elem + '系 · 数值 ' + ing.val));
      tl.appendChild(nmCol);
      top.appendChild(tl);
      top.appendChild(el('span', 'we94-tag ' + (rem > 0 ? 'is-gold' : 'is-rose'), rem > 0 ? ('×' + rem) : '缺货'));
      ch.appendChild(top);
      var bot = el('div', 'we94-tags');
      var putB = mkBtn('is-sm is-pri', '', rem > 0 ? '投入釜中' : '库存为0', function () { UI.alcPicked.push(ing.id); render(); });
      putB.disabled = rem <= 0 || UI.alcPicked.length >= 3;
      var canBuy = curCash >= ing.buy;
      var buyB = mkBtn('is-sm ' + (!canBuy ? 'is-warn-act' : (rem <= 0 ? 'is-gold' : '')), '', canBuy ? ('补货 ' + ing.buy + '元') : ('差' + fmt(ing.buy - curCash) + '元·贷'), function () {
        if (!canBuy) { showToast('现金不足（补货需 ' + fmt(ing.buy) + ' 元），已打开银行周转贷', 'err'); UI.loanModal = true; render(); return; }
        var r = null; persistChange(function (d) { r = ENG.buyIngredient(d, DATA, ing.id, 1); }, '');
        if (r) showToast(r.msg, r.ok ? 'ok' : 'err');
      });
      bot.appendChild(putB); bot.appendChild(buyB);
      ch.appendChild(bot);
      g2.appendChild(ch);
    });
    c2.inner.appendChild(g2);
    body.appendChild(c2.outer);

    renderRosterSummaryCard(body, y);
  }

  function renderKitchenTab(body, sd, y) {
    var curCash = (sd.经济与资产 && sd.经济与资产.现金_元) || 0;
    var curAp = y.行动力 || 0;
    var rates = ENG.getMarketRates(DATA, y.天);
    var unlocked = !!(y.场地.kitchen_spa && y.场地.kitchen_spa.unlocked);

    var c1 = mkFxCard();
    var shH = el('div', 'we94-row');
    shH.appendChild(mkRibbon('SHELF', '今日待售货架（' + y.今日货架.length + ' 件）', 'coin', 'is-gold'));
    var wsB = mkBtn('is-sm is-gold', 'coin', '批给行商(72折)', function () {
      var r = null; persistChange(function (d) { r = ENG.wholesaleClearShelf(d, DATA); }, '');
      if (r && r.ok) {
        UI.resultModal = {
          kind: 'wholesale',
          title: '📦 行商清仓回款 +' + fmt(r.total) + ' 元',
          sub: '共打包交付 ' + r.count + ' 件魔药与药膳存货给南城行商',
          iconKey: 'plot_counter',
          isParch: true,
          staffId: 'nuorong',
          staffQuote: '「现钞当场清点完毕喵嗷！空出来的货架正好可以摆上今天最新鲜的热销新品！」',
          badges: ['即时回款 +' + fmt(r.total) + ' 元', '清仓 ' + r.count + ' 件']
        };
        render();
      } else if (r) showToast(r.msg);
    });
    wsB.disabled = !y.今日货架.length;
    shH.appendChild(wsB);
    c1.inner.appendChild(shH);
    if (!y.今日货架.length) {
      c1.inner.appendChild(el('div', 'we94-muted', '货架暂空——炼制魔药或下厨备餐上架后，打烊时由过往魔女高价抢购（空架仍保底茶水收入）。'));
    } else {
      var list = el('div', 'we94-tags');
      y.今日货架.forEach(function (it) {
        list.appendChild(el('span', 'we94-tag ' + (it.mutant ? 'is-gold' : ''), it.name + ' · ' + fmt(it.price) + '元'));
      });
      c1.inner.appendChild(list);
    }
    body.appendChild(c1.outer);

    var c2 = mkFxCard();
    var kh = el('div', 'we94-row');
    kh.appendChild(mkRibbon('CAFE', '温泉药膳猫咖（糯绒主理）', 'tea', 'is-mint'));
    kh.appendChild(mkBtn('is-sm', 'stage', '温泉舞台', function () { enterGalStage('kitchen_spa', 'nuorong', false); render(); }));
    c2.inner.appendChild(kh);
    if (!unlocked) {
      c2.inner.appendChild(el('div', 'we94-muted', '尚未解锁「温泉药膳猫咖」，先前往场地赎回分期地契即可开业下厨。'));
      c2.inner.appendChild(mkBtn('is-gold', 'scroll', '前往赎回猫咖地契', function () { UI.selPlot = 'kitchen_spa'; UI.tab = 'plots'; render(); }));
    } else {
      c2.inner.appendChild(el('div', 'we94-muted', '每日南城市价实时波动，优先烹饪高溢价药膳收益翻倍！'));
      var g2 = el('div', 'we94-grid-2');
      (DATA.dishes || []).forEach(function (d) {
        var rt = rates[d.id] || 1;
        var reqMap = d.req || {};
        var missList = [];
        var missCost = 0;
        var reqRow = el('div', 'we94-req-list');
        Object.keys(reqMap).forEach(function (rid) {
          var ig = (DATA.ingredients || []).filter(function (x) { return x.id === rid; })[0];
          var have = y.庭院仓库[rid] || 0;
          var need = reqMap[rid];
          var ok = have >= need;
          if (!ok) {
            var diff = need - have;
            missList.push({ id: rid, name: ig ? ig.name : rid, diff: diff, unit: ig ? (ig.buy || 0) : 0 });
            missCost += diff * (ig ? (ig.buy || 0) : 0);
          }
          reqRow.appendChild(el('span', 'we94-req-chip ' + (ok ? 'is-ok' : 'is-miss'), (ok ? '✓ ' : '缺 ') + (ig ? ig.name : rid) + ' ' + have + '/' + need));
        });
        var ch = el('div', 'we94-glass ' + (rt >= 1.15 ? 'is-elem-ore' : 'is-elem-herb'));
        ch.style.cursor = 'default';
        var r = el('div', 'we94-row');
        var rl = el('div', 'we94-row'); rl.style.gap = '7px';
        rl.appendChild(mkAlchBadge(DISH_ICON_KEY[d.id] || 'dish_bowl', 'is-sm'));
        rl.appendChild(el('strong', '', d.name));
        r.appendChild(rl);
        r.appendChild(el('span', 'we94-tag ' + (rt >= 1.15 ? 'is-gold' : (rt <= 0.90 ? 'is-rose' : '')), Math.round(rt * 100) + '%行情'));
        ch.appendChild(r);
        ch.appendChild(el('div', 'we94-muted', '估值 ' + fmt(Math.round(d.price * rt)) + ' 元'));
        ch.appendChild(reqRow);

        var actBox = el('div', 'we94-tags');
        if (missList.length) {
          var canAffordMiss = curCash >= missCost;
          actBox.appendChild(mkBtn('is-sm ' + (canAffordMiss ? 'is-gold' : 'is-warn-act'), 'coin',
            canAffordMiss ? ('一键补齐缺料 (-' + fmt(missCost) + '元)') : ('缺料差 ' + fmt(missCost - curCash) + '元 · 去贷款'),
            function () {
              if (!canAffordMiss) { showToast('补齐食材需 ' + fmt(missCost) + ' 元，现金不足，已打开周转贷', 'err'); UI.loanModal = true; render(); return; }
              var failMsg = '';
              persistChange(function (st) {
                missList.forEach(function (mi) {
                  if (failMsg) return;
                  var br = ENG.buyIngredient(st, DATA, mi.id, mi.diff);
                  if (!br || !br.ok) failMsg = (br && br.msg) || '补货失败';
                });
              }, '');
              if (failMsg) showToast(failMsg, 'err');
              else showToast('已一键补齐【' + d.name + '】所需食材（-' + fmt(missCost) + ' 元），现在可以直接下厨啦！', 'ok');
            }));
          actBox.appendChild(mkBtn('is-sm', '', '缺食材', function () {
            showToast('缺少食材：' + missList.map(function (m) { return m.name + '×' + m.diff; }).join('、') + '，点左侧「一键补齐缺料」即可直接买齐！', 'err');
          }));
        } else if (curAp <= 0) {
          actBox.appendChild(mkBtn('is-sm is-warn-act', y.时段 === '晴昼' ? 'moon' : 'sun', '⚡ AP不足 · 点此切时段', function () {
            triggerCloseOrNight(y);
          }));
        } else {
          actBox.appendChild(mkBtn('is-sm is-pri', 'spark', '烹饪上架 (-1AP)', function () {
            var res = null; persistChange(function (st) { res = ENG.cookDish(st, DATA, d.id); }, '');
            if (res && res.ok) {
              var badges = [res.tag, '今日行情 ×' + res.rate.toFixed(2), '定价 ' + fmt(res.price) + ' 元', '保鲜 ' + res.fresh + ' 日'];
              if (res.isHot) badges.unshift('🔥 今日抢手溢价');
              if (res.isFirstUnlock) badges.push('📖 新解锁菜谱');
              UI.resultModal = {
                kind: 'dish',
                title: '🍜 药膳出锅：' + res.name,
                sub: res.desc || '香气四溢，已摆上温泉猫咖的热门今日菜单！',
                iconKey: DISH_ICON_KEY[d.id] || 'dish_bowl',
                isHolo: !!res.isHot,
                isParch: !res.isHot,
                staffId: 'nuorong',
                staffQuote: res.isHot
                  ? '「喵嗷～正好撞上今天南城大热门口味！这道端出去肯定被温泉客人们抢着点单哒！」'
                  : '「热气腾腾刚出锅喵嗷～猫已经给它撒上星辉薄荷叶摆盘好啦！」',
                badges: badges,
                details: ['消耗食材：' + (res.usedMats || []).join(' + ')]
              };
              render();
            } else if (res) showToast(res.msg, 'err');
          }));
        }
        ch.appendChild(actBox);
        g2.appendChild(ch);
      });
      c2.inner.appendChild(g2);
    }
    body.appendChild(c2.outer);

    renderRosterSummaryCard(body, y);
  }

  function renderMineTab(body, sd, y) {
    var unlocked = !!(y.场地.mine_shaft && y.场地.mine_shaft.unlocked);
    var c1 = mkFxCard();
    var mh = el('div', 'we94-row');
    mh.appendChild(mkRibbon('RIFT MINE', '异界折叠矿洞 · 扫雷挖矿', 'pickaxe', 'is-mine'));
    mh.appendChild(mkBtn('is-sm', 'stage', '矿洞舞台', function () { enterGalStage('mine_shaft', 'linfeng', false); render(); }));
    c1.inner.appendChild(mh);

    if (!unlocked) {
      c1.inner.appendChild(el('div', 'we94-muted', '尚未解锁「异界折叠矿井口」，先去场地赎清分期地契即可由凛锋带队下井挖矿。'));
      c1.inner.appendChild(mkBtn('is-gold', 'scroll', '前往赎回矿井地契', function () { UI.selPlot = 'mine_shaft'; UI.tab = 'plots'; render(); }));
      body.appendChild(c1.outer);
      return;
    }

    var m = y.矿洞状态;
    if (!m || !m.active) {
      if (m && m.lastMsg) c1.inner.appendChild(el('div', 'we94-tag is-mint', m.lastMsg));
      c1.inner.appendChild(el('div', 'we94-muted', '凛锋带队下井（星夜稀有矿晶掉率额外 +8%！首格绝对安全，踩雷亦有 55%～85% 保底收获）：'));
      var fg = el('div', 'we94-grid-2');
      (DATA.mineFloors || []).forEach(function (fl) {
        var locked = y.阶段 < fl.reqStage;
        var b = el('button', 'we94-glass is-elem-ice' + (UI.mineFloor === fl.floor ? ' is-on' : ''));
        b.type = 'button'; b.disabled = locked;
        b.appendChild(mkWm('gem'));
        var r = el('div', 'we94-row');
        r.appendChild(el('strong', '', '第' + fl.floor + '层 · ' + fl.name));
        r.appendChild(el('span', 'we94-tag ' + (locked ? 'is-rose' : 'is-gold'), locked ? ('需' + fl.reqStage + '阶') : (fl.size + '×' + fl.size)));
        b.appendChild(r);
        b.appendChild(el('div', 'we94-muted', '塌方×' + fl.mines + ' · 清层赏金 ' + fl.bonusCash + '元'));
        b.onclick = function () { UI.mineFloor = fl.floor; render(); };
        fg.appendChild(b);
      });
      c1.inner.appendChild(fg);
      if ((y.行动力 || 0) <= 0) {
        c1.inner.appendChild(mkBtn('is-warn-act', y.时段 === '晴昼' ? 'moon' : 'sun', '⚡ AP不足 · 点此' + (y.时段 === '晴昼' ? '切入星夜回满AP' : '打烊进次日回满AP'), function () {
          triggerCloseOrNight(y);
        }));
      } else {
        c1.inner.appendChild(mkBtn('is-pri', 'pickaxe', '进入第 ' + UI.mineFloor + ' 层开挖（-1 AP）', function () {
          var res = null; persistChange(function (d) { res = ENG.startMineRun(d, DATA, UI.mineFloor); }, '');
          if (res && !res.ok) showToast(res.msg, 'err');
        }));
      }
      body.appendChild(c1.outer);
      return;
    }

    var info = el('div', 'we94-tags');
    info.appendChild(el('span', 'we94-tag is-gold', m.name));
    info.appendChild(el('span', 'we94-tag', '安全格 ' + m.clearedSafe + '/' + m.safeTotal));
    info.appendChild(el('span', 'we94-tag is-mint', '已挖现金 +' + fmt(m.bagCash)));
    info.appendChild(el('span', 'we94-tag', '安全绳 ×' + (m.ropesLeft || 0)));
    c1.inner.appendChild(info);
    if (m.lastMsg) c1.inner.appendChild(el('div', 'we94-muted', m.lastMsg));

    var tools = el('div', 'we94-tags');
    tools.appendChild(mkBtn('is-sm ' + (UI.mineFlagMode ? 'is-gold' : 'is-pri'), UI.mineFlagMode ? 'flag' : 'pickaxe', UI.mineFlagMode ? '当前：插旗标记' : '当前：点击挖掘', function () {
      UI.mineFlagMode = !UI.mineFlagMode; render();
    }));
    var sonarB = mkBtn('is-sm is-gold', 'sonar', '声呐探测(' + (m.sonarLeft || 0) + ')', function () {
      var res = null; persistChange(function (d) { res = ENG.useSonarProbe(d, DATA); }, '');
      if (res && !res.ok) showToast(res.msg);
    });
    sonarB.disabled = (m.sonarLeft || 0) <= 0;
    tools.appendChild(sonarB);
    tools.appendChild(mkBtn('is-sm', 'check', '安全撤离带走100%', function () {
      var res = null; persistChange(function (d) { res = ENG.retreatMineRun(d, DATA); }, '');
      if (res) showToast(res.msg);
    }));
    c1.inner.appendChild(tools);

    var board = el('div', 'we94-mine-board');
    board.style.gridTemplateColumns = 'repeat(' + m.size + ', minmax(0, 1fr))';
    m.cells.forEach(function (c) {
      var cls = 'we94-cell';
      var cb = el('button', cls);
      cb.type = 'button';
      cb.disabled = c.revealed;
      if (c.revealed) {
        cb.className += c.isMine ? ' is-mine' : (c.loot ? ' is-open is-loot' : ' is-open');
        if (c.isMine) cb.appendChild(mkSvg('bomb', 'we94-ico'));
        else if (c.loot) cb.appendChild(mkSvg('gem', 'we94-ico'));
        else cb.textContent = c.adj > 0 ? String(c.adj) : '·';
      } else if (c.flagged) {
        cb.className += ' is-flag';
        cb.appendChild(mkSvg('flag', 'we94-ico'));
      }
      cb.onclick = function () {
        var res = null;
        persistChange(function (d) {
          res = UI.mineFlagMode ? ENG.flagMineCell(d, DATA, c.idx) : ENG.revealMineCell(d, DATA, c.idx);
        }, '');
        if (res && res.msg && !UI.mineFlagMode) showToast(res.msg);
      };
      cb.oncontextmenu = function (ev) {
        ev.preventDefault();
        persistChange(function (d) { ENG.flagMineCell(d, DATA, c.idx); }, '');
      };
      board.appendChild(cb);
    });
    c1.inner.appendChild(board);
    body.appendChild(c1.outer);
  }

  function renderStaffTab(body, sd, y) {
    (DATA.staff || []).forEach(function (s) {
      var st = y.骨干[s.id] || { bond: 1, xp: 0, talkTurnsLeft: 0 };
      var inMain = !!(sd.角色关系 && sd.角色关系[s.name]);
      var fc = mkFxCard();
      var sg = el('div', 'we94-staff-grid');

      var pic = el('div', 'we94-staff-pic');
      pic.title = '点击邀请 ' + s.name + ' 登上左侧 Galgame 舞台';
      var src = resolveStaffImg(s);
      if (src) { var im = PD.createElement('img'); im.src = src; im.alt = s.name; pic.appendChild(im); }
      pic.onclick = function () {
        var targetPlot = (DATA.plots || []).filter(function (p) { return p.staffId === s.id; })[0];
        enterGalStage(targetPlot ? targetPlot.id : 'counter', s.id, false);
        render();
      };
      sg.appendChild(pic);

      var r = el('div', ''); r.style.cssText = 'display:flex;flex-direction:column;gap:5px;min-width:0;';
      var top = el('div', 'we94-row');
      top.appendChild(el('strong', 'we94-sec-ttl', s.name + ' · ' + s.title));
      top.appendChild(el('span', 'we94-tag is-gold', '羁绊 Lv.' + st.bond + '/10'));
      r.appendChild(top);
      r.appendChild(el('div', 'we94-muted', s.quote));

      var ms = el('div', 'we94-tags');
      ['3', '5', '7', '9'].forEach(function (lv) {
        var mObj = s.milestones && s.milestones[lv];
        if (!mObj) return;
        var on = st.bond >= Number(lv);
        ms.appendChild(el('span', 'we94-tag ' + (on ? 'is-mint' : ''), (on ? '✓ ' : 'Lv' + lv + ' ') + mObj.name));
      });
      r.appendChild(ms);

      var acts = el('div', 'we94-tags');
      var talkNeedAp = (st.talkTurnsLeft || 0) <= 0 && (y.行动力 || 0) <= 0;
      acts.appendChild(mkBtn('is-sm ' + (talkNeedAp ? 'is-warn-act' : 'is-pri'), 'chat',
        st.talkTurnsLeft > 0 ? ('继续谈心(余' + st.talkTurnsLeft + '轮)') : (talkNeedAp ? '⚡ AP不足 · 切时段恢复' : '闲坐谈心(-1AP)'),
        function () {
          if (talkNeedAp) { triggerCloseOrNight(y); return; }
          var targetPlot = (DATA.plots || []).filter(function (p) { return p.staffId === s.id; })[0];
          enterGalStage(targetPlot ? targetPlot.id : 'counter', s.id, true);
          if ((st.talkTurnsLeft || 0) <= 0) {
            var res = null;
            persistChange(function (d) { res = ENG.startStaffTalkSession(d, DATA, s.id); }, '');
            if (res && !res.ok) showToast(res.msg, 'err');
          } else {
            render();
          }
        }));
      acts.appendChild(mkBtn('is-sm is-gold', 'gift', '赠礼(' + s.favGift + ')', function () {
        UI.giftOpen = (UI.giftOpen === s.id ? '' : s.id); render();
      }));
      acts.appendChild(mkBtn('is-sm', 'quill', inMain ? '已入正文·再召见' : '✦ 邀入正文', function () {
        UI.inviteModal = s.id; render();
      }));
      r.appendChild(acts);

      if (UI.giftOpen === s.id) {
        var gRow = el('div', 'we94-tags');
        var owned = (DATA.ingredients || []).filter(function (ig) { return (y.庭院仓库[ig.id] || 0) > 0; }).sort(function (a, b) {
          var af = a.name === s.favGift ? 1 : 0;
          var bf = b.name === s.favGift ? 1 : 0;
          return bf - af;
        });
        if (!owned.length) {
          gRow.appendChild(el('span', 'we94-muted', '仓库暂无可赠素材（可去炼金页补货 ' + s.favGift + '）'));
          gRow.appendChild(mkBtn('is-sm is-gold', 'cauldron', '去炼金页补货', function () { UI.tab = 'alchemy'; render(); }));
        }
        owned.forEach(function (ig) {
          var isFav = ig.name === s.favGift;
          gRow.appendChild(mkBtn('is-sm ' + (isFav ? 'is-gold' : ''), isFav ? 'heart' : '', (isFav ? '♥ 最爱 · ' : '') + ig.name + '×' + y.庭院仓库[ig.id], function () {
            var res = null; persistChange(function (d) { res = ENG.giftStaff(d, DATA, s.id, ig.id); }, '');
            if (res && res.ok) { UI.giftOpen = ''; showToast(res.isFav ? (s.name + ' 非常喜欢！羁绊 Lv.' + res.bond) : ('已赠礼，羁绊 Lv.' + res.bond), res.isFav ? 'gold' : 'ok'); }
            else if (res) showToast(res.msg, 'err');
          }));
        });
        r.appendChild(gRow);
      }
      sg.appendChild(r);
      fc.inner.appendChild(sg);
      body.appendChild(fc.outer);
    });

    /* 五大原著仆从军编队 */
    var svC = mkFxCard();
    svC.inner.appendChild(mkRibbon('CREW', '五大原著仆从军编队', 'shield', 'is-gold'));
    var campOpen = !!(y.场地.servant_camp && y.场地.servant_camp.unlocked);
    if (!campOpen) {
      svC.inner.appendChild(el('div', 'we94-muted', '升至 II 阶并赎回「仆从军与技工营」地契后即可扩编五大仆从军班组（织女工程班 ≥2 队还可加快全岛施工速度！）。'));
    }
    (DATA.servants || []).forEach(function (sv) {
      var cnt = y.仆从编队[sv.id] || 0;
      var row = el('div', 'we94-glass ' + (sv.pressureDelta > 0 ? 'is-elem-fire' : 'is-elem-herb'));
      row.style.cursor = 'default';
      row.appendChild(mkWm('shield'));
      var top = el('div', 'we94-row');
      top.appendChild(el('strong', '', sv.name + '（' + cnt + '/' + sv.maxCount + ' 队）'));
      top.appendChild(el('span', 'we94-tag ' + (sv.pressureDelta > 0 ? 'is-rose' : 'is-mint'), '产+' + sv.revBonus + ' / 薪-' + sv.dailyWage + ' / 魔压' + (sv.pressureDelta >= 0 ? '+' : '') + sv.pressureDelta));
      row.appendChild(top);
      row.appendChild(el('div', 'we94-muted', sv.desc));
      var bs = el('div', 'we94-tags');
      var curCashS = (sd.经济与资产 && sd.经济与资产.现金_元) || 0;
      var hireShort = Math.max(0, (sv.hireCost || 0) - curCashS);
      var hb = mkBtn('is-sm ' + (campOpen && cnt < sv.maxCount && hireShort > 0 ? 'is-warn-act' : 'is-pri'), '',
        (!campOpen ? '需解锁技工营' : (cnt >= sv.maxCount ? '已满编' : (hireShort > 0 ? ('差' + fmt(hireShort) + '元·贷') : ('+招募(-' + sv.hireCost + '元)')))) ,
        function () {
          if (hireShort > 0) { showToast('招募需 ' + fmt(sv.hireCost) + ' 元，还差 ' + fmt(hireShort) + ' 元，已打开周转贷', 'err'); UI.loanModal = true; render(); return; }
          var r = null; persistChange(function (d) { r = ENG.hireServant(d, DATA, sv.id); }, '');
          if (r && !r.ok) showToast(r.msg, 'err');
        });
      hb.disabled = !campOpen || cnt >= sv.maxCount;
      var db = mkBtn('is-sm', '', '-遣散', function () { persistChange(function (d) { ENG.dismissServant(d, DATA, sv.id); }, '已调整编队'); });
      db.disabled = cnt <= 0;
      bs.appendChild(hb); bs.appendChild(db);
      row.appendChild(bs);
      svC.inner.appendChild(row);
    });
    body.appendChild(svC.outer);
  }

  function renderEdictsTab(body, sd, y) {
    var ed = y.本周政令 ? (DATA.edicts || []).filter(function (e) { return e.id === y.本周政令; })[0] : null;
    var sp = ENG.getStageProgress(y, DATA);
    var aiInfo = describeEstateAi();

    var c0 = mkFxCard();
    c0.inner.appendChild(mkRibbon('CHRONICLE', '动态剧情演绎 & 时间流转设置', 'spark', 'is-gold'));
    c0.inner.appendChild(el('div', 'we94-muted', '自动沿用小手机已设频道与当前对话频道，可随时切换空岛动态演绎与独立时钟。'));
    var ctrl = el('div', 'we94-tags');
    ctrl.appendChild(mkBtn('is-sm ' + (y.llm导演 ? 'is-pri' : ''), 'spark', y.llm导演 ? '动态剧情演绎：开' : '动态剧情演绎：关', function () {
      persistChange(function (d) { ENG.toggleLlmDirector(d, DATA); }, '已切换领地动态演绎');
    }));
    ctrl.appendChild(mkBtn('is-sm ' + (y.同步主线时间 ? 'is-gold' : ''), 'sun', y.同步主线时间 ? '同步主线日期：开' : '空岛独立时钟（推荐）', function () {
      persistChange(function (d) { ENG.toggleSyncMainTime(d, DATA); }, '已切换主线时钟联动');
    }));
    ctrl.appendChild(mkBtn('is-sm', 'compass', '重开新手引导', function () {
      persistChange(function (d) { ENG.ensureYardState(d, DATA).引导已收起 = false; }, '已展开丝缕开荒引导');
    }));
    if (HOST.__wm94Terminal && typeof HOST.__wm94Terminal.openSettings === 'function') {
      ctrl.appendChild(mkBtn('is-sm', 'scroll', '配置副 API', function () {
        close(); HOST.__wm94Terminal.openSettings('estate');
      }));
    }
    c0.inner.appendChild(ctrl);
    body.appendChild(c0.outer);

    var c1 = mkFxCard();
    c1.inner.appendChild(mkRibbon('EDICT', '本周魔女风向政令 & 奇观律令', 'scroll', 'is-gold'));
    c1.inner.appendChild(el('div', 'we94-tag is-gold', ed ? ('生效中：' + ed.name + ' — ' + ed.desc) : '本周尚未选定风向政令'));
    if (y.核心律令.length) {
      var wt = el('div', 'we94-tags');
      y.核心律令.forEach(function (wid) {
        var w = (DATA.wonderLaws || []).filter(function (x) { return x.id === wid; })[0];
        if (w) wt.appendChild(el('span', 'we94-tag is-mint', '奇观律令 · ' + w.name));
      });
      c1.inner.appendChild(wt);
    } else {
      c1.inner.appendChild(el('div', 'we94-muted', '升阶或满 28 天协会考核，自动融合永久生效的核心奇观律令。'));
    }
    body.appendChild(c1.outer);

    var c2 = mkFxCard();
    var h2 = el('div', 'we94-row');
    h2.appendChild(mkRibbon('STAGE', '空岛升阶 & 协会考核', 'trophy', ''));
    h2.appendChild(mkBtn('is-sm is-gold', 'island', '打开升阶路线图', function () { UI.stageModal = true; render(); }));
    c2.inner.appendChild(h2);
    if (sp.nextStageObj && sp.metrics) {
      c2.inner.appendChild(el('div', 'we94-muted', '下一阶：' + sp.nextStageObj.name + '（AP 上限 → ' + sp.nextStageObj.baseAp + '）'));
      var tgs = el('div', 'we94-tags');
      tgs.appendChild(el('span', 'we94-tag ' + (sp.metrics.rev.ok ? 'is-mint' : ''), '累计营收 ' + fmt(sp.metrics.rev.cur) + '/' + fmt(sp.metrics.rev.req)));
      tgs.appendChild(el('span', 'we94-tag ' + (sp.metrics.build.ok ? 'is-mint' : ''), '建设度 ' + sp.metrics.build.cur + '/' + sp.metrics.build.req));
      tgs.appendChild(el('span', 'we94-tag ' + (sp.metrics.order.ok ? 'is-mint' : ''), '治安 ' + sp.metrics.order.cur + '/' + sp.metrics.order.req));
      tgs.appendChild(el('span', 'we94-tag ' + (sp.metrics.explore.ok ? 'is-mint' : ''), '探索 ' + sp.metrics.explore.cur + '/' + sp.metrics.explore.req));
      c2.inner.appendChild(tgs);
    } else {
      c2.inner.appendChild(el('div', 'we94-tag is-gold', '✦ 已达成 IV 阶 200 公顷传奇盛景空岛！'));
    }
    c2.inner.appendChild(mkBtn('is-sm ' + (y.悠闲模式 ? 'is-gold' : ''), '', y.悠闲模式 ? '悠闲考核模式：开' : '标准协会考核：开', function () {
      persistChange(function (d) { ENG.toggleCasualMode(d, DATA); }, '已切换考核压力模式');
    }));
    body.appendChild(c2.outer);

    var c3 = mkFxCard();
    c3.inner.appendChild(mkRibbon('CHRONICLE', '庭院经营流水日志', 'quill', 'is-mint'));
    (y.日志 || []).slice(0, 14).forEach(function (ln) {
      c3.inner.appendChild(el('div', 'we94-muted', ln));
    });
    body.appendChild(c3.outer);
  }

  /* ==========================================================================
   * 6. 仪式感弹窗全家桶（扩建确认 / 闪卡特写 / 4阶空岛升阶图 / 邀入正文 / 打烊 / 政令 / 事件）
   * ========================================================================== */
  function renderModals(sd, y) {
    /* M1. 建筑扩建确认弹窗（前后对比 + 亲自督工 vs 随昼夜施工） */
    if (UI.upgradeConfirm) {
      var pid = UI.upgradeConfirm;
      var cfg = (DATA.plots || []).filter(function (p) { return p.id === pid; })[0];
      var st = cfg && y.场地[pid];
      if (cfg && st && st.unlocked && st.lv < cfg.maxLv) {
        var upCost = ENG.getUpgradePrice(y, DATA, pid);
        var needWork = ENG.getUpgradeWorkUnits(DATA, pid, st.lv);
        var dispNm = (cfg.stageNames && cfg.stageNames[y.阶段 - 1]) || cfg.name;
        var bg = el('div', 'we94-modal-bg');
        bg.onclick = function (ev) { if (ev.target === bg) { UI.upgradeConfirm = null; render(); } };
        var sh = mkFxCard('we94-modal-shell');
        sh.inner.appendChild(mkRibbon('UPGRADE', '场地扩建立项确认', 'hammer', 'is-gold'));
        var cert = el('div', 'we94-parch-cert');
        cert.appendChild(mkAlchBadge(PLOT_ICON_KEY[pid] || 'plot_counter', 'is-lg'));
        var ci = el('div', ''); ci.style.cssText = 'display:flex;flex-direction:column;gap:4px;min-width:0;';
        ci.appendChild(el('strong', 'we94-modal-title', dispNm + ' · Lv.' + st.lv + ' → Lv.' + (st.lv + 1)));
        ci.appendChild(el('div', 'we94-muted', '造价 ' + fmt(upCost) + ' 元 ｜ 所需工期 ' + needWork + ' 工时' + (st.lv + 1 === 3 ? ' ｜ ✦ 竣工将解锁 Lv.3 专精二选一！' : '')));
        ci.appendChild(el('div', 'we94-muted', '当前余额：' + fmt((sd.经济与资产 && sd.经济与资产.现金_元) || 0) + ' 元 ｜ 当前 AP：' + (y.行动力 || 0)));
        cert.appendChild(ci);
        sh.inner.appendChild(cert);

        var upCash = (sd.经济与资产 && sd.经济与资产.现金_元) || 0;
        var upAp = y.行动力 || 0;
        var upShortM = Math.max(0, upCost - upCash);
        var opts = el('div', 'we94-boon-list');
        if (upShortM > 0) {
          sh.inner.appendChild(el('div', 'we94-tag is-rose', '现金不足：需 ' + fmt(upCost) + ' 元，当前余额 ' + fmt(upCash) + ' 元（还差 ' + fmt(upShortM) + ' 元）'));
          opts.appendChild(mkBtn('is-gold', 'coin', '前往南城魔女银行申办周转贷（+5,000元）', function () {
            UI.upgradeConfirm = null; UI.loanModal = true; render();
          }));
        } else {
          var bRush = mkBtn(upAp <= 0 ? 'is-warn-act' : 'is-pri', 'hammer',
            upAp <= 0
              ? '亲自督工立项（⚡ 当前 0 AP · 推荐选下方 0 AP 排班施工！）'
              : ('亲自督工立项（-' + fmt(upCost) + '元 · -1 AP · 立即 +2 工时' + (needWork <= 2 ? '，当场竣工！' : '') + '）'),
            function () {
              if (upAp <= 0) { showToast('当前 0 AP，可直接点击下方「排班随时间施工（0 AP）」马上动工哦！', 'warn'); return; }
              var r = null;
              persistChange(function (d) { r = ENG.startPlotUpgrade(d, DATA, pid, true); }, '');
              UI.upgradeConfirm = null;
              if (r && r.ok) {
                UI.resultModal = {
                  kind: 'build_done',
                  title: r.completed ? ('✦ 扩建竣工：' + r.plotName + ' Lv.' + r.lv) : ('🏗 已开工并督工：' + r.plotName),
                  sub: r.completed ? '丝缕率队当场验收落成，全新规模即刻投入使用！' : ('当前工期进度 ' + r.progress + '/' + r.totalWork + '，切星夜/打烊或再督工即可竣工！'),
                  iconKey: PLOT_ICON_KEY[pid] || 'plot_counter',
                  isParch: true,
                  staffId: 'silv',
                  staffQuote: r.completed ? '「阵纹读数一次通过！领主大人亲自坐镇就是不一样！」' : '「主梁已经搭好大半啦，剩下交给织女工程队随昼夜推进收尾就行。」',
                  badges: ['支出 -' + fmt(r.price) + ' 元', r.completed ? ('Lv.' + r.oldLv + ' → Lv.' + r.lv) : ('进度 ' + r.progress + '/' + r.totalWork), r.needSpec ? '✦ 解锁 Lv.3 专精' : (r.apBonus ? ('AP 上限 +' + r.apBonus) : '建设度提升')]
                };
              } else if (r) showToast(r.msg, 'err');
              render();
            });
          var bWait = mkBtn('is-gold', 'sun', '排班随时间施工（-' + fmt(upCost) + '元 · 0 AP · 切星夜/打烊自动推进）', function () {
            var r = null;
            persistChange(function (d) { r = ENG.startPlotUpgrade(d, DATA, pid, false); }, '');
            UI.upgradeConfirm = null;
            if (r && r.ok) {
              UI.resultModal = {
                kind: 'build_start',
                title: '🏗 已排班动工：' + r.plotName + ' → Lv.' + r.targetLv,
                sub: '不消耗本时段 AP！切入星夜或打烊进次日将自动推进施工进度（也可随时花 1 AP 督工提速）。',
                iconKey: PLOT_ICON_KEY[pid] || 'plot_counter',
                isParch: true,
                staffId: 'silv',
                staffQuote: '「图纸已经下发施工班组了，领主大人可以把精力留给炼金、探矿或找大家谈心哦。」',
                badges: ['支出 -' + fmt(r.price) + ' 元', '0 AP 消耗', '工期 0/' + r.totalWork]
              };
            } else if (r) showToast(r.msg, 'err');
            render();
          });
          opts.appendChild(bRush); opts.appendChild(bWait);
        }
        var bCan = mkBtn('', 'close', '再想想', function () { UI.upgradeConfirm = null; render(); });
        opts.appendChild(bCan);
        sh.inner.appendChild(opts);
        bg.appendChild(sh.outer);
        rootEl.appendChild(bg);
        return;
      }
      UI.upgradeConfirm = null;
    }

    /* M2. 高仪式感特写结果弹窗（炼金全息闪卡 / 药膳上菜 / 建筑竣工 / 升阶庆典 / 开荒贺礼） */
    if (UI.resultModal) {
      var rm = UI.resultModal;
      var bgR = el('div', 'we94-modal-bg');
      bgR.onclick = function (ev) { if (ev.target === bgR) { UI.resultModal = null; render(); } };
      var shR = mkFxCard('we94-modal-shell');
      shR.inner.appendChild(mkRibbon(rm.isHolo ? 'PRISMATIC' : 'CHRONICLE', rm.kind === 'stage_up' ? '空岛升阶庆典' : (rm.kind === 'alchemy' ? '自由炼金出锅' : (rm.kind === 'dish' ? '温泉药膳上菜' : '领地建设备忘')), 'spark', rm.isHolo ? 'is-gold' : ''));

      if (rm.stageImg) {
        var stPic = el('div', 'we94-stage-thumb'); stPic.style.borderRadius = '11px'; stPic.style.border = '1.5px solid var(--gold-line)';
        var imS = PD.createElement('img'); imS.src = rm.stageImg; imS.alt = rm.title;
        stPic.appendChild(imS);
        shR.inner.appendChild(stPic);
      }

      if (rm.isHolo) {
        var hc = el('div', 'we94-holo-card');
        var hi = el('div', 'we94-holo-in');
        hi.appendChild(mkAlchBadge(rm.iconKey || 'alc_round_potion', 'is-lg'));
        var ht = el('div', ''); ht.style.cssText = 'display:flex;flex-direction:column;gap:4px;min-width:0;position:relative;z-index:2;';
        ht.appendChild(el('div', 'we94-modal-title', rm.title));
        ht.lastChild.style.color = '#FFF8DF';
        ht.appendChild(el('div', '', rm.sub || '')); ht.lastChild.style.cssText = 'font-size:12px;color:#CBD9FF;line-height:1.5;';
        hi.appendChild(ht);
        hc.appendChild(hi);
        shR.inner.appendChild(hc);
      } else {
        var pc = el('div', 'we94-parch-cert');
        pc.appendChild(mkAlchBadge(rm.iconKey || 'orn_scroll', 'is-lg'));
        var pt = el('div', ''); pt.style.cssText = 'display:flex;flex-direction:column;gap:4px;min-width:0;';
        pt.appendChild(el('div', 'we94-modal-title', rm.title));
        pt.appendChild(el('div', 'we94-muted', rm.sub || ''));
        pc.appendChild(pt);
        shR.inner.appendChild(pc);
      }

      if (rm.badges && rm.badges.length) {
        var bRow = el('div', 'we94-tags');
        rm.badges.forEach(function (bt, idx) {
          bRow.appendChild(el('span', 'we94-tag ' + (idx === 0 ? 'is-gold' : 'is-mint'), bt));
        });
        shR.inner.appendChild(bRow);
      }
      if (rm.details && rm.details.length) {
        rm.details.forEach(function (dt) { shR.inner.appendChild(el('div', 'we94-muted', dt)); });
      }
      if (rm.staffQuote) {
        var stfObj = (DATA.staff || []).filter(function (x) { return x.id === (rm.staffId || 'silv'); })[0];
        var hb = el('div', 'we94-hero-banner');
        var av = el('div', 'we94-hero-ava');
        var aSrc = resolveStaffImg(stfObj);
        if (aSrc) { var aim = PD.createElement('img'); aim.src = aSrc; aim.alt = stfObj ? stfObj.name : ''; av.appendChild(aim); }
        hb.appendChild(av);
        var qCol = el('div', ''); qCol.style.cssText = 'display:flex;flex-direction:column;gap:3px;min-width:0;';
        if (stfObj) qCol.appendChild(el('strong', '', stfObj.name + ' · ' + stfObj.title));
        qCol.appendChild(el('div', 'we94-muted', rm.staffQuote));
        hb.appendChild(qCol);
        shR.inner.appendChild(hb);
      }
      var rFoot = el('div', 'we94-tags');
      rFoot.appendChild(mkBtn('is-pri', 'check', '收下并继续', function () { UI.resultModal = null; render(); }));
      shR.inner.appendChild(rFoot);
      bgR.appendChild(shR.outer);
      rootEl.appendChild(bgR);
      return;
    }

    /* M3. 显性 I → IV 阶空岛升阶路线图 & 仪式触发弹窗 */
    if (UI.stageModal) {
      var sp = ENG.getStageProgress(y, DATA);
      var bgS = el('div', 'we94-modal-bg');
      bgS.onclick = function (ev) { if (ev.target === bgS) { UI.stageModal = false; render(); } };
      var shS = mkFxCard('we94-modal-shell');
      shS.outer.style.width = 'min(680px, 100%)';
      var sHd = el('div', 'we94-row');
      sHd.appendChild(mkRibbon('ASCENSION', '空岛四阶晋升蓝图（升阶扩充 AP · 换全景 · 解锁新地标）', 'island', 'is-gold'));
      sHd.appendChild(mkBtn('is-sm', 'close', '关闭', function () { UI.stageModal = false; render(); }));
      shS.inner.appendChild(sHd);

      var sGrid = el('div', 'we94-stage-grid');
      (DATA.stages || []).forEach(function (stObj) {
        var isCur = stObj.stage === y.阶段;
        var isNext = stObj.stage === y.阶段 + 1;
        var isDone = stObj.stage < y.阶段;
        var card = el('div', 'we94-stage-card' + (isCur ? ' is-cur' : '') + (isNext ? ' is-next' : ''));
        var th = el('div', 'we94-stage-thumb');
        var imgU = resolveStageImg(stObj.stage, y.时段);
        if (imgU) { var im = PD.createElement('img'); im.src = imgU; im.alt = stObj.name; th.appendChild(im); }
        card.appendChild(th);
        var mt = el('div', 'we94-stage-meta');
        var mTop = el('div', 'we94-row');
        mTop.appendChild(el('strong', '', stObj.name));
        mTop.appendChild(el('span', 'we94-tag ' + (isCur ? 'is-gold' : (isDone ? 'is-mint' : '')), isCur ? '当前阶段' : (isDone ? '已超越' : ('AP ' + stObj.baseAp))));
        mt.appendChild(mTop);
        mt.appendChild(el('div', 'we94-muted', stObj.unlockSummary || stObj.desc));
        card.appendChild(mt);
        sGrid.appendChild(card);
      });
      shS.inner.appendChild(sGrid);

      if (sp.nextStageObj && sp.metrics) {
        shS.inner.appendChild(el('strong', '', '✦ 晋升【' + sp.nextStageObj.name + '】所需条件（达成即赏 +' + fmt(sp.target.rewardCash) + '元 · AP 上限升至 ' + sp.nextStageObj.baseAp + '）'));
        var rq = el('div', 'we94-req-grid');
        [
          ['累计营收', fmt(sp.metrics.rev.cur) + ' / ' + fmt(sp.metrics.rev.req) + ' 元', sp.metrics.rev.ok, sp.metrics.rev.cur / Math.max(1, sp.metrics.rev.req)],
          ['全岛建设度', sp.metrics.build.cur + ' / ' + sp.metrics.build.req, sp.metrics.build.ok, sp.metrics.build.cur / Math.max(1, sp.metrics.build.req)],
          ['治安整洁', sp.metrics.order.cur + ' / ' + sp.metrics.order.req, sp.metrics.order.ok, sp.metrics.order.cur / Math.max(1, sp.metrics.order.req)],
          ['异界探索度', sp.metrics.explore.cur + ' / ' + sp.metrics.explore.req, sp.metrics.explore.ok, sp.metrics.explore.cur / Math.max(1, sp.metrics.explore.req)]
        ].forEach(function (it) {
          var box = el('div', 'we94-req-item' + (it[2] ? ' is-ok' : ''));
          var rr = el('div', 'we94-row');
          rr.appendChild(el('strong', '', (it[2] ? '✓ ' : '· ') + it[0]));
          rr.appendChild(el('span', '', it[1]));
          box.appendChild(rr);
          var bar = el('div', 'we94-pbar-line');
          var fl = el('i'); fl.style.width = Math.min(100, Math.round(it[3] * 100)) + '%';
          bar.appendChild(fl); box.appendChild(bar);
          rq.appendChild(box);
        });
        shS.inner.appendChild(rq);

        var actS = el('div', 'we94-tags');
        var upBtn = mkBtn(sp.canUpgrade ? 'is-gold' : 'is-pri', 'trophy', sp.canUpgrade ? ('✦ 举行升阶仪式 → 晋升 ' + sp.nextStageObj.name) : '尚有指标未达标（请继续扩建/营收/探矿）', function () {
          var res = null;
          persistChange(function (d) { res = ENG.upgradeEstateStage(d, DATA); }, '');
          if (res && res.ok) {
            UI.stageModal = false;
            UI.viewMode = 'panorama';
            var uBadges = ['AP 上限升至 ' + res.newMaxAp + ' 并回满！', '协会奖金 +' + fmt(res.rewardCash) + ' 元'];
            (res.unlockPlots || []).forEach(function (p) { uBadges.push('解锁新地标：' + p.name); });
            if (res.newWonder) uBadges.push('融合奇观：' + res.newWonder.name);
            UI.resultModal = {
              kind: 'stage_up',
              title: '🏝 空岛晋升：' + res.stageObj.name,
              sub: res.stageObj.desc,
              stageImg: resolveStageImg(res.toStage, y.时段),
              iconKey: 'orn_rose_circle',
              isHolo: true,
              staffId: 'silv',
              staffQuote: '「太壮观了领主大人！全岛浮力核心已稳定切换至全新规模，快回到全景看看焕然一新的空岛与新解锁地标吧！」',
              badges: uBadges
            };
            render();
          } else if (res) showToast(res.msg);
        });
        upBtn.disabled = !sp.canUpgrade;
        actS.appendChild(upBtn);
        shS.inner.appendChild(actS);
      } else {
        shS.inner.appendChild(el('div', 'we94-tag is-gold', '✦ 恭喜！你的空岛已升至最高 IV 阶 200 公顷传奇盛景领地！'));
      }
      bgS.appendChild(shS.outer);
      rootEl.appendChild(bgS);
      return;
    }

    /* M4. 邀请骨干进入主线正文确认弹窗 */
    if (UI.inviteModal) {
      var sid = UI.inviteModal;
      var sObj = (DATA.staff || []).filter(function (x) { return x.id === sid; })[0];
      if (sObj) {
        var bond = (y.骨干[sid] && y.骨干[sid].bond) || 1;
        var mapped = Math.max(180, Math.min(920, 180 + (bond - 1) * 82));
        var bgI = el('div', 'we94-modal-bg');
        var shI = mkFxCard('we94-modal-shell');
        shI.inner.appendChild(mkRibbon('MAIN STORY', '邀请空岛骨干进入主线正文', 'quill', 'is-gold'));
        var hbI = el('div', 'we94-hero-banner');
        var avI = el('div', 'we94-hero-ava');
        var aSrcI = resolveStaffImg(sObj);
        if (aSrcI) { var imI = PD.createElement('img'); imI.src = aSrcI; imI.alt = sObj.name; avI.appendChild(imI); }
        hbI.appendChild(avI);
        var colI = el('div', ''); colI.style.cssText = 'display:flex;flex-direction:column;gap:4px;min-width:0;';
        colI.appendChild(el('strong', 'we94-modal-title', sObj.name + ' · ' + sObj.title));
        colI.appendChild(el('div', 'we94-muted', sObj.race + ' ｜ 空岛羁绊 Lv.' + bond + ' → 自动折算主线好感 ' + mapped + '/1000'));
        colI.appendChild(el('div', 'we94-muted', '将自动把她的 1994 原著风战斗档案与立绘键写入「角色关系」并激活对应世界书人物详档！'));
        hbI.appendChild(colI);
        shI.inner.appendChild(hbI);

        var iBtns = el('div', 'we94-boon-list');
        iBtns.appendChild(mkBtn('is-pri', 'quill', '✦ 写入角色关系并立刻发入场剧情到主线', function () {
          var res = null;
          persistChange(function (d) { res = ENG.inviteStaffToMainStory(d, DATA, sid, true); }, '');
          UI.inviteModal = null;
          if (res && res.ok) sendToChat(res.promptText, '已邀请 ' + sObj.name + ' 登场主线！');
          else render();
        }));
        iBtns.appendChild(mkBtn('is-gold', 'check', '📌 仅静默建档进角色关系（稍后自己在正文呼唤她）', function () {
          var res = null;
          persistChange(function (d) { res = ENG.inviteStaffToMainStory(d, DATA, sid, true); }, '已将 ' + sObj.name + ' 静默写入主线角色关系！');
          UI.inviteModal = null;
          render();
        }));
        iBtns.appendChild(mkBtn('', 'close', '取消', function () { UI.inviteModal = null; render(); }));
        shI.inner.appendChild(iBtns);
        bgI.appendChild(shI.outer);
        rootEl.appendChild(bgI);
        return;
      }
      UI.inviteModal = null;
    }

    /* M5. 打烊逐客账单弹窗（含自动竣工播报 + LLM 南城传闻评语） */
    if (UI.billModal) {
      var b = UI.billModal;
      var bg = el('div', 'we94-modal-bg');
      var shell = mkFxCard('we94-modal-shell we94-modal');
      var hd = el('div', 'we94-row');
      hd.appendChild(mkRibbon('LEDGER', '第 ' + b.day + ' 日打烊结账单', 'moon', 'is-gold'));
      hd.appendChild(el('span', 'we94-tag is-gold', b.pressureBand));
      shell.inner.appendChild(hd);
      shell.inner.appendChild(el('div', 'we94-modal-title', '空岛庭院 · 第 ' + b.day + ' 日营收核算'));

      var tl = el('div', 'we94-tick-list');
      var shown = b.guestTicks.slice(0, UI.billShownCount);
      shown.forEach(function (tk) {
        var row = el('div', 'we94-tick' + (tk.highlight ? ' is-hi' : ''));
        row.appendChild(el('span', '', tk.guest + ' 购入【' + tk.item + '】'));
        row.appendChild(el('span', 'we94-ptag', '+' + fmt(tk.gold) + ' 元'));
        tl.appendChild(row);
      });
      shell.inner.appendChild(tl);

      var sum = el('div', 'we94-tags');
      sum.appendChild(el('span', 'we94-tag is-gold', '营业总收 +' + fmt(b.grossRev) + '元'));
      sum.appendChild(el('span', 'we94-tag is-rose', '仆从薪资 -' + fmt(b.totalWage) + '元'));
      sum.appendChild(el('span', 'we94-tag is-mint', '今日净盈 ' + (b.netCash >= 0 ? '+' : '') + fmt(b.netCash) + '元'));
      shell.inner.appendChild(sum);

      if (b.completedBuilds && b.completedBuilds.length) {
        var cbTxt = b.completedBuilds.map(function (x) { return '【' + x.plotName + ' → Lv.' + x.newLv + '】'; }).join('、');
        shell.inner.appendChild(el('div', 'we94-tag is-mint', '🏗 今夜自动竣工：' + cbTxt));
      }
      if (b.farmYield && Object.keys(b.farmYield).length) {
        var fTxt = Object.keys(b.farmYield).map(function (k) {
          var ig = (DATA.ingredients || []).filter(function (x) { return x.id === k; })[0];
          return (ig ? ig.name : k) + '×' + b.farmYield[k];
        }).join('、');
        shell.inner.appendChild(el('div', 'we94-muted', '花圃与飞艇港今日收成：' + fTxt));
      }
      if (b.reviewNote) {
        var rn = el('div', 'we94-glass is-elem-ore'); rn.style.cursor = 'default';
        rn.appendChild(el('strong', '', b.reviewNote.title));
        rn.appendChild(el('div', 'we94-muted', b.reviewNote.detail));
        if (b.reviewNote.stageReady) {
          rn.appendChild(mkBtn('is-sm is-gold', 'trophy', '立即打开空岛升阶仪式', function () {
            UI.billModal = null; clearInterval(UI.billTimer); UI.stageModal = true; render();
          }));
        }
        shell.inner.appendChild(rn);
      }
      if (UI.billAiBusy) {
        shell.inner.appendChild(el('div', 'we94-ai-note', '✦ 正在整理今夜南城街坊见闻……'));
      } else if (UI.billAiNote) {
        shell.inner.appendChild(el('div', 'we94-ai-note', '✦ 南城夜闻：' + UI.billAiNote));
      }

      var btns = el('div', 'we94-tags');
      if (UI.billShownCount < b.guestTicks.length) {
        btns.appendChild(mkBtn('', 'bolt', '跳过跳字', function () {
          UI.billShownCount = b.guestTicks.length; clearInterval(UI.billTimer); render();
        }));
      }
      btns.appendChild(mkBtn('is-gold', 'quill', '将本日纪要写入正文', function () {
        sendToChat(ENG.buildStorySummary(getStat(), DATA), '空岛经营纪要已发送至正文');
      }));
      btns.appendChild(mkBtn('is-pri', 'sun', '开启第 ' + y.天 + ' 日晴昼', function () {
        UI.billModal = null; clearInterval(UI.billTimer); render();
      }));
      shell.inner.appendChild(btns);
      bg.appendChild(shell.outer);
      rootEl.appendChild(bg);
      return;
    }

    /* M6. 突发抉择事件（支持本地池 + LLM 全局导演动态事件） */
    if (y.待处理事件) {
      var ev = y.待处理事件;
      var bg2 = el('div', 'we94-modal-bg');
      var shell2 = mkFxCard('we94-modal-shell we94-modal');
      shell2.inner.appendChild(mkRibbon('EVENT', ev.isAi ? '南城突发领地抉择' : '突发领地抉择事件', 'spark', 'is-rose'));
      shell2.inner.appendChild(el('div', 'we94-modal-title', ev.title));
      shell2.inner.appendChild(el('div', 'we94-muted', ev.desc));
      var bl = el('div', 'we94-boon-list');
      (ev.choices || []).forEach(function (ch, idx) {
        var bw = el('button', 'we94-boon'); bw.type = 'button'; bw.style.setProperty('--i', String(idx));
        var fx = mkFxCard();
        fx.inner.appendChild(el('strong', '', ch.label));
        bw.appendChild(fx.outer);
        bw.onclick = function () {
          var res = null; persistChange(function (d) { res = ENG.resolveEventChoice(d, DATA, idx); }, '');
          if (res && res.ok) showToast(res.result);
        };
        bl.appendChild(bw);
      });
      shell2.inner.appendChild(bl);
      bg2.appendChild(shell2.outer);
      rootEl.appendChild(bg2);
      return;
    }

    /* M7. 每周 3 选 1 政令翻牌 */
    if (y.候选政令 && y.候选政令.length && !y.本周政令) {
      var bg3 = el('div', 'we94-modal-bg');
      var shell3 = mkFxCard('we94-modal-shell we94-modal');
      shell3.inner.appendChild(mkRibbon('WEEKLY BOON', '第 ' + Math.ceil(y.天 / 7) + ' 周 · 魔女风向政令 3 选 1', 'scroll', 'is-gold'));
      shell3.inner.appendChild(el('div', 'we94-modal-title', '请选定本周生效的空岛经营风向'));
      var bl3 = el('div', 'we94-boon-list');
      y.候选政令.forEach(function (eid, idx) {
        var eo = (DATA.edicts || []).filter(function (x) { return x.id === eid; })[0];
        if (!eo) return;
        var bw = el('button', 'we94-boon'); bw.type = 'button'; bw.style.setProperty('--i', String(idx));
        var fx = mkFxCard();
        var top = el('div', 'we94-row');
        top.appendChild(el('strong', '', eo.name));
        top.appendChild(el('span', 'we94-tag is-gold', '政令 0' + (idx + 1)));
        fx.inner.appendChild(top);
        fx.inner.appendChild(el('div', 'we94-muted', eo.desc));
        bw.appendChild(fx.outer);
        bw.onclick = function () {
          var res = null; persistChange(function (d) { res = ENG.pickEdict(d, DATA, eo.id); }, '');
          if (res) showToast(res.msg);
        };
        bl3.appendChild(bw);
      });
      shell3.inner.appendChild(bl3);
      bg3.appendChild(shell3.outer);
      rootEl.appendChild(bg3);
      return;
    }

    /* M8. 银行信贷 */
    if (UI.loanModal) {
      var eco = sd.经济与资产 || {};
      var bg4 = el('div', 'we94-modal-bg');
      bg4.onclick = function (ev) { if (ev.target === bg4) { UI.loanModal = false; render(); } };
      var shell4 = mkFxCard('we94-modal-shell we94-modal');
      shell4.inner.appendChild(mkRibbon('BANK', '南城魔女银行 · 领地周转信贷', 'coin', 'is-gold'));
      shell4.inner.appendChild(el('div', 'we94-muted', '当前现金：' + fmt(eco.现金_元) + ' 元 ｜ 当前总负债：' + fmt(eco.负债_元) + ' 元（周转贷年息仅 8%，随时可还）。'));
      var r4 = el('div', 'we94-tags');
      r4.appendChild(mkBtn('is-gold', 'coin', '申办 +5,000元周转贷', function () {
        persistChange(function (d) { ENG.takeEmergencyLoan(d, DATA, 5000); }, '周转贷 +5,000元 已到账');
      }));
      var bRep = mkBtn('is-pri', 'check', '一键偿还负债', function () {
        persistChange(function (d) { ENG.repayLoan(d, DATA, eco.负债_元); }, '已偿还贷款');
      });
      bRep.disabled = !(eco.负债_元 > 0 && eco.现金_元 > 0);
      r4.appendChild(bRep);
      r4.appendChild(mkBtn('', 'close', '关闭', function () { UI.loanModal = false; render(); }));
      shell4.inner.appendChild(r4);
      bg4.appendChild(shell4.outer);
      rootEl.appendChild(bg4);
    }
  }

  function triggerCloseOrNight(y) {
    if (y.时段 === '晴昼') {
      playEstateSfx('cast_holy');
      var nRes = null;
      persistChange(function (d) { nRes = ENG.advanceToNight(d, DATA); }, '');
      syncEstateBgm('星夜');
      if (nRes && nRes.ok && nRes.completedBuilds && nRes.completedBuilds.length) {
        playEstateSfx('victory');
        var fin = nRes.completedBuilds[0];
        UI.resultModal = {
          kind: 'build_done',
          title: '🌙 暮色降临 · 扩建竣工：' + fin.plotName + ' Lv.' + fin.newLv,
          sub: '星夜已至、行动力回满！在建工程也顺利完工交付使用啦！',
          iconKey: PLOT_ICON_KEY[fin.plotId] || 'plot_counter',
          isParch: true,
          staffId: 'silv',
          staffQuote: '「趁着夕阳落幕刚好封顶收工！领主大人，星夜行动力也回满啦。」',
          badges: ['AP 已回满至 ' + nRes.ap, fin.plotName + ' → Lv.' + fin.newLv]
        };
        render();
      } else {
        showToast('已切入星夜，行动力已回满（' + (nRes ? nRes.ap : '') + ' AP）');
      }
    } else {
      var res = null;
      persistChange(function (d) { res = ENG.closeDay(d, DATA); }, '');
      syncEstateBgm('晴昼');
      if (res && res.ok && res.bill) {
        playEstateSfx('victory');
        UI.billModal = res.bill;
        UI.billShownCount = 0;
        UI.billAiNote = '';
        clearInterval(UI.billTimer);
        UI.billTimer = setInterval(function () {
          if (!UI.billModal) { clearInterval(UI.billTimer); return; }
          UI.billShownCount += 1;
          if (UI.billShownCount >= UI.billModal.guestTicks.length) clearInterval(UI.billTimer);
          render();
        }, 120);
        var sdNow = getStat();
        var yNow = ENG.ensureYardState(sdNow, DATA);
        requestDirectorDayNote(res.bill, yNow);
        if (!res.event && yNow.llm导演 && Math.random() < 0.55) {
          requestDirectorDynamicEvent(sdNow, yNow);
        }
        render();
      } else if (res && res.msg) {
        showToast(res.msg);
      }
    }
  }

  /* ==========================================================================
   * 7. 左侧双形态舞台（绘本柔融星点全景 ↔ 真·LLM 多轮谈心 Galgame 舞台）
   * ========================================================================== */
  function mkTimeAdvancePill(y) {
    var bSum = getBuildingSummary(y);
    var isDay = y.时段 === '晴昼';
    var btn = el('button', 'we94-time-pill' + (!isDay ? ' is-night' : '') + (y.行动力 <= 0 ? ' is-pulse' : ''));
    btn.type = 'button';
    btn.title = isDay ? '切入星夜：回满 AP 并推进在建工期 +1' : '打烊结账：结算今日营收并推进在建工期 +1';
    btn.appendChild(mkSvg(isDay ? 'moon' : 'sun', 'we94-ico we94-ico-sm'));
    btn.appendChild(el('span', '', isDay ? '切入星夜' : '打烊结账'));
    if (bSum.count > 0) btn.appendChild(el('i', 'we94-time-sub', bSum.nearDone ? '即将竣工' : ('工期+1')));
    else if ((y.行动力 || 0) <= 0) btn.appendChild(el('i', 'we94-time-sub', '回满AP'));
    btn.onclick = function () { triggerCloseOrNight(y); };
    return btn;
  }

  function renderLeftScene(main, sd, y, stg) {
    var scene = el('section', 'we94-scene' + (UI.hidePins ? ' is-hide-pins' : ''));

    /* 形态 B：明月式 Galgame 实景舞台 + 真·LLM 多轮谈心 + 情绪差分立绘 */
    if (UI.viewMode === 'gal') {
      var pl = (DATA.plots || []).filter(function (p) { return p.id === UI.galPlotId; })[0] || DATA.plots[0];
      var ps = y.场地[pl.id] || { unlocked: false, lv: 0 };
      var stf = (DATA.staff || []).filter(function (s) { return s.id === UI.galStaffId; })[0] || DATA.staff[0];
      var stfMeta = STAFF_META[stf.id] || STAFF_META.silv;
      var stState = (y.骨干 && y.骨干[stf.id]) || { bond: 1, mood: 'neutral', talkTurnsLeft: 0, chatLog: [] };
      var defSpotMood = (y.时段 === '星夜') ? 'night'
        : (pl.id === 'front_counter' ? 'welcome'
        : ((pl.id === 'alchemy_lab' || pl.id === 'mine_shaft' || pl.id === 'kitchen_spa' || pl.id === 'arcane_vault' || pl.id === 'sky_port') ? 'work' : 'neutral'));
      var curMood = UI.galPreviewMood || ((stState.mood && stState.mood !== 'neutral') ? stState.mood : defSpotMood);

      var spotBg = resolveSpotBg(pl.id, y.阶段, y.时段);
      if (spotBg) {
        var bImg = PD.createElement('img');
        bImg.className = 'we94-gal-bg we94-scene-img';
        bImg.src = spotBg; bImg.alt = pl.stageNames[y.阶段 - 1] || pl.name;
        scene.appendChild(bImg);
      }
      scene.appendChild(el('div', 'we94-gal-shade'));

      var actorWrap = el('div', 'we94-gal-actor');
      var spSrc = resolveStaffSprite(stf.id, curMood);
      if (spSrc) {
        var spIm = PD.createElement('img');
        spIm.src = spSrc; spIm.alt = stf.name;
        actorWrap.appendChild(spIm);
      }
      scene.appendChild(actorWrap);

      var topBar = el('div', 'we94-scene-top');
      var topL = el('div', 'we94-tags');
      topL.appendChild(mkBtn('is-gold is-sm', 'back', '全景', function () {
        UI.viewMode = 'panorama'; UI.galTalkMode = false; UI.galHideBox = false; UI.galPreviewMood = null; render();
      }));
      topL.appendChild(mkBtn('is-pri is-sm is-mob-hide', 'quill', '✦ 邀入正文', function () {
        UI.inviteModal = stf.id; render();
      }));
      topL.appendChild(mkBtn('is-sm', '', UI.galHideBox ? '💬 对话' : '👁 纯赏', function () {
        UI.galHideBox = !UI.galHideBox; render();
      }));
      topBar.appendChild(topL);
      var topR = el('div', 'we94-tags');
      topR.style.justifyContent = 'flex-end';
      var badge = el('div', 'we94-stage-badge');
      badge.appendChild(mkSvg('island', 'we94-ico we94-ico-sm'));
      badge.appendChild(el('span', '', (pl.stageNames[y.阶段 - 1] || pl.name) + ' · ' + (ps.unlocked ? ('Lv.' + ps.lv) : '筹建中')));
      var moodChip = el('button', 'we94-btn is-sm', '✦ ' + (MOOD_LABELS[curMood] || '从容') + ' ↻');
      moodChip.type = 'button';
      moodChip.title = '点击切换欣赏 12 种表情姿态差分（谈心时由 AI 自动切换）';
      moodChip.style.padding = '2px 8px'; moodChip.style.fontSize = '10.5px';
      moodChip.onclick = function () {
        var idx = VALID_MOODS.indexOf(curMood);
        UI.galPreviewMood = VALID_MOODS[(idx + 1) % VALID_MOODS.length];
        render();
      };
      badge.appendChild(moodChip);
      topR.appendChild(badge);
      topR.appendChild(mkTimeAdvancePill(y));
      topBar.appendChild(topR);
      scene.appendChild(topBar);

      var linesPool = (STAFF_LINES[stf.id] && STAFF_LINES[stf.id][y.时段 === '星夜' ? 'night' : 'day']) || [stf.quote];
      var curLine = linesPool[UI.galLineIdx % linesPool.length];
      var dock = el('div', 'we94-gal-dock' + (UI.galHideBox ? ' is-pure-view' : ''));
      var plate = el('div', 'we94-gal-plate');
      plate.style.setProperty('--sp-col', stfMeta.col);
      plate.appendChild(el('span', '', stf.name));
      plate.appendChild(el('small', '', stfMeta.en + ' · 羁绊 Lv.' + (stState.bond || 1) + (stState.talkTurnsLeft > 0 ? (' · 谈心余' + stState.talkTurnsLeft + '轮') : '')));
      dock.appendChild(plate);

      var tbWrap = el('div', 'we94-gal-tbox-wrap');
      var tbox = el('div', 'we94-gal-tbox');
      ['tl', 'tr', 'bl', 'br'].forEach(function (pos) { tbox.appendChild(mkGalCorner(pos)); });

      if (UI.galTalkMode) {
        var clog = el('div', 'we94-gal-chatlog');
        var msgs = (stState.chatLog || []).slice(-6);
        if (!msgs.length) {
          clog.appendChild(el('div', 'we94-gal-msg is-staff', stf.quote));
        } else {
          msgs.forEach(function (mm) {
            clog.appendChild(el('div', 'we94-gal-msg ' + (mm.role === 'player' ? 'is-player' : 'is-staff'), mm.text));
          });
        }
        if (UI.galTalkBusy) {
          clog.appendChild(el('div', 'we94-gal-msg is-staff', '✦ ' + stf.name + ' 正在倾听并思索回应……'));
        }
        tbox.appendChild(clog);
        setTimeout(function () { try { clog.scrollTop = clog.scrollHeight; } catch (e) {} }, 0);

        if (!UI.galTalkBusy && Array.isArray(stf.topics) && stf.topics.length) {
          var tps = el('div', 'we94-gal-topics');
          stf.topics.forEach(function (tp) {
            var tb = el('button', 'we94-gal-topic', '💬 ' + tp); tb.type = 'button';
            tb.onclick = function () { sendStaffLlmTalk(stf.id, tp); };
            tps.appendChild(tb);
          });
          tbox.appendChild(tps);
        }

        var inRow = el('div', 'we94-gal-input-row');
        var inp = PD.createElement('input');
        inp.type = 'text'; inp.className = 'we94-gal-input';
        inp.placeholder = UI.galTalkBusy ? '等待回应中…' : ('对 ' + stf.name + ' 说点什么（回车发送）…');
        inp.value = UI.galDraft || '';
        inp.disabled = UI.galTalkBusy;
        inp.oninput = function () { UI.galDraft = inp.value; };
        inp.onkeydown = function (ev) { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); sendStaffLlmTalk(stf.id, inp.value); } };
        var sendB = mkBtn('is-sm is-pri', 'chat', UI.galTalkBusy ? '回应中' : '发送', function () { sendStaffLlmTalk(stf.id, inp.value); });
        sendB.disabled = UI.galTalkBusy;
        var exitTalk = mkBtn('is-sm', 'close', '收起', function () { UI.galTalkMode = false; render(); });
        inRow.appendChild(inp); inRow.appendChild(sendB); inRow.appendChild(exitTalk);
        tbox.appendChild(inRow);
      } else {
        tbox.title = '点击切换骨干日常台词';
        tbox.appendChild(el('div', 'we94-gal-next', '▾'));
        var lastAi = (stState.chatLog || []).filter(function (x) { return x.role === 'staff'; }).slice(-1)[0];
        tbox.appendChild(el('div', 'we94-gal-line', (UI.galLineIdx === 0 && lastAi) ? lastAi.text : curLine));
        tbox.onclick = function (ev) {
          if (ev.target && ev.target.closest && ev.target.closest('button')) return;
          UI.galLineIdx = (UI.galLineIdx + 1) % linesPool.length;
          render();
        };
        var gFoot = el('div', 'we94-gal-foot');
        var gActs = el('div', 'we94-tags');
        var galTalkNoAp = (stState.talkTurnsLeft || 0) <= 0 && (y.行动力 || 0) <= 0;
        gActs.appendChild(mkBtn('is-sm ' + (galTalkNoAp ? 'is-warn-act' : 'is-pri'), 'chat',
          stState.talkTurnsLeft > 0 ? ('继续谈心(余' + stState.talkTurnsLeft + '轮)') : (galTalkNoAp ? '⚡ AP不足 · 切时段' : '闲坐谈心(-1AP·3轮)'),
          function () {
            if (galTalkNoAp) { triggerCloseOrNight(y); return; }
            if ((stState.talkTurnsLeft || 0) <= 0) {
              var res = null; persistChange(function (d) { res = ENG.startStaffTalkSession(d, DATA, stf.id); }, '');
              if (!res || !res.ok) { showToast((res && res.msg) || '行动力不足', 'err'); return; }
            }
            UI.galTalkMode = true; render();
          }));
        if (pl.id === 'alchemy_room') gActs.appendChild(mkBtn('is-sm is-gold', 'cauldron', '开釜炼金', function () { UI.tab = 'alchemy'; render(); }));
        else if (pl.id === 'mine_shaft') gActs.appendChild(mkBtn('is-sm is-gold', 'pickaxe', '下井扫雷', function () { UI.tab = 'mine'; render(); }));
        else if (pl.id === 'kitchen_spa') gActs.appendChild(mkBtn('is-sm is-gold', 'tea', '药膳厨房', function () { UI.tab = 'kitchen'; render(); }));
        else gActs.appendChild(mkBtn('is-sm is-gold', 'hammer', '场地建设', function () { UI.tab = 'plots'; render(); }));
        gFoot.appendChild(gActs);
        gFoot.appendChild(el('span', 'we94-muted we94-gal-hint', '自由对话 · 点击气泡亦可闲聊'));
        tbox.appendChild(gFoot);
      }

      tbWrap.appendChild(tbox);
      dock.appendChild(tbWrap);
      scene.appendChild(dock);

      main.appendChild(scene);
      return;
    }

    /* 形态 A：绘本融景空岛全景（只显示本阶及以下地标，柔光星点＋高透微玻璃书签！） */
    var bgSrc = resolveStageImg(y.阶段, y.时段);
    if (bgSrc) {
      var bgIm = PD.createElement('img');
      bgIm.className = 'we94-scene-img';
      bgIm.src = bgSrc; bgIm.alt = stg.name;
      scene.appendChild(bgIm);
    }
    scene.appendChild(el('div', 'we94-scene-veil'));

    var visiblePlots = (DATA.plots || []).filter(function (p) { return p.unlockStage <= y.阶段; });
    var futureCnt = (DATA.plots || []).length - visiblePlots.length;

    var pTop = el('div', 'we94-scene-top');
    var pL = el('div', 'we94-tags');
    var pHint = el('button', 'we94-scene-pill-btn'); pHint.type = 'button';
    pHint.appendChild(mkSvg('compass', 'we94-ico we94-ico-sm'));
    pHint.appendChild(el('span', '', stg.name + ' · 点星标进实景舞台'));
    pHint.onclick = function () { enterGalStage(UI.selPlot, null, false); render(); };
    pL.appendChild(pHint);
    pTop.appendChild(pL);

    var pR = el('div', 'we94-tags');
    if (futureCnt > 0) {
      var fBtn = el('button', 'we94-scene-pill-btn'); fBtn.type = 'button';
      fBtn.appendChild(mkSvg('spark', 'we94-ico we94-ico-sm'));
      fBtn.appendChild(el('span', '', '升阶解锁 +' + futureCnt + ' 新地点'));
      fBtn.onclick = function () { UI.stageModal = true; render(); };
      pR.appendChild(fBtn);
    }
    var eyeBtn = el('button', 'we94-scene-pill-btn'); eyeBtn.type = 'button';
    eyeBtn.textContent = UI.hidePins ? '✦ 显示地标' : '👁 纯赏景';
    eyeBtn.onclick = function () { UI.hidePins = !UI.hidePins; render(); };
    pR.appendChild(eyeBtn);
    pR.appendChild(mkTimeAdvancePill(y));
    pTop.appendChild(pR);
    scene.appendChild(pTop);

    visiblePlots.forEach(function (pl) {
      var ps = y.场地[pl.id] || { unlocked: false, lv: 0 };
      var pj = y.在建工程 && y.在建工程[pl.id];
      var staffObj = (DATA.staff || []).filter(function (s) { return s.id === pl.staffId; })[0];
      var deed = y.分期地契[pl.id];
      var pos = resolvePlotPos(pl, y.阶段, y.时段);

      var pin = el('button', 'we94-pin' + (!ps.unlocked ? ' is-locked' : '') + (pj ? ' is-building' : '') + (UI.selPlot === pl.id ? ' is-sel' : ''));
      pin.type = 'button';
      pin.style.left = pos[0] + '%';
      pin.style.top = pos[1] + '%';

      var core = el('div', 'we94-pin-core');
      core.appendChild(el('span', 'we94-pin-halo'));
      core.appendChild(el('span', 'we94-pin-orbit'));
      core.appendChild(el('div', 'we94-pin-gem'));
      if (ps.unlocked && staffObj) {
        var sSrc = resolveStaffImg(staffObj);
        if (sSrc) {
          var av = el('div', 'we94-pin-av');
          var sim = PD.createElement('img'); sim.src = sSrc; sim.alt = staffObj.name;
          av.appendChild(sim);
          core.appendChild(av);
        }
      }
      if ((ps.unlocked && ps.lv >= 3 && !ps.spec) || pj) core.appendChild(el('span', 'we94-pin-dot'));
      pin.appendChild(core);

      var plate = el('div', 'we94-pin-plate');
      var pIn = el('div', 'we94-pin-plate-in');
      pIn.appendChild(el('span', 'we94-pin-nm', pl.stageNames[y.阶段 - 1] || pl.name));
      var lvTxt = pj ? ('施工' + pj.progress + '/' + pj.totalWork) : (ps.unlocked ? ('Lv.' + ps.lv) : (deed ? ('契' + deed.paidParts + '/' + deed.totalParts) : '待签'));
      pIn.appendChild(el('span', 'we94-pin-lv', lvTxt));
      plate.appendChild(pIn);
      pin.appendChild(plate);

      pin.onclick = function () {
        enterGalStage(pl.id, pl.staffId, false);
        if (ps.unlocked && pl.id === 'alchemy_room') UI.tab = 'alchemy';
        else if (ps.unlocked && pl.id === 'mine_shaft') UI.tab = 'mine';
        else if (ps.unlocked && pl.id === 'kitchen_spa') UI.tab = 'kitchen';
        else if (ps.unlocked && pl.id === 'servant_camp') UI.tab = 'staff';
        else UI.tab = 'plots';
        render();
      };
      scene.appendChild(pin);
    });

    var foot = el('div', 'we94-scene-foot');
    foot.appendChild(el('div', 'we94-ticker', (y.日志 && y.日志[0]) || stg.desc));
    scene.appendChild(foot);
    main.appendChild(scene);
  }

  var lastEstateTab = '';
  function render() {
    if (!rootEl || !UI.open) return;
    var sameTab = (UI.tab === lastEstateTab);
    lastEstateTab = UI.tab;
    var prevBody = rootEl.querySelector ? rootEl.querySelector('.we94-body') : null;
    var prevDrawer = rootEl.querySelector ? rootEl.querySelector('.we94-drawer') : null;
    var prevMain = rootEl.querySelector ? rootEl.querySelector('.we94-main') : null;
    var prevModal = rootEl.querySelector ? rootEl.querySelector('.we94-modal') : null;
    var scBody = (sameTab && prevBody) ? prevBody.scrollTop : 0;
    var scDrawer = (sameTab && prevDrawer) ? prevDrawer.scrollTop : 0;
    var scMain = prevMain ? prevMain.scrollTop : 0;
    var scRoot = rootEl.scrollTop || 0;
    var scOv = overlayEl ? (overlayEl.scrollTop || 0) : 0;
    var scModal = prevModal ? prevModal.scrollTop : 0;

    var sd = getStat();
    var y = ENG.ensureYardState(sd, DATA);
    var eco = sd.经济与资产 || {};
    var stg = ENG.getStageObj(DATA, y.阶段 || 1);
    var sp = ENG.getStageProgress(y, DATA);
    var pBand = ENG.getPressureBand(y.魔压);
    var maxAp = ENG.calcMaxAp(y, DATA, y.时段);

    rootEl.setAttribute('data-tod', y.时段);
    var frag = PD.createDocumentFragment();

    /* 1. 顶部鎏金 HUD（含醒目可点击「空岛升阶」与 AP 实时上限！） */
    var hud = el('header', 'we94-hud');
    var gL = el('div', 'we94-hud-grp');
    var br = el('div', 'we94-brand');
    var starOrb = el('button', 'we94-star-orb');
    starOrb.type = 'button'; starOrb.style.border = '0'; starOrb.style.cursor = 'pointer';
    starOrb.title = '点击打开空岛四阶晋升路线图';
    starOrb.textContent = y.星级 + '★';
    starOrb.onclick = function () { UI.stageModal = true; render(); };
    br.appendChild(starOrb);
    var tc = el('div', 'we94-title-col');
    tc.appendChild(el('strong', '', stg.name));
    tc.appendChild(el('span', '', stg.areaLabel));
    br.appendChild(tc);
    gL.appendChild(br);

    var stageBtn = el('button', 'we94-stage-btn' + (sp.canUpgrade ? ' is-ready' : ''));
    stageBtn.type = 'button';
    stageBtn.appendChild(mkSvg('trophy', 'we94-ico we94-ico-sm'));
    stageBtn.appendChild(el('span', '', sp.canUpgrade ? '✦ 可升阶！' : (sp.nextStageObj ? ('空岛升阶 · ' + y.阶段 + '/4阶') : 'IV阶满阶')));
    stageBtn.onclick = function () { UI.stageModal = true; render(); };
    gL.appendChild(stageBtn);

    var dayPill = el('span', 'we94-pill is-mob-hide');
    dayPill.appendChild(mkSvg(y.时段 === '星夜' ? 'moon' : 'sun', 'we94-ico we94-ico-sm'));
    dayPill.appendChild(el('span', '', '第 ' + y.天 + ' 日 · ' + y.时段));
    gL.appendChild(dayPill);

    var apPill = el('button', 'we94-pill is-ap is-click' + ((y.行动力 || 0) <= 0 ? ' is-ap-zero' : ''));
    apPill.type = 'button';
    apPill.title = (y.行动力 || 0) <= 0
      ? '本时段 AP 已耗尽！点击立即切入星夜或打烊结账回满 AP'
      : '升阶与满级建筑可永久提升每时段 AP 上限（I阶3 → II阶4 → III阶5 → IV阶6+）';
    apPill.appendChild(mkSvg('bolt', 'we94-ico we94-ico-sm'));
    apPill.appendChild(el('span', '', (y.行动力 || 0) <= 0 ? ('AP 0/' + maxAp + '·点此恢复') : ('AP ' + y.行动力 + '/' + maxAp)));
    apPill.onclick = function () {
      if ((y.行动力 || 0) <= 0) triggerCloseOrNight(y);
      else showToast('当前还剩 ' + y.行动力 + '/' + maxAp + ' 点行动力，切入星夜或打烊结账可回满 AP', 'info');
    };
    apPillRef = apPill;
    gL.appendChild(apPill);
    hud.appendChild(gL);

    var gM = el('div', 'we94-hud-grp');
    var pb = el('div', 'we94-pbar is-mob-hide');
    pb.title = pBand.desc;
    pb.appendChild(mkSvg('pressure', 'we94-ico we94-ico-sm'));
    pb.appendChild(el('span', '', '魔压 ' + y.魔压 + ' · ' + pBand.label));
    var tr = el('div', 'we94-ptrack'), fl = el('div', 'we94-pfill');
    fl.style.width = y.魔压 + '%'; fl.style.background = pBand.color;
    tr.appendChild(fl); pb.appendChild(tr);
    gM.appendChild(pb);

    var ordPill = el('span', 'we94-pill is-mob-hide');
    ordPill.appendChild(mkSvg('shield', 'we94-ico we94-ico-sm'));
    ordPill.appendChild(el('span', '', '治安 ' + y.治安整洁));
    gM.appendChild(ordPill);

    var expPill = el('span', 'we94-pill is-mob-hide');
    expPill.appendChild(mkSvg('compass', 'we94-ico we94-ico-sm'));
    expPill.appendChild(el('span', '', '探索 ' + y.探索度));
    gM.appendChild(expPill);
    hud.appendChild(gM);

    var gR = el('div', 'we94-hud-grp');
    var cashPill = el('button', 'we94-pill is-gold is-click');
    cashPill.type = 'button'; cashPill.title = '点击打开南城魔女银行周转信贷';
    cashPill.appendChild(mkSvg('coin', 'we94-ico we94-ico-sm'));
    cashPill.appendChild(el('span', '', fmt(eco.现金_元) + '元' + (eco.负债_元 > 0 ? (' (债' + fmt(eco.负债_元) + ')') : '')));
    cashPill.onclick = function () { UI.loanModal = true; render(); };
    cashPillRef = cashPill;
    gR.appendChild(cashPill);

    var aiChip = el('button', 'we94-pill is-click is-mob-hide'); aiChip.type = 'button';
    aiChip.title = '点击前往政令页切换领地动态演绎与时钟设置';
    aiChip.appendChild(mkSvg('spark', 'we94-ico we94-ico-sm'));
    aiChip.appendChild(el('span', '', y.llm导演 ? '动态演绎·开' : '动态演绎·关'));
    aiChip.onclick = function () { UI.tab = 'edicts'; render(); };
    gR.appendChild(aiChip);

    var auE = getAudioBus();
    if (auE) {
      var aStE = auE.getState();
      var bgmChipE = el('button', 'we94-pill is-click'); bgmChipE.type = 'button';
      bgmChipE.title = '一键开关空岛晴昼/星夜幻想配乐';
      bgmChipE.appendChild(el('span', '', aStE.bgmOn && aStE.playing ? '🎵 音乐·开' : (aStE.bgmOn ? '🎵 音乐' : '🔇 音乐·关')));
      bgmChipE.onclick = function () {
        var st0 = auE.getState();
        if (st0.bgmOn && st0.playing) { auE.setCfg({ bgmOn: false }); }
        else { auE.setCfg({ bgmOn: true }); syncEstateBgm(y.时段); }
        render();
      };
      gR.appendChild(bgmChipE);
    }

    var fxChip = el('button', 'we94-pill is-click is-mob-hide'); fxChip.type = 'button';
    fxChip.title = '切换全卡动效档位（低·极速 / 中·均衡默认 / 高·华丽全效）';
    fxChip.appendChild(el('span', '', wm94FxBtnText('✦ 动效:')));
    fxChip.onclick = function () {
      var nv = wm94CycleFx();
      showToast('动效已切换：' + (WM94_FX_META[nv] ? WM94_FX_META[nv].name : nv), 'ok');
      if (overlayEl) overlayEl.setAttribute('data-wm94-fx', nv);
      if (rootEl) rootEl.setAttribute('data-wm94-fx', nv);
      startParticles();
      render();
    };
    gR.appendChild(fxChip);

    gR.appendChild(mkBtn('is-sm is-pri', 'quill', '写入正文', function () {
      sendToChat(ENG.buildStorySummary(getStat(), DATA), '空岛经营纪要已发送至正文');
    }));
    gR.appendChild(mkBtn('is-sm', 'close', '退出', close));
    hud.appendChild(gR);
    hudElRef = hud;
    frag.appendChild(hud);

    /* 2. 主舞台：左全景/Gal + 右引导条与 6 大账册 */
    var main = el('div', 'we94-main');
    renderLeftScene(main, sd, y, stg);

    var drawer = el('aside', 'we94-drawer');
    var nav = el('nav', 'we94-nav');
    var shelfTotalN = (y.今日货架 || []).length;
    var buildTotalN = getBuildingSummary(y).count;
    [
      ['plots',   'island',   '场地', buildTotalN > 0 ? '建' : ''],
      ['alchemy', 'cauldron', '炼金', ''],
      ['kitchen', 'tea',      '货架', shelfTotalN > 0 ? String(shelfTotalN) : ''],
      ['mine',    'pickaxe',  '矿洞', (y.矿洞状态 && y.矿洞状态.active) ? '挖' : ''],
      ['staff',   'staff',    '骨干', ''],
      ['edicts',  'scroll',   '政令', '']
    ].forEach(function (t) {
      var b = el('button', 'we94-nav-btn' + (UI.tab === t[0] ? ' is-on' : ''));
      b.type = 'button';
      b.appendChild(mkSvg(t[1], 'we94-ico'));
      b.appendChild(el('span', '', t[2]));
      if (t[3]) b.appendChild(el('i', 'we94-nav-badge', t[3]));
      b.onclick = function () { UI.tab = t[0]; render(); };
      nav.appendChild(b);
    });
    drawer.appendChild(nav);

    renderApDepletedBanner(drawer, y);
    renderGuideBar(drawer, sd, y);

    var body = el('div', 'we94-body');
    if (UI.tab === 'plots') renderPlotsTab(body, sd, y);
    else if (UI.tab === 'alchemy') renderAlchemyTab(body, sd, y);
    else if (UI.tab === 'kitchen') renderKitchenTab(body, sd, y);
    else if (UI.tab === 'mine') renderMineTab(body, sd, y);
    else if (UI.tab === 'staff') renderStaffTab(body, sd, y);
    else renderEdictsTab(body, sd, y);
    drawer.appendChild(body);
    main.appendChild(drawer);
    frag.appendChild(main);
    if (typeof rootEl.replaceChildren === 'function') rootEl.replaceChildren(frag);
    else { rootEl.textContent = ''; rootEl.appendChild(frag); }

    renderModals(sd, y);

    function applySavedScrolls() {
      if (scBody > 0 && body && body.isConnected) body.scrollTop = scBody;
      if (scDrawer > 0 && drawer && drawer.isConnected) drawer.scrollTop = scDrawer;
      if (scMain > 0 && main && main.isConnected) main.scrollTop = scMain;
      if (scRoot > 0 && rootEl && rootEl.isConnected) rootEl.scrollTop = scRoot;
      if (scOv > 0 && overlayEl && overlayEl.isConnected) overlayEl.scrollTop = scOv;
      if (scModal > 0 && rootEl) {
        var nm = rootEl.querySelector('.we94-modal');
        if (nm) nm.scrollTop = scModal;
      }
    }
    applySavedScrolls();
    try { requestAnimationFrame(applySavedScrolls); } catch (e) {}
  }

  function onOpenEvent(ev) {
    var tab = (ev && ev.detail && ev.detail.tab) ? ev.detail.tab : 'plots';
    open(tab);
  }
  HOST.addEventListener('wm94:open-estate', onOpenEvent);
  HOST.addEventListener('keydown', onKeyDown);
  HOST.addEventListener('resize', syncViewport);
  try {
    if (HOST.visualViewport) {
      HOST.visualViewport.addEventListener('resize', syncViewport);
      HOST.visualViewport.addEventListener('scroll', syncViewport);
    }
  } catch (e) {}

  var api = {
    version: '3.1.0',
    open: open,
    close: close,
    /* 诊断/回归校验辅助 */
    toast: showToast,
    /* 预览校验辅助：允许一键切到任意阶位与昼夜查看地标落点 */
    previewStage: function (stageNum, tod) {
      var stg = Math.max(1, Math.min(4, Number(stageNum) || 1));
      persistChange(function (d) {
        var y = ENG.ensureYardState(d, DATA);
        y.阶段 = stg;
        y.星级 = stg === 1 ? 1 : (stg === 2 ? 3 : (stg === 3 ? 5 : 8));
        y.时段 = tod === '星夜' ? '星夜' : '晴昼';
        y.本周政令 = y.本周政令 || 'e_summer_cold';
        y.候选政令 = [];
        y.待处理事件 = null;
        y.行动力 = ENG.calcMaxAp(y, DATA, y.时段);
        (DATA.plots || []).forEach(function (p) {
          if (p.unlockStage <= stg && y.场地[p.id]) {
            y.场地[p.id].unlocked = true;
            y.场地[p.id].lv = Math.max(1, y.场地[p.id].lv || 1);
          }
        });
      }, '');
      UI.viewMode = 'panorama';
      UI.stageModal = false;
      UI.resultModal = null;
      render();
    },
    openStageModal: function () { UI.stageModal = true; render(); },
    media: MEDIA,
    destroy: function () {
      close();
      try { if (estateFxBind && estateFxBind.dispose) estateFxBind.dispose(); } catch (e) {}
      HOST.removeEventListener('wm94:open-estate', onOpenEvent);
      HOST.removeEventListener('keydown', onKeyDown);
      HOST.removeEventListener('resize', syncViewport);
      try {
        var uninj = typeof uninjectPrompts === 'function' ? uninjectPrompts : (HOST.TavernHelper && HOST.TavernHelper.uninjectPrompts);
        if (typeof uninj === 'function') uninj([ESTATE_INJECT_ID]);
      } catch (e) {}
      try { if (overlayEl && overlayEl.parentNode) overlayEl.parentNode.removeChild(overlayEl); } catch (e) {}
      overlayEl = null; rootEl = null; partCanvas = null;
    }
  };
  var estateFxBind = wm94BindFx(function () { return overlayEl; }, function (lv) {
    if (rootEl) rootEl.setAttribute('data-wm94-fx', lv);
    if (UI.open) { startParticles(); render(); }
  });
  HOST.WM94_ESTATE = api;
  window.WM94_ESTATE = api;

  if (window.__WM94_ESTATE_PREVIEW__) {
    open(window.__WM94_ESTATE_PREVIEW_TAB__ || 'plots');
  }
})();
