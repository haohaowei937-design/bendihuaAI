import type { InspirationCase } from "../services/api/types";

export const DEMO_INSPIRATION_CASES: InspirationCase[] = [
  {
    id: "case-coffee-1",
    title: "广州咖啡店常见玩法：把今日推荐讲成下午茶理由",
    industryId: "coffee",
    channelId: "rednote",
    contentTypeId: "daily-pick",
    city: "广州",
    sourceStyle: "广州咖啡店常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "把一杯饮品放进上班族下午茶场景，不只说产品名。",
    reusableDirection: "换成自己的主推饮品、价格和适合人群，做一条今日推荐。",
    recommendedParams: {
      channelId: "rednote",
      contentTypeId: "daily-pick",
      quickInput: "参考下午茶场景，写一条今天主推冰拿铁的图文"
    },
    exampleCopy: "下午三点想喝点清爽的，可以试试今天这杯冰拿铁。",
    coverText: "下午茶就喝这杯",
    posterSuggestion: "适合转成产品宣传图，突出产品名和价格。"
  },
  {
    id: "case-coffee-new-1",
    title: "本地咖啡店可参考玩法：新品上新先讲口感",
    industryId: "coffee",
    channelId: "rednote",
    contentTypeId: "new-arrival",
    city: "本地小店",
    sourceStyle: "本地小店可参考玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "新品不要只写上新，要讲第一口是什么感觉。",
    reusableDirection: "把新品名、口感、适合时间段换成自己的产品。",
    recommendedParams: {
      channelId: "rednote",
      contentTypeId: "new-arrival",
      quickInput: "写一条新品咖啡上新图文，重点讲口感和适合什么时间喝"
    },
    exampleCopy: "新上的这杯更清爽，甜度不高，适合不想喝太腻的人。",
    coverText: "新品上新",
    posterSuggestion: "适合转成产品宣传图，封面放新品名和一句口感。"
  },
  {
    id: "case-coffee-second-cup-1",
    title: "咖啡店优惠常见玩法：第二杯优惠讲成约朋友理由",
    industryId: "coffee",
    channelId: "moments",
    contentTypeId: "campaign",
    city: "佛山",
    sourceStyle: "佛山咖啡店常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "优惠不要只写打折，要给顾客一个带朋友来的理由。",
    reusableDirection: "换成自己的优惠规则，写给熟客和附近上班族看。",
    recommendedParams: {
      channelId: "moments",
      contentTypeId: "campaign",
      quickInput: "写一条第二杯优惠朋友圈，语气自然，适合熟客转发给朋友"
    },
    exampleCopy: "今天适合约个人来坐坐，第二杯有优惠，下午茶刚刚好。",
    coverText: "第二杯有优惠",
    posterSuggestion: "适合转成活动海报，把优惠规则和到店时间写清楚。"
  },
  {
    id: "case-coffee-office-1",
    title: "写字楼咖啡店常见玩法：上班族下午茶救场",
    industryId: "coffee",
    channelId: "douyin",
    contentTypeId: "daily-pick",
    city: "深圳",
    sourceStyle: "写字楼周边常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "用顾客当天的疲惫场景切入，比直接推饮品更容易被理解。",
    reusableDirection: "换成门店附近人群，比如老师、店员、上班族。",
    recommendedParams: {
      channelId: "douyin",
      contentTypeId: "daily-pick",
      quickInput: "写一条上班族下午茶图文，突出提神、清爽、离得近"
    },
    exampleCopy: "下午犯困的时候，不一定要硬撑，来一杯清爽的就能缓过来。",
    coverText: "下午犯困来一杯",
    posterSuggestion: "适合做今日推荐图，突出距离近和下午茶。"
  },
  {
    id: "case-coffee-store-daily-1",
    title: "街边咖啡店常见玩法：用店内日常拉近距离",
    industryId: "coffee",
    channelId: "moments",
    contentTypeId: "store-daily",
    city: "揭阳",
    sourceStyle: "本地小店可参考玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "发制作过程、店内角落和老板日常，让熟客觉得真实。",
    reusableDirection: "把今天店里的小事、产品细节、老板想说的话写进去。",
    recommendedParams: {
      channelId: "moments",
      contentTypeId: "store-daily",
      quickInput: "写一条咖啡店店内日常朋友圈，像老板自己发的"
    },
    exampleCopy: "今天店里不算忙，刚好把豆子重新整理了一遍，路过可以来坐坐。",
    coverText: "今天店里刚刚好",
    posterSuggestion: "适合做产品宣传图或店内日常图，少放促销词。"
  },
  {
    id: "case-coffee-checkin-1",
    title: "咖啡店打卡常见玩法：把顾客照片变成故事",
    industryId: "coffee",
    channelId: "rednote",
    contentTypeId: "customer-story",
    city: "厦门",
    sourceStyle: "游客打卡常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "顾客打卡不是只发照片，要补一句为什么值得来。",
    reusableDirection: "换成自己的门头、座位角落、顾客常点产品。",
    recommendedParams: {
      channelId: "rednote",
      contentTypeId: "customer-story",
      quickInput: "写一条顾客打卡图文，突出门店角落和推荐饮品"
    },
    exampleCopy: "最近很多人喜欢坐窗边这个位置，点一杯拿铁慢慢聊。",
    coverText: "这个角落很好拍",
    posterSuggestion: "适合做产品宣传图，配门店角落和主推饮品。"
  },
  {
    id: "case-coffee-menu-1",
    title: "咖啡店菜单/套餐常见玩法：把选择变简单",
    industryId: "coffee",
    channelId: "moments",
    contentTypeId: "daily-pick",
    city: "本地小店",
    sourceStyle: "菜单套餐可参考玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "菜单图要让顾客一眼知道今天点什么，不要把所有产品都塞满。",
    reusableDirection: "选 1-3 个主推套餐，写清产品名、价格和适合场景。",
    recommendedParams: {
      channelId: "moments",
      contentTypeId: "daily-pick",
      quickInput: "写一条咖啡店今日套餐推荐，适合转成菜单/套餐图"
    },
    exampleCopy: "今天不知道喝什么，可以直接照这个点：冰拿铁加小甜点。",
    coverText: "今日套餐推荐",
    posterSuggestion: "适合转成菜单/套餐图，展示产品名、价格和活动信息。"
  },
  {
    id: "case-coffee-festival-1",
    title: "咖啡店节日活动常见玩法：把节日变成到店理由",
    industryId: "coffee",
    channelId: "rednote",
    contentTypeId: "campaign",
    city: "杭州",
    sourceStyle: "节日活动常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "节日内容要讲仪式感，再把活动自然带出来。",
    reusableDirection: "替换成自己的节日、活动规则和主推饮品。",
    recommendedParams: {
      channelId: "rednote",
      contentTypeId: "campaign",
      quickInput: "写一条咖啡店节日活动图文，突出仪式感和到店优惠"
    },
    exampleCopy: "这个节日给自己一点小小的甜，带朋友来第二杯更划算。",
    coverText: "节日来杯甜的",
    posterSuggestion: "适合转成活动海报，突出节日名和优惠。"
  },
  {
    id: "case-women-1",
    title: "杭州女装店常见玩法：三张图讲清通勤穿搭",
    industryId: "women-clothing",
    channelId: "rednote",
    contentTypeId: "seasonal",
    city: "杭州",
    sourceStyle: "杭州女装店常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "女装案例先保留一条，方便后续扩充女装灵感库。",
    reusableDirection: "换成自己的通勤款、颜色和适合身材，做一条换季推荐。",
    recommendedParams: {
      channelId: "rednote",
      contentTypeId: "seasonal",
      quickInput: "写一条女装店换季通勤穿搭图文，突出显瘦和日常好搭"
    },
    exampleCopy: "换季不知道怎么搭，可以先从一件简单通勤外套开始。",
    coverText: "通勤这样搭",
    posterSuggestion: "适合转成产品宣传图，突出款式和适合场景。"
  },
  {
    id: "case-kids-new-1",
    title: "童装店常见玩法：新品上新先讲舒服耐穿",
    industryId: "kids-clothing",
    channelId: "rednote",
    contentTypeId: "new-arrival",
    city: "杭州",
    sourceStyle: "杭州童装店常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "童装新品要先讲妈妈关心的舒服、耐洗、好搭。",
    reusableDirection: "换成自己的新款、面料和适合年龄段。",
    recommendedParams: {
      channelId: "rednote",
      contentTypeId: "new-arrival",
      quickInput: "写一条童装新品上新图文，突出舒服耐穿和适合年龄"
    },
    exampleCopy: "这批新款摸起来软，日常上学穿也不挑场合。",
    coverText: "新品到店",
    posterSuggestion: "适合转成产品宣传图，突出尺码和适合年龄。"
  },
  {
    id: "case-kids-sun-1",
    title: "童装店夏季常见玩法：防晒套装讲清楚出门场景",
    industryId: "kids-clothing",
    channelId: "rednote",
    contentTypeId: "seasonal",
    city: "广州",
    sourceStyle: "夏季童装常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "夏季套装要讲出游、上学路上、户外玩耍这些具体场景。",
    reusableDirection: "换成自己的防晒衣、短裤、帽子组合。",
    recommendedParams: {
      channelId: "rednote",
      contentTypeId: "seasonal",
      quickInput: "写一条童装夏季防晒套装图文，突出出门防晒和舒服"
    },
    exampleCopy: "出门玩不想晒太狠，可以给孩子备一套轻薄防晒搭配。",
    coverText: "夏季防晒套装",
    posterSuggestion: "适合转成产品宣传图，展示套装名和适合场景。"
  },
  {
    id: "case-kids-school-1",
    title: "童装店开学季常见玩法：妈妈一眼看懂怎么买",
    industryId: "kids-clothing",
    channelId: "rednote",
    contentTypeId: "occasion",
    city: "深圳",
    sourceStyle: "开学季常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "开学季要把耐洗、舒服、活动方便讲清楚。",
    reusableDirection: "换成自己的上学套装、尺码段和活动价格。",
    recommendedParams: {
      channelId: "rednote",
      contentTypeId: "occasion",
      quickInput: "写一条童装店开学季图文，突出耐洗舒服和上学好搭"
    },
    exampleCopy: "开学前给孩子备两套耐洗的，上学穿舒服，妈妈也省心。",
    coverText: "开学这样穿",
    posterSuggestion: "适合转成菜单/套餐图，展示两套搭配和价格。"
  },
  {
    id: "case-kids-sibling-1",
    title: "童装店常见玩法：兄妹装/亲子装讲成拍照场景",
    industryId: "kids-clothing",
    channelId: "douyin",
    contentTypeId: "outfit",
    city: "成都",
    sourceStyle: "亲子穿搭常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "兄妹装不要只讲同款，要讲出游、生日、拍照时更出片。",
    reusableDirection: "换成自己的同色系、同图案或亲子搭配。",
    recommendedParams: {
      channelId: "douyin",
      contentTypeId: "outfit",
      quickInput: "写一条兄妹装亲子装图文，突出出游拍照好看"
    },
    exampleCopy: "周末出门想拍照好看，可以试试这组同色系兄妹装。",
    coverText: "兄妹这样穿",
    posterSuggestion: "适合转成产品宣传图，展示一套搭配和适合场景。"
  },
  {
    id: "case-kids-clearance-1",
    title: "童装店换季清仓常见玩法：价格之外讲尺码",
    industryId: "kids-clothing",
    channelId: "moments",
    contentTypeId: "clearance",
    city: "本地小店",
    sourceStyle: "换季清仓可参考玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "清仓不只喊低价，要告诉妈妈哪些尺码还齐。",
    reusableDirection: "换成自己的清仓款、剩余尺码和活动时间。",
    recommendedParams: {
      channelId: "moments",
      contentTypeId: "clearance",
      quickInput: "写一条童装换季清仓朋友圈，突出尺码和活动时间"
    },
    exampleCopy: "换季清一批夏款，部分尺码还挺齐，路过可以来挑。",
    coverText: "换季清仓",
    posterSuggestion: "适合转成活动海报，突出价格、尺码和时间。"
  },
  {
    id: "case-kids-mom-1",
    title: "童装店妈妈视角常见玩法：替妈妈说出顾虑",
    industryId: "kids-clothing",
    channelId: "rednote",
    contentTypeId: "outfit",
    city: "杭州",
    sourceStyle: "妈妈视角常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "用妈妈关心的问题开头，比如会不会闷、好不好洗、孩子爱不爱穿。",
    reusableDirection: "换成自己的面料、版型和孩子穿着场景。",
    recommendedParams: {
      channelId: "rednote",
      contentTypeId: "outfit",
      quickInput: "写一条妈妈视角童装推荐，突出舒服、好洗、孩子愿意穿"
    },
    exampleCopy: "给孩子买衣服，最怕好看但不舒服，这套日常穿更省心。",
    coverText: "妈妈会喜欢这套",
    posterSuggestion: "适合转成产品宣传图，突出面料和穿着场景。"
  },
  {
    id: "case-kids-age-1",
    title: "童装店搭配常见玩法：按年龄段推荐更好选",
    industryId: "kids-clothing",
    channelId: "moments",
    contentTypeId: "outfit",
    city: "宁波",
    sourceStyle: "年龄段搭配常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "不同年龄段关注点不一样，按年龄推荐能减少顾客选择困难。",
    reusableDirection: "换成 90-120、120-140 等门店常卖尺码段。",
    recommendedParams: {
      channelId: "moments",
      contentTypeId: "outfit",
      quickInput: "写一条童装不同年龄段搭配推荐，适合朋友圈熟客看"
    },
    exampleCopy: "3-5 岁选舒服好动的，6-8 岁可以多一点颜色搭配。",
    coverText: "按年龄这样选",
    posterSuggestion: "适合转成菜单/套餐图，按年龄段列推荐搭配。"
  },
  {
    id: "case-kids-festival-1",
    title: "童装店节日/场景常见玩法：把穿搭放进活动里",
    industryId: "kids-clothing",
    channelId: "rednote",
    contentTypeId: "occasion",
    city: "苏州",
    sourceStyle: "节日场景穿搭常见玩法",
    sourceType: "official",
    status: "published",
    learningPoint: "节日穿搭要讲幼儿园活动、亲子出游、拍照这些具体场景。",
    reusableDirection: "换成自己的节日款、颜色、尺码和活动搭配。",
    recommendedParams: {
      channelId: "rednote",
      contentTypeId: "occasion",
      quickInput: "写一条童装节日场景穿搭图文，突出拍照好看和日常也能穿"
    },
    exampleCopy: "节日活动想穿得精神一点，又不想太夸张，可以看这套。",
    coverText: "节日这样穿",
    posterSuggestion: "适合转成产品宣传图，突出场景和尺码。"
  }
];
