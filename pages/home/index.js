const hero = {
  routeId: "TRIP 01",
  season: "AUTUMN 2026",
  duration: "3天2晚",
  title: "这次去滇西",
  subtitle: "先把银杏、松山、土陶和瀑布放进首页",
  note: "先看图，再慢慢定路线。",
  highlight: "雪山开场，村落落脚，手作和徒步收尾",
  spots: ["和顺", "银杏村", "松山", "土陶", "徒步"],
  schedule: ["D1 和顺 / 土陶", "D2 银杏 / 松山", "D3 瀑布 / 火塘"],
  image: "../../assets/home-photos/hero-mountain.jpg",
  photoLabel: "WEST YUNNAN",
  photoTitle: "第一眼滇西"
};

const storySections = [
  {
    no: "02",
    icon: "🏔️",
    stamp: "D1",
    title: "先把大景收进来",
    desc: "雪山、湖面、古镇，开场先看滇西的宽阔。",
    photos: [
      {
        skin: "photo-terrace",
        size: "media-major",
        image: "../../assets/home-photos/first.jpg",
        title: "雪山古镇",
        note: "屋檐下看远山"
      },
      {
        skin: "photo-dinner",
        size: "media-minor",
        image: "../../assets/home-photos/f1.jpg",
        title: "湖面倒影",
        note: "安静得很满"
      }
    ]
  },
  {
    no: "03",
    icon: "🏺",
    stamp: "D1",
    title: "再往村里走",
    desc: "和顺院落、土陶作坊，细节慢慢显出来。",
    photos: [
      {
        skin: "photo-craft",
        size: "media-major",
        image: "../../assets/home-photos/memorial-hall.jpg",
        title: "和顺院墙",
        note: "拐进去慢逛"
      },
      {
        skin: "photo-indigo",
        size: "media-minor",
        image: "../../assets/home-photos/ref-pottery.jpg",
        title: "土陶拉坯",
        note: "手上都是泥"
      }
    ]
  },
  {
    no: "04",
    icon: "🌿",
    stamp: "D2",
    title: "把季节也拍进去",
    desc: "雨后能采菌，林间一走就更慢。",
    photos: [
      {
        skin: "photo-terrace",
        size: "media-major",
        image: "../../assets/home-photos/pickup-mushroom.jpg",
        title: "雨后采菌",
        note: "蹲下来看看"
      },
      {
        skin: "photo-dinner",
        size: "media-minor",
        image: "../../assets/home-photos/leaves.jpg",
        title: "林间落叶",
        note: "走得更慢"
      }
    ]
  },
  {
    no: "05",
    icon: "🧭",
    stamp: "D3",
    title: "参考行程里还有这些",
    desc: "银杏村、松山、瀑布、火塘，后半程也很有记忆点。",
    photos: [
      {
        skin: "photo-ginkgo",
        size: "media-half",
        image: "../../assets/home-photos/ref-ginkgo.jpg",
        title: "银杏村",
        note: "一地金黄"
      },
      {
        skin: "photo-stone",
        size: "media-half",
        image: "../../assets/home-photos/ref-songshan.jpg",
        title: "松山记忆",
        note: "多看一会儿"
      },
      {
        skin: "photo-waterfall",
        size: "media-half",
        image: "../../assets/home-photos/ref-waterfall.jpg",
        title: "瀑布徒步",
        note: "沿水而上"
      },
      {
        skin: "photo-fire",
        size: "media-half",
        image: "../../assets/home-photos/ref-fire.jpg",
        title: "火塘夜食",
        note: "晚上最热闹"
      }
    ]
  }
];

const closing = {
  no: "06",
  title: "这一页先定气质，再去排路线。",
  desc: "如果继续往下做，就把银杏、土陶、松山、徒步分别展开。",
  tags: ["和顺", "银杏村", "土陶体验", "徒步线"]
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
