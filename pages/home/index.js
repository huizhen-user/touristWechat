const hero = {
  routeId: "去山里住几天",
  season: "AUTUMN 2026",
  duration: "3天2晚",
  title: "“我们要去哪里？”",
  subtitle: "去滇西，住进山风、村落和火塘里。",
  note: "这不是一趟赶路的行程，是给自己留几天，看山、走村、围着火塘慢慢吃饭。",
  highlight: "在这里，你不是游客，是被山风和灯火等着的归人。",
  metaLabel: "慢生活 · 村落灯火 · 土陶手作 · 山路徒步",
  spots: ["和顺", "银杏村", "松山", "土陶", "徒步"],
  schedule: [
    "D1 住进和顺，去看院落和土陶",
    "D2 去银杏村和松山，把脚步放慢一点",
    "D3 顺着瀑布往前走，晚上围着火塘吃饭"
  ],
  image: "../../assets/home-photos/hero-mountain.jpg",
  photoLabel: "WEST YUNNAN",
  photoTitle: "天黑以后，村子亮了"
};

const storySections = [
  {
    no: "02",
    icon: "🏔️",
    stamp: "D1",
    title: "先去看山，也去看灯火",
    desc: "白天看雪山和古镇的开阔，到了傍晚，再看村落一点一点亮起来。",
    photos: [
      {
        skin: "photo-terrace",
        size: "media-major",
        image: "../../assets/home-photos/first.jpg",
        title: "远山和屋檐",
        note: "把脚步先放慢"
      },
      {
        skin: "photo-dinner",
        size: "media-minor",
        image: "../../assets/home-photos/f1.jpg",
        title: "湖光落下来",
        note: "安静得刚刚好"
      }
    ]
  },
  {
    no: "03",
    icon: "🏺",
    stamp: "D1",
    title: "往村子里走，往生活里走",
    desc: "和顺的院落、土陶的泥、街巷里的烟火气，都不是摆出来的风景，是正在发生的日常。",
    photos: [
      {
        skin: "photo-craft",
        size: "media-major",
        image: "../../assets/home-photos/memorial-hall.jpg",
        title: "和顺的老院墙",
        note: "拐个弯就是故事"
      },
      {
        skin: "photo-indigo",
        size: "media-minor",
        image: "../../assets/home-photos/ref-pottery.jpg",
        title: "手上沾点泥",
        note: "慢慢捏出形状"
      }
    ]
  },
  {
    no: "04",
    icon: "🌿",
    stamp: "D2",
    title: "把季节也带进路上",
    desc: "雨后去采菌，林间看落叶，山里的时间不是按钟表走，是按风和光在变。",
    photos: [
      {
        skin: "photo-terrace",
        size: "media-major",
        image: "../../assets/home-photos/pickup-mushroom.jpg",
        title: "雨后上山",
        note: "弯下腰就有惊喜"
      },
      {
        skin: "photo-dinner",
        size: "media-minor",
        image: "../../assets/home-photos/leaves.jpg",
        title: "林间的秋意",
        note: "走着走着就慢了"
      }
    ]
  },
  {
    no: "05",
    icon: "🧭",
    stamp: "D3",
    title: "后半程，会更舍不得走",
    desc: "银杏村的金黄、松山的沉静、瀑布边的水声、火塘旁的热气，会把这趟滇西留得很久。",
    photos: [
      {
        skin: "photo-ginkgo",
        size: "media-half",
        image: "../../assets/home-photos/ref-ginkgo.jpg",
        title: "银杏落满地",
        note: "像进了秋天里"
      },
      {
        skin: "photo-stone",
        size: "media-half",
        image: "../../assets/home-photos/ref-songshan.jpg",
        title: "松山的风很静",
        note: "适合多停一会儿"
      },
      {
        skin: "photo-waterfall",
        size: "media-half",
        image: "../../assets/home-photos/ref-waterfall.jpg",
        title: "沿着水声往前",
        note: "脚步会自己慢下来"
      },
      {
        skin: "photo-fire",
        size: "media-half",
        image: "../../assets/home-photos/ref-fire.jpg",
        title: "晚上围火塘吃饭",
        note: "一坐下就不想起身"
      }
    ]
  }
];

const closing = {
  no: "06",
  title: "做几天山里人，把日子过慢一点。",
  desc: "这一步可以做成定制化入口，把银杏、土陶、松山和徒步重新组合成适合你的山居假期，给自己和家人留几天慢下来。",
  tags: ["慢生活", "村落灯火", "土陶手作", "山路徒步"],
  custom: {
    badge: "可定制行程",
    title: "把这趟山里生活，调成你自己的节奏",
    desc: "出行天数、入住风格、亲子陪伴、土陶手作和轻徒步比例，都可以按你的偏好微调。",
    items: ["2-5天灵活组合", "亲子 / 朋友 / 小团皆可", "民宿、手作、徒步自由搭配"]
  },
  contact: {
    title: "微信咨询",
    note: "扫码告诉我们你的出行时间、同行人群和偏好，我们来帮你细化这趟山里的慢旅行。",
    qrImage: "../../assets/contact/wechat-qr.png",
    qrLabel: "微信联系二维码",
    wechatId: "",
    helper: "支持定制时间、住宿、手作体验与徒步强度"
  }
};

Page({
  data: {
    statusBarHeight: 20,
    hero,
    storySections,
    closing
  },

  onLoad() {
    try {
      const windowInfo = wx.getWindowInfo
        ? wx.getWindowInfo()
        : wx.getSystemInfoSync();

      this.setData({
        statusBarHeight: windowInfo.statusBarHeight || 20
      });
    } catch (error) {
      this.setData({
        statusBarHeight: 20
      });
    }
  }
});
