// 将数据存储在全局对象中
window.appData = {
    searchEngines: {
        baidu: {
            name: "百度",
            url: "https://www.baidu.com/s?wd=",
            icon: "fab fa-baidu"
        },
        sogou: {
            name: "搜狗",
            url: "https://www.sogou.com/web?query=",
            icon: "fas fa-search"
        },
        bing: {
            name: "必应",
            url: "https://www.bing.com/search?q=",
            icon: "fab fa-bing"
        },
        google: {
            name: "谷歌",
            url: "https://www.google.com/search?q=",
            icon: "fab fa-google"
        },
        yandex: {
            name: "Yandex",
            url: "https://yandex.com/search/?text=",
            icon: "fab fa-yandex"
        },
        bilibili: {
            name: "哔哩哔哩",
            url: "https://search.bilibili.com/all?keyword=",
            icon: "fab fa-bilibili"
        }
    },
    subtagMap: {
        "全部资源": ["全部"],
        "推荐": ["全部", "综合", "导航类", "交流"],
        "二次元": ["全部", "动漫", "动漫APP", "漫画", "漫画APP", "小说", "小说APP"],
        "影视": ["全部", "电影电视", "影视APP", "纪录片", "字幕组", "直播", "剪辑素材"],
        "云盘": ["全部", "云盘社区", "云盘搜索", "资源分享"],
        "磁力": ["全部", "磁力搜索", "BT动漫", "磁力APP"],
        "美女": ["全部", "图片", "视频"],
        "壁纸": ["全部", "综合", "电脑壁纸", "动态壁纸", "动漫壁纸"],
        "音乐": ["全部", "音乐网站", "白噪音", "音乐资源", "音乐APP"],
        "电子书": ["全部", "电子书平台", "资源"],
        "学习": ["全部", "中小学", "大学", "公开课", "外语学习", "拍摄剪辑"],
        "软件": ["全部", "软件资源", "软件站"],
        "游戏": ["全部", "游戏资源", "游戏网站", "在线游戏"],
        "工作": ["全部", "PPT", "简历"],
        "生活": ["全部", "兴趣", "情感"]

    },
    websites: [
        // 这里添加您的资源数据
        // 示例：
        {
            name: "小爆虾书签",
            url: "https://pan.quark.cn/s/0c5371fb4fbd",
            description: "8000多个网站，直接导入浏览器使用",
            tag: "推荐",
            subtag: "综合"
        },
        {
            name: "小爆虾APP",
            url: "https://pan.quark.cn/s/746a23c1b9b8",
            description: "小爆虾APP是一个提供资源导航的应用程序",
            tag: "推荐",
            subtag: "综合"
        },


        {
            name: "交流群",
            url: "https://flowus.cn/share/7ae84548-617b-4691-964e-3e101097ca37?code=BHPCZX",
            description: "资源交流群",
            tag: "推荐",
            subtag: "交流"
        },
        {
            name: "B站@kizzor",
            url: "https://space.bilibili.com/92050848",
            description: "我的B站主页",
            tag: "推荐",
            subtag: "交流"
        },

        {
            name: "知乎@kizzor",
            url: "https://www.zhihu.com/people/45-16-25-87",
            description: "我的知乎主页",
            tag: "推荐",
            subtag: "交流"
        },

        {
            name: "动漫导航",
            url: "https://xiaobaoxia.com/acg.html",
            description: "二次元资源导航平台",
            tag: "推荐",
            subtag: "导航类"
        },
        {
            name: "阅读导航",
            url: "https://xiaobaoxia.com/yuedu.html",
            description: "电子书资源大全导航平台",
            tag: "推荐",
            subtag: "导航类"
        },
        {
            name: "公考导航",
            url: "https://xiaobaoxia.com/gk.html",
            description: "公考资源导航平台",
            tag: "推荐",
            subtag: "导航类"
        },
        {
            name: "壁纸导航",
            url: "https://yujpg.com/",
            description: "壁纸资源大全导航平台",
            tag: "推荐",
            subtag: "导航类"
        },
        {
            name: "工具集",
            url: "https://xiaobaoxia.com/tool.html",
            description: "在线工具大全导航平台",
            tag: "推荐",
            subtag: "导航类"
        },
        {
            name: "游戏站",
            url: "https://xiaobaoxia.com/game.html",
            description: "游戏资源大全导航平台",
            tag: "推荐",
            subtag: "导航类"
        },
        // 二次元

        {
            name: "小爆虾次元站",
            url: "https://xiaobaoxia.com/acg.html",
            description: "专注于ACG领域的动漫资源平台，提供动漫在线观看服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "橘子动漫",
            url: "https://www.jzacg.com",
            description: "提供各类动漫作品在线观看的平台，涵盖热门新番与经典老番",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "AGE动漫",
            url: "https://www.agedm.org",
            description: "专注于动漫资源分享的平台，提供高清动漫在线观看服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "异世界动漫",
            url: "https://www.dmmiku.com",
            description: "汇聚异世界题材及各类动漫作品的在线观看平台",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "動畫線上看",
            url: "https://anime1.me",
            description: "提供动漫在线观看服务的平台，更新及时，资源丰富",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "稀饭动漫",
            url: "https://dick.xfani.com",
            description: "提供动漫在线观看的平台，涵盖多种题材动漫资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "饭团动漫",
            url: "https://acgfta.com",
            description: "以动漫在线观看为主要服务的平台，聚集各类热门动漫作品",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "樱之空动漫",
            url: "https://www.skr2.cc",
            description: "提供动漫在线观看服务，包含新番、完结番等多种动漫资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "番组放送",
            url: "https://bgmlist.com",
            description: "专注于番组信息展示与动漫资源分享的平台",
            tag: "二次元",
            subtag: "番组资讯"
        },
        {
            name: "次元派对",
            url: "https://www.acg.party",
            description: "ACG爱好者的聚合平台，提供动漫等相关资源与交流空间",
            tag: "二次元",
            subtag: "综合社区"
        },
        {
            name: "趣动漫",
            url: "https://www.qdm66.com",
            description: "提供动漫在线观看服务的平台，资源涵盖各类热门作品",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "佩可爱动漫",
            url: "https://pekolove.com",
            description: "以动漫在线观看为核心的平台，更新各类动漫新番资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "咕咕番",
            url: "https://www.gugu3.com/",
            description: "提供动漫在线观看服务，包含丰富的动漫番剧资源",
            tag: "二次元",
            subtag: "动漫"
        },

        {
            name: "番薯动漫",
            url: "https://www.fsdm02.com",
            description: "提供动漫在线观看的平台，聚集各类热门与经典动漫作品",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "MX动漫",
            url: "https://www.mxdm.xyz/",
            description: "动漫在线观看平台，提供多种题材动漫资源供用户观看",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "MX动漫",
            url: "https://www.mxdm9.cc/",
            description: "专注于动漫在线播放的平台，更新热门动漫新番内容",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "久久动漫",
            url: "http://www.995dm.com/",
            description: "提供动漫在线观看服务，包含大量动漫作品资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "酷酷兔",
            url: "http://kukutu8.top/",
            description: "动漫在线观看平台，提供各类动漫番剧的在线播放服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "girigiri愛動漫",
            url: "https://anime.girigirilove.com/",
            description: "提供动漫在线观看服务的平台，涵盖多种动漫题材",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "AcFun",
            url: "https://www.acfun.cn/",
            description: "知名弹幕视频平台，包含动漫、影视、游戏等多种内容",
            tag: "二次元",
            subtag: "综合视频"
        },
        {
            name: "MuteFun动漫网站",
            url: "https://www.mute01.com/",
            description: "专注于动漫资源的在线观看平台，提供高清动漫内容",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "漫搜搜",
            url: "https://msousou.vip/",
            description: "动漫资源搜索与在线观看平台，方便用户查找动漫作品",
            tag: "二次元",
            subtag: "搜索观看"
        },
        {
            name: "Bangumi",
            url: "https://bangumi.tv/",
            description: "动漫、游戏等ACG作品的数据库与社区平台，提供资讯与评分",
            tag: "二次元",
            subtag: "资讯社区"
        },
        {
            name: "NT动漫",
            url: "https://www.ntdm9.com/",
            description: "动漫在线观看平台，更新热门动漫新番及经典作品",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "虾皮动漫",
            url: "https://xiapidm.com/",
            description: "提供动漫在线观看服务的平台，包含多种题材动漫资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "花子动漫",
            url: "https://www.huazidm.com/",
            description: "动漫在线观看平台，聚集各类热门动漫作品供用户观看",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "柒番",
            url: "https://www.qifun.cc/",
            description: "提供动漫在线观看服务，更新及时，资源丰富多样",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "OmoFun",
            url: "https://omofuns.xyz/",
            description: "动漫在线观看平台，提供高清动漫番剧在线播放服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "菲特动漫",
            url: "https://fitacg.com/",
            description: "专注于动漫资源的在线观看平台，涵盖热门新番与经典作品",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "路漫漫 1",
            url: "https://dm.g916.com",
            description: "动漫在线观看平台，提供各类动漫作品的在线播放服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "路漫漫 2",
            url: "https://www.lmm82.com/",
            description: "提供动漫在线观看服务的平台，资源丰富多样",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "风车动漫",
            url: "https://dm530.org/",
            description: "知名动漫在线观看平台，提供大量动漫番剧资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "动漫岛 1",
            url: "https://www.dmand5.com/",
            description: "动漫资源在线观看平台，聚集热门动漫作品",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "动漫岛 2",
            url: "https://rentry.org/dmd8",
            description: "动漫在线观看平台，提供各类动漫番剧的观看服务",
            tag: "二次元",
            subtag: "动漫"
        },

        {
            name: "M站（哔咪动漫）",
            url: "https://www.bimiacg14.net/",
            description: "动漫在线观看平台，包含丰富的动漫番剧资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "奇奇动漫",
            url: "https://qiqidm7.com/",
            description: "提供动漫在线观看服务的平台，更新各类动漫作品",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "次元狗动漫",
            url: "https://www.acgndog.com/",
            description: "ACG动漫资源平台，提供动漫在线观看等服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "动漫妖",
            url: "https://www.dmyao.com/",
            description: "动漫在线观看平台，聚集各类热门与经典动漫作品",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "风之动漫",
            url: "https://www.fffdm.com/",
            description: "提供动漫在线观看服务，包含多种题材动漫资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "奇米奇米",
            url: "https://www.qimiqimi.net/",
            description: "动漫在线观看平台，提供高清动漫番剧在线播放",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "Animeko",
            url: "https://myani.org/",
            description: "动漫资源平台，提供动漫在线观看等相关服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "五弹幕",
            url: "https://www.5dm.link/",
            description: "带有弹幕功能的动漫在线观看平台",
            tag: "二次元",
            subtag: "弹幕观看"
        },
        {
            name: "新世界动漫",
            url: "http://www.x4jdm.top/",
            description: "动漫在线观看平台，提供各类动漫作品的在线播放服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "次元城 1",
            url: "https://www.cycanime.com/",
            description: "次元文化聚合平台，提供动漫在线观看等服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "次元城 2",
            url: "https://www.cycani.org/",
            description: "专注于动漫资源的平台，提供动漫在线观看服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "奇漫岛",
            url: "https://www.qimandao.com/",
            description: "动漫在线观看平台，聚集各类热门动漫番剧资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "XDM动漫",
            url: "https://www.xuandm.com/",
            description: "提供动漫在线观看服务的平台，资源丰富多样",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "橘子动漫",
            url: "https://www.mgnacg.com/",
            description: "动漫在线观看平台，提供热门动漫番剧在线播放",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "Anime1.me",
            url: "https://anime1.me/",
            description: "提供动漫在线观看服务的平台，更新及时",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "趣动漫",
            url: "https://www.qdm8.com/",
            description: "动漫在线观看平台，涵盖多种题材动漫作品",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "NT动漫",
            url: "https://www.ntdm9.com/",
            description: "提供动漫在线观看服务，更新热门动漫新番内容",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "拉拉动漫",
            url: "https://www.acglala.cc/",
            description: "ACG动漫资源平台，提供动漫在线观看等服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "233动漫",
            url: "https://www.661dm.com/",
            description: "动漫在线观看平台，提供各类动漫番剧的在线播放",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "P站番剧聚集地",
            url: "https://tv.pilipili6.top/",
            description: "聚集番剧资源的平台，提供动漫在线观看服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "Anime Tosho",
            url: "https://animetosho.org/",
            description: "动漫资源分享与索引平台，提供动漫相关资源下载索引",
            tag: "二次元",
            subtag: "资源索引"
        },
        {
            name: "MUTE FUN",
            url: "https://www.mutean.com/",
            description: "动漫在线观看平台，提供高清动漫番剧观看服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "樱花动漫",
            url: "https://www.295yhw.com/",
            description: "知名动漫在线观看平台，提供大量动漫番剧资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "樱花动漫",
            url: "http://yhdm93.com/",
            description: "提供动漫在线观看服务的平台，涵盖热门新番与经典作品",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "樱花动漫",
            url: "http://yhdm114.com/",
            description: "动漫在线观看平台，更新及时，资源丰富",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "樱花动漫",
            url: "http://yhdm115.com/",
            description: "专注于动漫在线播放的平台，提供多种题材动漫资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "樱花动漫",
            url: "http://yhdm95.com/",
            description: "动漫在线观看平台，聚集各类热门动漫作品",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "樱花动漫",
            url: "http://www.yhdm62.com/",
            description: "提供动漫在线观看服务，包含大量动漫番剧内容",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "樱花动漫",
            url: "https://www.yinhuadm.vip/",
            description: "动漫在线观看平台，提供高清动漫番剧在线播放",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "樱花动漫",
            url: "https://yhdm.one/",
            description: "知名动漫在线观看平台，更新热门动漫新番资源",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "风车动漫",
            url: "https://fengchedmp.com/",
            description: "动漫在线观看平台，提供各类动漫作品的在线播放服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "风车动漫",
            url: "http://www.xdm530.com/",
            description: "专注于动漫在线观看的平台，资源丰富多样",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "风车动漫",
            url: "http://www.tastingtastes.com/",
            description: "提供动漫在线观看服务的平台，包含热门动漫番剧",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "AkiAnime",
            url: "https://www.akianime.cc/",
            description: "动漫资源平台，提供动漫在线观看等相关服务",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "AkiAnime",
            url: "https://www.akianime.com/",
            description: "动漫在线观看平台，聚集各类动漫作品供用户观看",
            tag: "二次元",
            subtag: "动漫"
        },
        {
            name: "嗷呜动漫",
            url: "https://www.aowu.tv/",
            description: "提供动漫在线观看服务的平台，更新热门动漫新番内容",
            tag: "二次元",
            subtag: "动漫"
        },



        {
            "name": "凛冬动漫",
            "url": "https://pan.quark.cn/s/8d4578a1d014",
            "description": "一个免费无广追番神器，内置弹幕，多路线可切换，资源挺丰富的",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "动漫软件大合集",
            "url": "https://pan.quark.cn/s/50a66fb1a4dd",
            "description": "包含多款动漫相关软件的合集资源",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "囧次元",
            "url": "https://pan.quark.cn/s/ed20a061306b",
            "description": "好用的追番神器，去广告纯净版",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "OmoFun v1.1.0",
            "url": "https://pan.quark.cn/s/1c18e68eca52",
            "description": "提供丰富的动漫资源，无广告绿色版",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "DuoFun 1.0.3",
            "url": "https://pan.quark.cn/s/1248633262a7",
            "description": "免费动漫追番，去广告解锁会员纯净版",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "NyaFun动漫",
            "url": "https://pan.quark.cn/s/1be5fd35ec1e",
            "description": "永久解锁，免费纯净无限制的动漫追番工具",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "MiFun v5.1",
            "url": "https://pan.quark.cn/s/4688a9056e51",
            "description": "免费动漫追番，收集了大量的动漫资源，去广告纯净版",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "heibai弹幕_1.5.6.3",
            "url": "https://pan.quark.cn/s/ec4a4bac1ba3",
            "description": "支持弹幕功能的工具，去广告版",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "次元站 v1.2.4.5",
            "url": "https://pan.quark.cn/s/982b925ce8f3",
            "description": "海量的二次元动漫视频资源，去广告纯净版",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "bilimiao_2.3.9",
            "url": "https://pan.quark.cn/s/5e2d49e9c7c5",
            "description": "第三方哔哩工具，最强番剧下载神器",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "打驴动漫 v1.0.3.5",
            "url": "https://pan.quark.cn/s/4c1f1a148f44",
            "description": "专注于动漫观看的工具，提供动漫追番服务",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "动漫软件合集",
            "url": "https://pan.quark.cn/s/7170dc15a462",
            "description": "整理汇总的多款动漫相关软件资源包",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "oneAnime 1.2.8",
            "url": "https://pan.quark.cn/s/e9f899e0928e",
            "description": "支持PC、MAC、安卓多平台的看番软件",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "emoFun动漫v2.1.7",
            "url": "https://pan.quark.cn/s/1e5e8511c8f0",
            "description": "动漫追番工具，纯净版",
            "tag": "二次元",
            "subtag": "动漫APP"
        },
        {
            "name": "稀饭动漫_3.3.1.apk",
            "url": "https://pan.quark.cn/s/ad4391e7956c",
            "description": "安卓端动漫观看软件，去广告版",
            "tag": "二次元",
            "subtag": "动漫APP"
        },



        {
            name: "搜漫",
            url: "https://www.hisoman.com",
            description: "专注于漫画资源搜索与在线阅读的平台，提供丰富漫画作品",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "漫自由",
            url: "https://www.mhx12.com/",
            description: "提供漫画在线阅读服务的平台，涵盖多种题材漫画资源",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "漫客栈",
            url: "https://www.mkzhan.com",
            description: "知名漫画阅读平台，聚集大量原创及热门漫画作品",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "动漫屋",
            url: "https://www.dm5.com",
            description: "提供漫画在线阅读服务，包含各类热门漫画资源",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "动漫之家",
            url: "https://www.idmzj.com",
            description: "综合性动漫漫画平台，提供漫画在线阅读与资讯服务",
            tag: "二次元",
            subtag: "综合平台"
        },
        {
            name: "动漫之家",
            url: "https://comic.idmzj.com",
            description: "动漫之家旗下漫画专项频道，专注于漫画在线阅读",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "漫本",
            url: "https://www.manben.com",
            description: "漫画在线阅读平台，提供多种题材漫画作品供用户阅读",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "好国漫",
            url: "https://www.haoguoman.net/category",
            description: "专注于国产漫画的在线阅读平台，聚集优质国漫资源",
            tag: "二次元",
            subtag: "国漫专区"
        },
        {
            name: "Kox漫画",
            url: "https://mox.moe",
            description: "提供漫画在线阅读服务的平台，涵盖各类漫画资源",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "看漫画",
            url: "https://www.kanman.com",
            description: "漫画在线阅读平台，更新及时，资源丰富多样",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "叭嗒",
            url: "https://www.iqiyi.com/manhua",
            description: "爱奇艺旗下漫画平台，提供正版漫画在线阅读服务",
            tag: "二次元",
            subtag: "正版阅读"
        },
        {
            name: "咪咕新空",
            url: "https://www.migudm.cn",
            description: "咪咕旗下漫画平台，提供各类漫画在线阅读服务",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "吾爱看漫画",
            url: "https://5ikmh.ink",
            description: "漫画在线阅读平台，聚集热门漫画作品供用户观看",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "世纪漫画",
            url: "https://www.manhua111.com/",
            description: "提供漫画在线阅读服务的平台，包含丰富漫画资源",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "咚漫",
            url: "https://www.dongmanmanhua.cn",
            description: "专注于漫画阅读的平台，涵盖国内外热门漫画作品",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "MOXI动漫",
            url: "http://www.moxidongman.com",
            description: "提供漫画与动漫资源的平台，支持漫画在线阅读",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "SF漫画",
            url: "https://manhua.sfacg.com",
            description: "SF轻小说旗下漫画平台，提供漫画在线阅读服务",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "知音漫客",
            url: "https://www.zymk.cn",
            description: "知名漫画平台，聚集大量原创漫画与热门作品",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "极速漫画",
            url: "https://www.1kkk.com",
            description: "以快速更新为特色的漫画在线阅读平台",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "古风漫画网",
            url: "https://www.gufengmh9.com",
            description: "专注于古风题材漫画的在线阅读平台，聚集优质古风漫画资源",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "包子漫画",
            url: "https://cn.baozimh.com",
            description: "漫画在线阅读平台，提供各类漫画作品在线观看",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "漫漫漫画",
            url: "https://www.manmanapp.com",
            description: "专注于漫画阅读的平台，包含多种题材漫画资源",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "二次元動漫",
            url: "https://www.2animx.com",
            description: "二次元综合平台，提供漫画在线阅读等服务",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "快看漫画",
            url: "https://www.kuaikanmanhua.com",
            description: "知名漫画阅读平台，以原创漫画和热门作品为主",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "古古漫画",
            url: "http://www.gugu5.com",
            description: "漫画在线阅读平台，提供各类漫画资源供用户阅读",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "萌享",
            url: "https://moeshare.cc/thread-htm-fid-6.html",
            description: "二次元社区旗下漫画板块，提供漫画分享与阅读服务",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "哔哩哔哩漫画",
            url: "https://manga.bilibili.com",
            description: "B站旗下漫画平台，提供正版漫画在线阅读服务",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "漫画精选",
            url: "https://www.manhuajingxuan.com/",
            description: "精选优质漫画的在线阅读平台，聚集热门漫画作品",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "漫画下载",
            url: "http://www.zip-rar.com",
            description: "提供漫画资源下载服务的平台，支持漫画离线阅读",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "笨狗漫画",
            url: "https://www.bengou.co/",
            description: "漫画在线阅读平台，包含各类热门漫画资源",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "皮皮漫画",
            url: "http://www.pipiman.com/",
            description: "提供漫画在线阅读服务的平台，资源丰富多样",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "酷漫熊",
            url: "https://www.kumanxiong.org/",
            description: "漫画在线阅读平台，聚集热门漫画作品供用户观看",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "雲漫社",
            url: "https://www.yms88.cc/",
            description: "漫画资源平台，提供漫画在线阅读服务",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "次元狗",
            url: "https://www.acgndog.com/",
            description: "ACG综合平台，提供漫画在线阅读与动漫资源服务",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "COLAMANGA",
            url: "https://www.colamanga.com/",
            description: "漫画在线阅读平台，涵盖多种题材漫画作品",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "G站漫畫",
            url: "https://godamh.com/",
            description: "提供漫画在线阅读服务的平台，包含各类漫画资源",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "Komiic漫畫",
            url: "https://komiic.com/",
            description: "漫画在线阅读平台，更新及时，资源丰富",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "日本漫畫",
            url: "http://yymanhua.com/",
            description: "专注于日本漫画的在线阅读平台，聚集日系漫画资源",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "新新漫画",
            url: "https://www.77mh.com/index.html",
            description: "漫画在线阅读平台，提供各类热门漫画作品阅读",
            tag: "二次元",
            subtag: "漫画"
        },
        {
            name: "猪猪漫画",
            url: "https://cn.zhuzhumh.com/",
            description: "漫画在线阅读平台，包含丰富的漫画资源供用户观看",
            tag: "二次元",
            subtag: "漫画"
        },


        {
            "name": "27 款漫画软件",
            "url": "https://pan.quark.cn/s/833d69cafbf8",
            "description": "27 款精选看漫画软件 (更新，纯白嫖版)",
            "tag": "二次元",
            "subtag": "漫画APP"
        },
        {
            "name": "画世界Pro",
            "url": "https://pan.baidu.com/s/1UUby0il2Qc-w-tKylFjPFw?pwd=1234",
            "description": "解锁会员版，包含各种绘画功能",
            "tag": "二次元",
            "subtag": "漫画APP"
        },
        {
            "name": "云漫 v2.5.4",
            "url": "https://pan.quark.cn/s/5a01b36747fe",
            "description": "免费无广告，内置数十个阅读源，热门漫画同步更新",
            "tag": "二次元",
            "subtag": "漫画APP"
        },
        {
            "name": "pixiv漫画",
            "url": "https://pan.quark.cn/s/a32200a4da80",
            "description": "提供pixiv平台相关漫画资源的工具",
            "tag": "二次元",
            "subtag": "漫画APP"
        },
        {
            "name": "拷贝漫画_2.2.3",
            "url": "https://pan.quark.cn/s/7aef45761237",
            "description": "看漫画工具，去广告版",
            "tag": "二次元",
            "subtag": "漫画APP"
        },
        {
            "name": "酷漫熊_1.0.2",
            "url": "https://pan.quark.cn/s/9f60fc1850d5",
            "description": "看漫画工具，去广告版",
            "tag": "二次元",
            "subtag": "漫画APP"
        },
        {
            "name": "猫番阅读_1.4.5",
            "url": "https://pan.quark.cn/s/043fc781fe26",
            "description": "专注于漫画阅读的工具",
            "tag": "二次元",
            "subtag": "漫画APP"
        },
        {
            "name": "Kotatsu漫画_7.4",
            "url": "https://pan.baidu.com/s/1s5Li8Q8tM8Fp9ZsU8Ya7Tw?pwd=1234",
            "description": "提供漫画阅读服务的工具",
            "tag": "二次元",
            "subtag": "漫画APP"
        },
        {
            "name": "全是漫画 v1.2.0",
            "url": "https://pan.quark.cn/s/213cd96f16c9",
            "description": "免费无广告，支持聚合搜索上百个漫画源的看漫画工具",
            "tag": "二次元",
            "subtag": "漫画APP"
        },
        {
            "name": "漫画软件+网站",
            "url": "https://pan.quark.cn/s/45f9713b8290",
            "description": "包含漫画软件与漫画相关网站资源的合集",
            "tag": "二次元",
            "subtag": "漫画APP"
        },




        {
            name: "八零电子书",
            url: "https://txt80.cc",
            description: "支持TXT小说下载的平台，提供各类小说资源下载服务",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "啃书网小说22W本",
            url: "https://pan.quark.cn/s/868b60f33d6b",
            description: "包含640G夸克网盘资源的小说聚合平台，提供大量小说资源",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "快书网",
            url: "https://www.kuaishu5.com",
            description: "提供小说在线阅读服务的平台，资源丰富多样",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "铅笔小说",
            url: "https://www.23qb.com",
            description: "小说在线阅读平台，涵盖多种题材网络小说",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "飞速中文网",
            url: "https://m.feibzw.com/",
            description: "中文小说阅读平台，支持在线阅读各类小说作品",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "奇书网",
            url: "https://www.qishu.vip",
            description: "提供小说在线阅读服务的平台，聚集热门网络小说",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "书书屋",
            url: "https://www.shushuwuxs.com",
            description: "小说在线阅读平台，包含大量网络小说资源",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "番茄小说",
            url: "https://fanqienovel.com",
            description: "知名免费小说阅读平台，提供海量正版小说在线阅读",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "趣阅小说网",
            url: "https://quyuewang.cn/",
            description: "专注于小说阅读的平台，提供各类热门小说资源",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "恒幻中文网",
            url: "http://www.henghuan.com/",
            description: "男频小说爱好者的天堂，聚集大量男性向网络小说",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "栀子欢文学网",
            url: "http://www.zhizihuan.com/",
            description: "言情小说的温馨港湾，专注于女性言情小说阅读",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "暗夜文学网",
            url: "http://www.anyew.cn/",
            description: "提供灵异、悬疑、科幻、玄幻、仙侠等多类型免费小说在线阅读",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "粉色书城",
            url: "http://www.fensebook.com/",
            description: "女性精品小说的聚集地，专注于女性向小说内容",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "知轩藏书",
            url: "https://zxcs.info/",
            description: "校对全本TXT小说下载网，提供高质量TXT小说下载",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "我不是盐神",
            url: "https://onehu.xyz",
            description: "专注于知乎小说内容的阅读平台，提供知乎风格小说",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "点点小说",
            url: "https://www.dd123.cc/",
            description: "小说在线阅读平台，更新及时，涵盖多种题材",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "明月书阁",
            url: "https://skybook.pages.dev/",
            description: "提供小说在线阅读服务的平台，资源丰富",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "宝书网",
            url: "https://www.baoshu7.com/",
            description: "小说在线阅读平台，聚集各类热门网络小说",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "龙凤互联",
            url: "https://www.bsskvv.shop/",
            description: "提供TXT精校小说下载阅读服务的平台",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "33 小说网",
            url: "http://hk.jxtyun.com",
            description: "小说在线阅读平台，提供各类网络小说资源",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "爱书小说网",
            url: "https://www.ayshu.com",
            description: "专注于小说阅读的平台，包含大量热门小说作品",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "啃书网",
            url: "http://www.helloworldone.com/",
            description: "网络小说阅读网，提供各类小说在线阅读服务",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "推书君",
            url: "https://www.tuishujun.com",
            description: "网络小说推荐平台，为用户推荐优质小说作品",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "书享家",
            url: "https://www.shuxiangjia.cc",
            description: "小说阅读网，提供各类网络小说在线阅读",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "轻之文库",
            url: "https://www.linovel.net/",
            description: "专注于轻小说的阅读平台，聚集大量轻小说资源",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "魔笔小说",
            url: "https://mobinovels.com",
            description: "轻小说阅读平台，提供各类轻小说在线阅读",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "SF轻小说",
            url: "https://book.sfacg.com",
            description: "知名轻小说平台，提供原创及翻译轻小说阅读",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "次元姬",
            url: "https://www.ciyuanji.com",
            description: "专注于轻小说的阅读平台，包含多种题材轻小说",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "哔哩轻小说",
            url: "https://www.linovelib.com",
            description: "B站关联轻小说平台，提供轻小说在线阅读服务",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "哔哩轻小说",
            url: "https://www.bilinovel.com",
            description: "专注于轻小说的阅读平台，资源丰富多样",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "鲸云轻小说",
            url: "https://book.jyacg.com",
            description: "轻小说阅读平台，提供各类热门轻小说作品",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "神凑轻小说",
            url: "http://www.shencou.com/",
            description: "轻小说在线阅读平台，聚集大量轻小说资源",
            tag: "二次元",
            subtag: "小说"
        },
        {
            name: "萌萌星空",
            url: "http://hanbao521.com/",
            description: "轻小说阅读平台，提供各类轻小说在线阅读服务",
            tag: "二次元",
            subtag: "小说"
        },


        {
            "name": "21 款免费小说软件",
            "url": "https://pan.quark.cn/s/d9eeea0aa807",
            "description": "21 款免费看小说软件 (内置各大平台书源)",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "27 款免费小说软件",
            "url": "https://pan.quark.cn/s/5f0871b9fa4e",
            "description": "27 款最新免费看小说软件",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "灵狐小说",
            "url": "https://pan.quark.cn/s/e993c1281f35",
            "description": "覆盖全网书籍，无需导入，支持换源的小说阅读工具",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "云风阅读V1.7.apk",
            "url": "https://pan.quark.cn/s/9dc0f080c0ef",
            "description": "永久免费！全网小说任你看的安卓端小说阅读器",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "云上书阁1.0版.apk",
            "url": "https://pan.quark.cn/s/089679f10f03",
            "description": "安卓端小说阅读软件，全网热门小说都有",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "东南小说.apk",
            "url": "https://pan.quark.cn/s/29776f56a8ec",
            "description": "安卓端小说阅读工具，无广告版",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "淘小说_10.8.3.apk",
            "url": "https://pan.quark.cn/s/27fd35433184",
            "description": "安卓端小说阅读软件，纯净版",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "笔趣阁纯净版",
            "url": "https://pan.baidu.com/s/1JZNNdaPvSSi02E9N-_Wf2Q?pwd=fta9",
            "description": "笔趣阁系列小说阅读器，去广告版",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "小说软件合集",
            "url": "https://pan.quark.cn/s/21fbf9005e6b",
            "description": "整理汇总的多款免费小说阅读软件资源包",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "开源阅读3.0",
            "url": "https://pan.quark.cn/s/3c800520c651",
            "description": "包含原版、去除书源限制版、内置书源版及2024.8月书源的小说阅读工具",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "小说迷v2.0.8",
            "url": "https://pan.quark.cn/s/e540bacc342f",
            "description": "纯净版，免费的小说阅读器软件",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "小书包v24.08.01",
            "url": "https://pan.quark.cn/s/1cdcfaec9f64",
            "description": "免费版小说神器，2000+书源免费看，内置听书功能",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "笔趣阁开心版",
            "url": "https://pan.quark.cn/s/83bcb72191f4",
            "description": "笔趣阁系列小说阅读工具，提供免费小说阅读服务",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "简单阅读_v1.24",
            "url": "https://pan.quark.cn/s/3d68b6b5b994",
            "description": "专注于小说阅读的工具，主打简洁阅读体验",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "悬疑推理小说合集",
            "url": "https://pan.quark.cn/s/d39d085533e8",
            "description": "汇总各类悬疑推理题材小说资源的合集",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "笔趣阁完美版",
            "url": "https://pan.quark.cn/s/f2ee123893b1",
            "description": "笔趣阁系列小说阅读器，完美版功能优化",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "書庫_v3.1.81",
            "url": "https://pan.quark.cn/s/079ff0ccd919",
            "description": "提供丰富书籍资源的阅读工具，版本号v3.1.81",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "知书_v1.0.0",
            "url": "https://pan.quark.cn/s/7d1b4a1b105d",
            "description": "版本号v1.0.0的小说阅读软件，提供书籍阅读服务",
            "tag": "二次元",
            "subtag": "小说APP"
        },
        {
            "name": "书荒阁_v3.24",
            "url": "https://pan.quark.cn/s/b5f67a3fde4d",
            "description": "版本号v3.24的小说阅读工具，缓解书荒问题",
            "tag": "二次元",
            "subtag": "小说APP"
        },

        {
            name: "小爆虾资源站",
            url: "https://xiaobaoxia.com/file.html",
            description: "提供影视导航服务的资源平台，汇聚各类影视相关资源",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "爱壹帆",
            url: "https://www.iyf.lv/",
            description: "拥有海量高清视频资源的平台，支持免费在线观看",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "茶杯狐",
            url: "https://cupfox.love/",
            description: "影视资源搜索与在线观看平台，提供丰富影视内容",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "4k 世界",
            url: "https://www.4ksj.com/",
            description: "专注于4k电影和4k视频资源的平台，提供高清影视内容",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "热播搜索",
            url: "https://rebosou.com/",
            description: "专注于热播影视内容的搜索平台，方便查找热门影视作品",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "TV搜",
            url: "https://www.tvso.uk/",
            description: "影视搜索平台，提供电视节目及影视资源的搜索服务",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "chaospace",
            url: "https://www.chaospace.cc/",
            description: "提供影视资源在线观看服务的平台，内容丰富多样",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "QuarkTv",
            url: "https://www.quarktv.com/",
            description: "影视在线观看平台，提供各类视频内容供用户观看",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "私人影院",
            url: "https://www.siren93.com/",
            description: "提供私密影视观看体验的平台，聚集各类影视资源",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "传奇影院",
            url: "https://www.chuanqi365.com/",
            description: "影视在线观看平台，提供各类热门影视作品",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "搜片",
            url: "https://soupian.pro",
            description: "影视资源搜索平台，帮助用户快速找到所需影视作品",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "低端影视",
            url: "https://ddys.pro/",
            description: "提供免费影视在线观看服务的平台，资源丰富",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "毒舌电影",
            url: "https://www.dushe9.app/",
            description: "包含影视评论与资源的平台，提供影视在线观看服务",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "麻雀视频",
            url: "https://www.mqtv.cc/",
            description: "影视在线观看平台，提供各类视频内容播放服务",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "可达影视",
            url: "https://www.kedays.org/",
            description: "影视资源平台，支持各类影视作品在线观看",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "LIBVIO",
            url: "https://www.libvio.link/",
            description: "影视在线观看平台，提供丰富的影视资源内容",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "libvio",
            url: "https://libvio.me/",
            description: "提供影视在线观看服务的平台，涵盖多种影视题材",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "注视影视",
            url: "https://gaze.run/",
            description: "影视在线观看平台，聚集各类热门影视作品",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "电影推荐",
            url: "https://leisidianying.com/",
            description: "专注于电影推荐与分享的平台，提供影视观看服务",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "许搜",
            url: "https://www.xusou.cn/",
            description: "影视资源搜索平台，方便用户查找各类影视作品",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "追影猫",
            url: "https://zhuiyingmao6.com/",
            description: "影视追踪与观看平台，提供热门影视资源在线播放",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "xmxone",
            url: "https://www.xmxone.cn/",
            description: "影视在线观看平台，提供各类视频内容服务",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "vidhub",
            url: "https://vidhub.me/",
            description: "影视资源聚合平台，支持各类影视作品在线观看",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "kimivod",
            url: "https://kimivod.com/",
            description: "影视在线观看平台，提供丰富的影视资源内容",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "资源库",
            url: "https://1080zyk3.com/",
            description: "影视资源聚合平台，提供1080P等高清影视资源",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "爱看机器人",
            url: "https://v.ikanbot.com/",
            description: "影视资源平台，支持各类影视作品在线观看",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "厂长资源",
            url: "https://www.czzy77.com/",
            description: "提供影视资源在线观看服务的平台，资源丰富多样",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "94影城",
            url: "https://94itv.my/",
            description: "影视在线观看平台，聚集各类热门影视内容",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "欧飞",
            url: "https://www.ofiii.com/",
            description: "影视资源平台，提供各类影视作品在线观看服务",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "星辰",
            url: "https://szgpmy.com",
            description: "影视在线观看平台，提供丰富的影视资源内容",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "奈飞",
            url: "https://www.netflixgc.com/",
            description: "提供影视在线观看服务的平台，涵盖各类优质影视内容",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "映迷",
            url: "https://www.inmi.app/",
            description: "影视爱好者聚集平台，提供影视在线观看服务",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "pttplay",
            url: "https://pttplay.tw/",
            description: "影视在线观看平台，提供各类影视作品播放服务",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "日剧窝",
            url: "https://www.rijuwo.cc/",
            description: "专注于日剧资源的平台，提供日剧在线观看服务",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "韩剧",
            url: "https://321tw.com/",
            description: "专注于韩剧资源的平台，提供韩剧在线观看服务",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "天空美剧",
            url: "https://www.imeijutv.cc",
            description: "专注于美剧资源的平台，提供美剧在线观看服务",
            tag: "影视",
            subtag: "电影电视"
        },
        {
            name: "天天美剧",
            url: "https://ttmja.com/",
            description: "以美剧资源为主的影视平台，提供美剧在线观看服务",
            tag: "影视",
            subtag: "电影电视"
        },


        {
            "name": "简软.apk",
            "url": "https://pan.xunlei.com/s/VOYVdKs8Qmx9ciEhFbMBBmS4A1?pwd=vzkz#",
            "description": "免费看影视、漫画、小说等内容的安卓端软件",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "直播软件合集",
            "url": "https://pan.quark.cn/s/a9c90068a74c",
            "description": "适用于TV端、电视端的直播软件合集资源",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "5 款追影 app",
            "url": "https://pan.quark.cn/s/2b5004377474",
            "description": "5 款最新解锁追影 app (私人专用，海量资源)",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "嘉庆TV.apk",
            "url": "https://pan.baidu.com/s/1ZWgXoft8wvYmdpoHoDOZRg?pwd=1234",
            "description": "嘉庆TV是一款全面覆盖各类频道的直播软件，包括央视、卫视、粤港、地方、台湾以及国外等多个地区的电视台，安卓端版本",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "速搜视频 v1.1.8",
            "url": "https://pan.quark.cn/s/c8ad82c5f466",
            "description": "手机影视播放器神器，去广告纯净版，版本号v1.1.8",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "整点视频",
            "url": "https://pan.quark.cn/s/108b648d845c",
            "description": "影视观看软件，去广告版",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "777影视_2.6.0_",
            "url": "https://pan.quark.cn/s/f994e0c5282d",
            "description": "777影视软件，版本号2.6.0，会员版",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "影视软件",
            "url": "https://pan.quark.cn/s/f60f8bd70e5f",
            "description": "提供影视观看服务的软件资源",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "追忆影视_1.8.0",
            "url": "https://pan.quark.cn/s/bee62a95696f",
            "description": "追忆影视软件，版本号1.8.0，用于影视观看",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "橘子视频",
            "url": "https://pan.quark.cn/s/af53e09eb945",
            "description": "影视观看软件，去广告版",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "火焰视频3.3.0.apk",
            "url": "https://pan.quark.cn/s/c4ec1f07817b",
            "description": "火焰视频软件，版本号3.3.0，安卓端纯净版，用于影视观看",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "海浪视频1.1.0.apk",
            "url": "https://pan.quark.cn/s/f27b98ff3b3c",
            "description": "海浪视频软件，版本号1.1.0，安卓端版本，用于影视观看",
            "tag": "影视",
            "subtag": "影视APP"
        },
        {
            "name": "恒星视频3.3.0.apk",
            "url": "https://pan.quark.cn/s/b0e14d1187ce",
            "description": "恒星视频软件，版本号3.3.0，安卓端版本，用于影视观看",
            "tag": "影视",
            "subtag": "影视APP"
        },



        {
            "name": "搞钱纪录片72部",
            "url": "https://pan.quark.cn/s/f7e1a1246885",
            "description": "包含72部高分搞钱纪录片，涵盖经济、消费、货币、银行、商界大佬自传、金融危机、丑闻揭秘等多个主题",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "纪实",
            "url": "http://jishi.cctv.com/",
            "description": "中国纪录片第一频道，提供最新、高清正版海量纪录片资源",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "腾讯纪录片",
            "url": "https://v.qq.com/channel/doco",
            "description": "腾讯视频旗下纪录片频道，提供真实纪录片大全及高清纪录片在线观看服务",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "爱奇艺记录",
            "url": "https://www.iqiyi.com/jilupian/",
            "description": "爱奇艺平台纪录片专区，提供各类纪录片观看服务",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "优酷纪录片",
            "url": "https://jilupian.youku.com/",
            "description": "优酷视频专属纪录片频道，聚合各类优质纪录片资源",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "搜狐纪录片",
            "url": "http://tv.sohu.com/documentary/",
            "description": "搜狐视频纪录片频道，提供丰富的纪录片在线观看内容",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "芒果TV纪录片",
            "url": "https://www.mgtv.com/lib/51?channelId=51",
            "description": "芒果TV平台纪录片专区，收录各类题材纪录片资源",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "乐视纪录片",
            "url": "http://jilu.le.com/",
            "description": "乐视视频纪录片板块，提供国内外精彩的纪录片视频资源",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "大国纪录片系列10部",
            "url": "https://pan.quark.cn/s/194bf65413b9",
            "description": "包含大国纪录片系列的10部高清纪录片资源",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "给孩子的纪录片",
            "url": "https://pan.quark.cn/s/5bc5767a04c7",
            "description": "【合集】专为孩子准备的高清视频纪录片资源",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "励志+教育纪录片",
            "url": "https://pan.quark.cn/s/cc07966c3673",
            "description": "包含42部纪录片，以学生纪录片（励志+教育）为主，适合学生拓宽视野、培养正向价值观",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "儿童纪录片",
            "url": "https://pan.quark.cn/s/415ec4257a5c",
            "description": "包含纪录片、劝学纪录片、儿童纪录片的合集资源",
            "tag": "影视",
            "subtag": "纪录片"
        },
        {
            "name": "小四门纪录片",
            "url": "https://pan.quark.cn/s/fce9ebcb20e2",
            "description": "包含八部小四门相关纪录片的合集资源",
            "tag": "影视",
            "subtag": "纪录片"
        },



        {
            name: "幻樱字幕组",
            url: "http://www.hysub.net/",
            description: "专注于字幕翻译与分享的平台，提供各类影视作品字幕资源",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "点点字幕",
            url: "https://www.ddzimu.com/",
            description: "提供美剧及电影字幕资源搜索与下载服务的平台",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "字幕库",
            url: "https://zmk.pw/",
            description: "专业的字幕下载网站，聚集各类影视作品字幕资源",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "SubHD",
            url: "https://subhd.tv/",
            description: "字幕分享交流与下载平台，支持用户分享优质字幕资源",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "Anime字幕论坛",
            url: "https://bbs.acgrip.com/",
            description: "专注于动漫字幕的交流论坛，提供动漫字幕相关资源与讨论",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "TVBT菊花台",
            url: "https://mytvbt.net/index.php",
            description: "提供字幕翻译与影视资源分享的平台，专注于多元内容翻译",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "冰冰字幕组",
            url: "http://www.icezmz.com/",
            description: "从事影视作品字幕翻译的团队平台，提供优质字幕资源",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "弯弯字幕组",
            url: "https://wanwansub.com/",
            description: "专注于多语种翻译的字幕组，涵盖英剧、日剧、泰剧、法剧等多种类型",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "幻月字幕组",
            url: "https://www.huanyuezmz.xyz/",
            description: "提供原创高清双语翻译字幕的平台，专注于优质字幕制作",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "Anime Garden",
            url: "https://garden.onekuma.cn",
            description: "动漫花园资源网第三方镜像站，提供动漫字幕及资源服务",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "动漫花园资源网",
            url: "http://www.huayuandm.com/",
            description: "动漫爱好者的自由交流平台，提供动漫字幕与资源分享",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "FIX字幕组",
            url: "https://www.zimuxia.cn/#2",
            description: "主要翻译英美剧、韩影、德语、日语、法语作品，涵盖欧美剧集、电影、脱口秀、颁奖典礼及韩语影视剧等",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "伊甸园",
            url: "http://bbs.sfile2012.com/index.php",
            description: "国外连续剧交流站，提供海外剧集字幕与资源讨论",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "人人字幕组",
            url: "https://www.yysub.net/",
            description: "历史悠久的字幕组，主要翻译英美剧、韩影、日剧等影视作品",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "树屋字幕组",
            url: "http://treehousesub.com/forum.php",
            description: "专注于翻译电视剧、电影等各类影视作品，并提供中文字幕资源",
            tag: "影视",
            subtag: "字幕组"
        },
        {
            name: "NEW字幕组",
            url: "http://nz99.xyz/index.html",
            description: "专注于美剧资源的字幕发布网站，提供电影、电视剧、动漫、纪录片、综艺真人秀等多种类型字幕资源",
            tag: "影视",
            subtag: "字幕组"
        },

        {
            name: "央视网",
            url: "https://tv.cctv.com/live/cctv1/",
            description: "CCTV节目官网，提供央视各频道直播及节目点播服务",
            tag: "影视",
            subtag: "直播"
        },
        {
            name: "哔哩哔哩直播",
            url: "https://live.bilibili.com/",
            description: "二次元弹幕直播平台，涵盖游戏、动漫、娱乐等多种直播内容",
            tag: "影视",
            subtag: "直播"
        },
        {
            name: "NBA直播",
            url: "https://live.qq.com/",
            description: "综合体育视频网站，提供NBA等体育赛事直播服务",
            tag: "影视",
            subtag: "直播"
        },
        {
            name: "斗鱼直播",
            url: "https://douyu.com/",
            description: "知名游戏直播平台，涵盖游戏、娱乐、户外等多领域直播内容",
            tag: "影视",
            subtag: "直播"
        },
        {
            name: "虎牙直播",
            url: "https://huya.com/",
            description: "专注于游戏直播的平台，提供各类热门游戏赛事及主播直播",
            tag: "影视",
            subtag: "直播"
        },
        {
            name: "快手",
            url: "http://kuaishou.com/",
            description: "短视频与直播综合平台，涵盖生活、娱乐、才艺等多元直播内容",
            tag: "影视",
            subtag: "直播"
        },


        {
            name: "各类短视频素材 825G",
            url: "https://pan.quark.cn/s/330fd54f58d6",
            description: "包含825G各类短视频素材的夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "80个ae模板",
            url: "https://pan.quark.cn/s/05a9c2b864d4",
            description: "提供80个AE模板的视频素材夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "1000个免费商用视频素材",
            url: "https://pan.quark.cn/s/23922784f2f2",
            description: "包含1000个免费商用视频素材的夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "4000个绿幕视频素材27G",
            url: "https://pan.quark.cn/s/bc560793179f",
            description: "27G容量的4000个绿幕视频素材夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "10大科幻电影",
            url: "https://pan.quark.cn/s/04d1355fbaf0",
            description: "包含10大科幻电影的视频素材夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "动漫分类素材片段（9000+款）",
            url: "https://pan.quark.cn/s/7faa94ce2ea2",
            description: "包含9000+款动漫分类素材片段的夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "动漫系列素材（8000+款）",
            url: "https://pan.quark.cn/s/a287cae18884",
            description: "包含8000+款动漫系列素材的夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "动漫片段",
            url: "https://pan.quark.cn/s/01e9814f3b2f",
            description: "提供动漫片段素材的夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "动漫剪辑素材146G",
            url: "https://pan.quark.cn/s/c6cc10644abd",
            description: "146G容量的动漫剪辑素材夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "动漫素材53.2G",
            url: "https://pan.quark.cn/s/643dc186da5d",
            description: "53.2G容量的动漫素材夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "虚拟演播厅绿幕素材",
            url: "https://pan.quark.cn/s/621afe72f8c9",
            description: "虚拟演播厅绿幕素材合集【视频素材+预览图】夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "小说推文素材",
            url: "https://pan.quark.cn/s/eb7a93b157e8",
            description: "提供小说推文相关素材的夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "背景音乐配乐素材 437.25G",
            url: "https://pan.baidu.com/s/1jtEU5lylLf-G5RFjBvAV9g?pwd=1234",
            description: "437.25G容量的背景音乐配乐素材百度网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "剪辑短视频必备语音包素材",
            url: "https://pan.quark.cn/s/94e2e8c42613",
            description: "剪辑短视频必备的语音包素材夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "短视频剪辑配音音效库(9000+)",
            url: "https://pan.quark.cn/s/c4bf4979faf8",
            description: "包含9000+音效的短视频剪辑配音音效库夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },
        {
            name: "搞笑配音素材合集",
            url: "https://pan.quark.cn/s/d88008e80b3a",
            description: "搞笑配音素材合集的夸克网盘资源",
            tag: "影视",
            subtag: "剪辑素材"
        },

        // 云盘网站
        {
            name: "80T资源",
            url: "https://docs.qq.com/aio/DVGhmSGt0ak1ZeGJj",
            description: "每日更新动漫、软件、美女、学习资料等资源",
            tag: "云盘",
            subtag: "资源分享"
        },


        {
            name: "51影源网",
            url: "https://51vde.com/",
            description: "开放云盘资源分享社区，提供各类资源的云盘分享服务",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "云盘资源分享网站",
            url: "https://yunpan1.cc/",
            description: "云盘资源社区，需关注公众号获取验证码使用，主要涵盖阿里和夸克网盘资源，包含影视、动漫、书籍、游戏、教程、图片等多种资源，并有专门APP",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "我的小站",
            url: "https://pan666.net/",
            description: "资源社区，以分享阿里云盘资源为主，用户分享时也会附带夸克和迅雷等网盘资源",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "AQ网盘资源",
            url: "https://wpzy.cc/",
            description: "云盘资源社区，支持百度、阿里、夸克、迅雷、UC等主流网盘资源，含嵌入广告但不影响使用",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "鸡娃客",
            url: "https://www.jiwake.com",
            description: "教育资源和经验交流社区，主要提供幼儿园、小学、初中等阶段学习资料，多为家长用户使用",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "淘链客",
            url: "https://www.taolinks.cc/s",
            description: "主要分享古籍、书画、医药等PDF文档资源，含部分嵌入广告和弹窗广告",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "网盘资源分享",
            url: "https://aliwp.cn/",
            description: "网盘资源论坛，汇集各类资源免费分享",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "drivebbs",
            url: "https://drivebbs.com/",
            description: "需注册账号的阿里云网盘资源免费分享论坛",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "赤道365论坛",
            url: "https://www.chidao365.com/",
            description: "资源丰富的论坛，需积分才能查看资源",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "盘云社",
            url: "https://pan.ifun.cool",
            description: "网盘资源社区，支持夸克、百度、迅雷、阿里等网盘资源",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "YiOVE论坛",
            url: "https://bbs.yiove.com/forum-4.htm",
            description: "包含阿里云盘、谷歌云盘、百度云盘、夸克云盘、天翼云盘、115云盘、OneDrive、迅雷云盘等多种网盘资源的论坛",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "夸父资源社",
            url: "http://www.kuafuzys.com",
            description: "夸克资源分享社区，含有广告",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "盘基地",
            url: "https://www.panjdzy.com/",
            description: "云盘资源论坛，需邀请码使用，涵盖百度、夸克、123云盘等资源，含广告但不影响使用",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "云盘资源网",
            url: "https://www.yunpanziyuan.xyz/",
            description: "云盘资源论坛，支持资源自由分享",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "网盘资源社",
            url: "https://www.wpzyk.cn/",
            description: "专注于网盘资源分享的社区",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "搜大宝",
            url: "https://soudabao.com/",
            description: "云盘资源分享社区，资源数量一般，主要由站长发布资源",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "搜资源",
            url: "https://www.sziyuan.cn/",
            description: "综合性资源搜索平台，帮助用户查找各类所需资源",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "阿里云盘资源网",
            url: "https://www.aliyunpanziyuan.com/",
            description: "阿里云盘资源共享社区，专注于阿里云盘资源的分享与交流",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "夸克盘盘",
            url: "https://quarkpanpan.com/",
            description: "云盘资源共享社区，目前无广告，但网站易受攻击，打开速度较慢",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "穷人论坛",
            url: "https://www.taiqiongle.com/",
            description: "资源论坛，支持用户投稿分享资源",
            tag: "云盘",
            subtag: "云盘社区"
        },
        {
            name: "盘TA",
            url: "https://www.91panta.cn/index",
            description: "资源论坛，主要提供移动云盘资源",
            tag: "云盘",
            subtag: "云盘社区"
        },


        {
            name: "学霸盘",
            url: "https://www.xuebapan.com/",
            description: "百度网盘资源搜索平台，无套路无广告，可直接搜索打开资源",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "热盘搜",
            url: "http://www.repanso.com/",
            description: "百度云资源搜索平台，涵盖电影、电视剧、综艺、动漫、小说等资源，无广告体验流畅",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "盘么么",
            url: "http://www.panmeme.com/",
            description: "百度云资源搜索引擎，搜索结果可直接打开使用，无套路干扰",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "微盘搜",
            url: "http://www.vpanso.com/",
            description: "无广告网盘搜索工具，打开即可直接使用",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "爱搜",
            url: "https://www.esoua.com/",
            description: "无广告网盘搜索引擎，支持直接搜索使用",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "搜夸克",
            url: "https://www.soquark.top/",
            description: "专注于夸克网盘文件的快速准确搜索引擎",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "奇乐搜",
            url: "https://www.qileso.com/",
            description: "阿里云盘与夸克网盘综合搜索网站",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "皮卡搜索",
            url: "https://www.pikaso.top/",
            description: "聚合搜索引擎，支持阿里、夸克、百度、蓝奏、天翼等云盘资源免费下载，支持用户投稿",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "小云搜索",
            url: "https://www.yunso.net/",
            description: "聚合性网盘搜索网站，支持百度、阿里、夸克、迅雷、蓝奏、天翼、移动云盘搜索，含少量不影响使用的广告",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "咔帕搜索",
            url: "https://www.cuppaso.com/",
            description: "坚持无广告的绿色综合云盘资源搜索引擎，永久免费，支持夸克、阿里、迅雷云盘搜索",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "口袋云",
            url: "https://www.woxiangsou.com/",
            description: "支持百度、阿里、夸克云盘资源搜索，可按时间、文件大小筛选，无广告体验清爽",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "趣盘搜",
            url: "https://pan.funletu.com/#/",
            description: "网盘搜索引擎，含有广告",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "盘58",
            url: "http://www.pan58.com/",
            description: "支持百度网盘、阿里云网盘、夸克网盘等文件资源搜索，无广告体验良好",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "易搜",
            url: "https://yiso.fun/",
            description: "支持阿里、百度、夸克、迅雷网盘资源搜索，可按文件夹、文档、视频等分类筛选，存在域名污染风险",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "千帆搜索",
            url: "https://pan.qianfan.app/",
            description: "聚合型搜索网站，与皮卡搜索界面相似，需关注公众号激活才能使用搜索功能",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "盘搜搜",
            url: "https://www.pansoso.com/",
            description: "老牌网盘搜索引擎，目前资源搜索结果为空",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "盘搜搜",
            url: "https://pansousou.org/",
            description: "专注于网盘资源的搜索引擎",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "爱盘搜",
            url: "https://aipanso.com/",
            description: "网盘搜索引擎，需关注公众号获取激活码后方可使用",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "夸克盘搜",
            url: "https://qkpanso.com/",
            description: "夸克网盘资源搜索引擎，含有广告",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "搜索资源神器",
            url: "https://www.ed3000.com/",
            description: "专注于阿里云盘资源的搜索工具",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "皮小宝",
            url: "http://pixiaobao.com/#/index",
            description: "资源搜索平台，网站访问速度较慢，存在卡顿现象",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "学搜搜",
            url: "https://www.xuesousou.net/",
            description: "百度云盘资源搜索网站，专注于学习考证类资源",
            tag: "云盘",
            subtag: "云盘搜索"
        },

        {
            name: "超能搜",
            url: "https://www.chaonengsou.com/",
            description: "百度云盘资源搜索网站，集成多个搜索渠道",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "西瓜搜搜",
            url: "http://www.xgsoso.com/",
            description: "百度网盘搜索引擎，资源多为几年前的内容",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "兄弟盘",
            url: "https://xiongdipan.com/",
            description: "百度网盘资源搜索平台，无套路可直接打开资源",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "PanSearch",
            url: "https://www.pansearch.me/",
            description: "含有广告的网盘资源搜索引擎",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "盘友圈",
            url: "https://panyq.com/",
            description: "简洁的网盘资源搜索网站，仅提供搜索功能",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "阿里搜",
            url: "https://aliso.cc/",
            description: "专注于阿里云盘资源的搜索引擎",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "猫狸盘搜",
            url: "https://alipansou.com/",
            description: "含有广告的阿里云盘搜索工具",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "盘他一下",
            url: "https://www.panothers.com/",
            description: "支持百度、阿里等网盘资源的搜索网站",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "小白盘",
            url: "https://www.xiaobaipan.com/",
            description: "专注于百度网盘资源的搜索平台",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "盘131",
            url: "https://www.pan131.com/",
            description: "百度网盘云盘资源搜索引擎",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "懒盘搜索",
            url: "https://www.lzpanx.com/",
            description: "广告较多，提供夸克网盘、阿里云盘、迅雷网盘的资源搜索服务",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "网盘共享中心",
            url: "https://news.bqrdh.com/wp",
            description: "支持阿里、百度、蓝奏、115、夸克、天翼等云盘资源搜索",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "盘搜",
            url: "https://panso.pro/",
            description: "收录超千万资源的网盘资源搜索引擎",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "秒搜",
            url: "https://miaosou.fun/",
            description: "支持阿里、百度、夸克、迅雷网盘资源搜索的工具",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "熊猫盘搜",
            url: "https://www.sopandas.cn/",
            description: "网盘搜索引擎，资源多为多年前的内容",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "我能搜",
            url: "https://www.wnsearch.top/",
            description: "网盘搜索引擎，影视类资源较为丰富",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "夸克网盘寻宝",
            url: "https://www.quarkfinder.top/",
            description: "影视类资源偏多的夸克网盘搜索引擎，搜索功能体验一般",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "UC盘搜",
            url: "https://ucpanso.com/",
            description: "专注于UC网盘资源的搜索引擎",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "全盘搜",
            url: "https://so.yuneu.com/",
            description: "网盘搜索引擎，需注册账号并积累积分才能使用",
            tag: "云盘",
            subtag: "云盘搜索"
        },

        {
            name: "夸克搜",
            url: "https://www.quark.so/",
            description: "夸克相关的网盘搜索引擎",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "云盘4K",
            url: "https://www.codelicence.cn/",
            description: "网盘搜索引擎，需关注公众号获取验证码才能使用",
            tag: "云盘",
            subtag: "云盘搜索"
        },
        {
            name: "混合盘",
            url: "https://hunhepan.com/",
            description: "专注于夸克网盘资源的搜索引擎",
            tag: "云盘",
            subtag: "云盘搜索"
        },




        // 磁力资源

        {
            name: "两个BT",
            url: "https://www.bttwoo.com/",
            description: "提供BT资源搜索与下载服务的平台，涵盖各类影视、动漫等资源",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "老王磁力",
            url: "https://laowangyx.top",
            description: "磁力资源搜索平台，支持各类资源的磁力链接获取",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "港剧下载",
            url: "http://www.ii166.com",
            description: "专注于港剧资源的下载平台，提供港剧相关BT或下载资源",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "天堂磁力",
            url: "https://tt5.ttcl.cc",
            description: "磁力资源搜索平台，聚集各类影视、文档等资源的磁力链接",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "雨花阁磁力",
            url: "https://www.iyuhuage.online",
            description: "提供磁力资源搜索与分享服务的平台",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "BT世界网",
            url: "https://www.btsj6.com",
            description: "综合性BT资源平台，提供各类资源的BT下载服务",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "磁力柠檬",
            url: "https://lemonyx.top",
            description: "磁力链接搜索引擎，支持快速查找各类资源磁力链接",
            tag: "磁力",
            subtag: "磁力搜索"
        },

        {
            name: "磁力帝",
            url: "https://ifnpxdhq.cld115.buzz",
            description: "磁力资源搜索平台，提供各类影视、动漫等资源的磁力链接",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "BT1207",
            url: "https://bt1207zz.top/",
            description: "BT资源分享平台，支持各类资源的BT下载链接获取",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "磁力熊",
            url: "https://www.cilixiong.com",
            description: "以磁力搜索为核心的资源平台，涵盖多种类型资源",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "磁力熊猫",
            url: "https://xiongmaozz.top/",
            description: "磁力资源搜索引擎，提供各类资源的磁力链接搜索服务",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "吴签磁力",
            url: "https://wuqianyx.top",
            description: "磁力资源搜索平台，支持查找影视、文档等资源磁力链接",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "磁力猫",
            url: "http://clm9.xyz",
            description: "磁力链接搜索工具，聚集各类资源的磁力下载链接",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "磁力宝",
            url: "http://clb1.xyz",
            description: "磁力资源聚合平台，提供磁力链接搜索与分享服务",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "磁力狗",
            url: "http://clg0.icu",
            description: "磁力资源搜索引擎，支持快速检索各类资源磁力链接",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "链接任务搜索引擎",
            url: "https://www.lianjierenwu.org",
            description: "专注于链接资源搜索的平台，支持BT、磁力等链接检索",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "SkrBT",
            url: "https://skrbtyx.top",
            description: "BT资源分享平台，提供各类影视、动漫等BT资源下载",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "磁力多",
            url: "https://of.cilido.top",
            description: "多源磁力资源搜索平台，聚合各类资源磁力链接",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "BT 联盟",
            url: "https://sf.btlm.one",
            description: "BT资源联盟平台，聚集各类BT下载资源与链接",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "磁力狐",
            url: "https://bt29.foxs.vip",
            description: "磁力资源搜索引擎，提供高效的磁力链接检索服务",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "磁力天堂",
            url: "https://cilitiantang.co",
            description: "磁力资源聚合平台，提供各类影视、文档等资源磁力链接",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "磁狐搜索",
            url: "http://cihu.xyz",
            description: "磁力链接搜索引擎，支持快速查找所需资源磁力链接",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "滴滴磁力",
            url: "http://ddcl.me/",
            description: "磁力资源搜索平台，提供便捷的磁力链接获取服务",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "91BT",
            url: "https://91btbt.com/",
            description: "BT资源分享平台，涵盖影视、动漫、软件等多种资源",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "奇迹 BT",
            url: "http://www.qijibt.com/index.html",
            description: "BT资源平台，提供各类优质BT资源的搜索与下载服务",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "磁力爬",
            url: "https://clp112.shop/",
            description: "磁力资源爬虫搜索平台，聚合网络各类磁力链接资源",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "Webtor",
            url: "https://webtor.io/",
            description: "支持BT资源在线播放与下载的平台，提供磁力链接解析服务",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "PushBT",
            url: "https://www.pushbt.top/",
            description: "BT资源分享与推送平台，提供各类BT资源下载链接",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "47BT",
            url: "https://47bt.com/index.html",
            description: "BT资源搜索平台，涵盖影视、动漫、游戏等多种资源",
            tag: "磁力",
            subtag: "磁力搜索"
        },
        {
            name: "漫猫动漫",
            url: "http://www.comicat.org/",
            description: "动漫资源平台，提供动漫BT下载及相关资源分享",
            tag: "磁力",
            subtag: "BT动漫"
        },
        {
            name: "搜番",
            url: "https://ew.sefan.cc",
            description: "专注于番剧资源搜索的平台，支持动漫BT或磁力资源检索",
            tag: "磁力",
            subtag: "BT动漫"
        },
        {
            name: "动漫花园",
            url: "https://www.dongmanhuayuan.com/",
            description: "动漫资源分享平台，提供动漫BT下载及相关资源服务",
            tag: "磁力",
            subtag: "BT动漫"
        },
        {
            name: "爱恋动漫",
            url: "http://www.kisssub.org",
            description: "动漫资源平台，提供动漫字幕及BT下载资源服务",
            tag: "磁力",
            subtag: "BT动漫"
        },



        {
            "name": "蟒蛇下载_2.9",
            "url": "https://pan.quark.cn/s/98575fb86da1",
            "description": "版本号为 2.9 的蟒蛇下载工具，用于资源下载",
            "tag": "磁力",
            "subtag": "磁力APP"
        },
        {
            "name": "资源大师 plus",
            "url": "https://pan.quark.cn/s/e07618226da2",
            "description": "资源大师 plus 工具，助力资源获取与下载",
            "tag": "磁力",
            "subtag": "磁力APP"
        },
        {
            "name": "P2P 下载器",
            "url": "https://pan.quark.cn/s/ea5bd281de2f",
            "description": "基于 P2P 技术的下载器，用于高效获取资源",
            "tag": "磁力",
            "subtag": "磁力APP"
        },
        {
            "name": "磁力软件合集",
            "url": "https://pan.quark.cn/s/f1e696f7265a",
            "description": "汇总多款磁力相关软件的资源包，满足不同磁力使用需求",
            "tag": "磁力",
            "subtag": "磁力APP"
        },
        {
            "name": "比特船_1.3.0",
            "url": "https://pan.quark.cn/s/23c94aed6c34",
            "description": "版本号为 1.3.0 的比特船工具，可免费搜索全网热门资源",
            "tag": "磁力",
            "subtag": "磁力APP"
        },
        {
            "name": "速度下载 _1.0.7",
            "url": "https://pan.quark.cn/s/ae9acf540b70",
            "description": "版本号为 1.0.7 的速度下载工具，专注于提升资源下载速度",
            "tag": "磁力",
            "subtag": "磁力APP"
        },
        {
            "name": "超强磁力下载",
            "url": "https://pan.quark.cn/s/1af8f799f7b8",
            "description": "具备超强性能的磁力下载工具，高效处理磁力资源下载",
            "tag": "磁力",
            "subtag": "磁力APP"
        },
        {
            "name": "磁力猫 2.6.0.apk",
            "url": "https://pan.baidu.com/s/1KLyI2UxyEEzukBspfSTTGw?pwd=1234",
            "description": "版本号为 2.6.0 的安卓端磁力猫工具，会员解锁_修复版，用于磁力资源相关操作",
            "tag": "磁力",
            "subtag": "磁力APP"
        },




        // 美女资源

        {
            name: "微博美女",
            url: "http://www.weibomn.com/?ref=xiaobaoxia.com",
            description: "专注于微博美女相关内容的分享平台",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "Cosplay联盟",
            url: "https://www.pandadiu.com/",
            description: "汇聚Cosplay爱好者的交流与分享平台，展示各类Cosplay作品",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "C站",
            url: "https://www.cosz.com/",
            description: "涵盖二次元资讯、插画作品及Cosplay内容的综合平台",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "爱二次元",
            url: "https://a2cy.com/",
            description: "专注于二次元文化的交流平台，聚集各类二次元爱好者",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "鹿奈次元",
            url: "https://www.lunai.top/",
            description: "二次元相关平台，提供各类次元内容服务，需会员权限",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "次元岛",
            url: "http://ciyuandao.com/",
            description: "二次元爱好者的交流岛屿，分享二次元文化与作品",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "绝对领域",
            url: "https://www.jdlingyu.com/?ref=xiaobaoxia.com",
            description: "专注于二次元文化及相关内容分享的平台",
            tag: "美女",
            subtag: "图片"
        },

        {
            name: "美女动态壁纸80张",
            url: "https://pan.quark.cn/s/bcaa45487f02",
            description: "包含80张美女动态壁纸的夸克网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "平板美女壁纸",
            url: "https://pan.quark.cn/s/80a8372b524f",
            description: "适用于平板设备的美女壁纸夸克网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "手机美女壁纸 222张",
            url: "https://pan.quark.cn/s/93d88c2b33bd",
            description: "包含222张手机美女壁纸的夸克网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "手机美女壁纸 419张",
            url: "https://pan.quark.cn/s/c48a721e4587",
            description: "包含419张手机美女壁纸的夸克网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "手机美女壁纸 495张",
            url: "https://pan.quark.cn/s/f0ce31cd91cd",
            description: "包含495张手机美女壁纸的夸克网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "10万张美女壁纸 60G",
            url: "https://pan.quark.cn/s/cf27e2846cff",
            description: "60G容量包含10万张美女壁纸的夸克网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "4k美女电脑壁纸",
            url: "https://pan.quark.cn/s/4df9e6c239de",
            description: "4K分辨率美女电脑壁纸的夸克网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "cos美女图",
            url: "https://pan.quark.cn/s/c8fadc7e07f3",
            description: "Cosplay美女图片的夸克网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "写真套图",
            url: "https://pan.quark.cn/s/8632d93e6e9e",
            description: "美女写真套图的夸克网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "渣男壁纸",
            url: "https://pan.quark.cn/s/8d09c9c63f75",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "美女图片珍藏",
            url: "https://pan.quark.cn/s/a89076c4a473",
            description: "珍藏的美女图片资源夸克网盘分享",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "淘宝买家秀-真人实拍",
            url: "https://pan.quark.cn/s/38b9230e76a0",
            description: "淘宝买家秀真人实拍图片的夸克网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "3W张壁纸下载",
            url: "https://pan.xunlei.com/s/VNfGIEcTEMujIzh59TEZLeQaA1?pwd=ebr2#",
            description: "包含3万张壁纸的迅雷网盘下载资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "美女私房写真",
            url: "https://pan.xunlei.com/s/VNxDuWUzP9r-HcmDYc_VLGpkA1?pwd=xgf7#",
            description: "美女私房写真图片的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "蠢沫沫写真集 130套68.3G",
            url: "https://pan.xunlei.com/s/VNxDu7w_W8i7FKpMAJNQYtPvA1?pwd=4yat#",
            description: "蠢沫沫写真集130套，总容量68.3G的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "秀人网名模【59套+8.95G】",
            url: "https://pan.xunlei.com/s/VNxDn7fBld8i4AqACiagYBhyA1?pwd=2ewc#",
            description: "秀人网名模写真59套，总容量8.95G的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "画语界【112套+4.3G】",
            url: "https://pan.xunlei.com/s/VNxDnKqoqV-pM1vKfzQ7xs2LA1?pwd=zdzu#",
            description: "画语界写真112套，总容量4.3G的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "秀人网系列【351套+12.7G】",
            url: "https://pan.xunlei.com/s/VNxDnNM9rUEgGxsrjtxlLhrJA1?pwd=583a#",
            description: "秀人网系列写真351套，总容量12.7G的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "二佐Nisa - 佐佐林雨霞",
            url: "https://pan.xunlei.com/s/VNxDnZj_pvI3LeUe8M_YWaFEA1?pwd=pcic#",
            description: "二佐Nisa（佐佐林雨霞）相关写真的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "仙女月 - 喜多川海梦兔女郎",
            url: "https://pan.xunlei.com/s/VNxDnbMmK8OT9rFc5eciswDOA1?pwd=wxm6#",
            description: "仙女月喜多川海梦兔女郎主题写真的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "4K壁纸（AI绘画）629P",
            url: "https://pan.xunlei.com/s/VNxDox3hb1Vk8_Do3nSIaNzAA1?pwd=mwwr#",
            description: "629张AI绘画4K壁纸的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "保守的二舅妈9套 144P160M 9套k",
            url: "https://pan.xunlei.com/s/VNxDr3xaTXiGjcwDSnXY860_A1?pwd=6iu3#",
            description: "保守的二舅妈写真9套共144张，容量160M的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "清水由乃46套",
            url: "https://pan.xunlei.com/s/VNxDrEF9P9r-HcmDYc_VKCT1A1?pwd=y3wa#",
            description: "清水由乃写真46套的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "小u优优子 8套 169P+1.1G",
            url: "https://pan.xunlei.com/s/VNxDrHA6xa9Mq8wrdy3E-cLnA1?pwd=r236#",
            description: "小u优优子写真8套共169张，容量1.1G的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "果儿Victoria 22套k",
            url: "https://pan.xunlei.com/s/VNxDtKg-jdahLXw6IhakGl_7A1?pwd=h9vs#",
            description: "果儿Victoria写真22套的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "艾拉isla 28套+1239P+7.8G",
            url: "https://pan.xunlei.com/s/VNxDtP2STb36KxHBmSZD6UdhA1?pwd=gtyg#",
            description: "艾拉isla写真28套共1239张，容量7.8G的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "HaneAme 雨波 289套",
            url: "https://pan.xunlei.com/s/VNxDtUBSK8OT9rFc5eciutvjA1?pwd=fkij#",
            description: "HaneAme雨波写真289套的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "您的蛋蛋+46套 1865P+25V+24G",
            url: "https://pan.xunlei.com/s/VNxDtYNn5Z2jZX-Twz-ENk_aA1?pwd=xs28#",
            description: "您的蛋蛋写真46套共1865张及25个视频，总容量24G的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "清纯女神-萌芽儿高清写真集-38套",
            url: "https://pan.xunlei.com/s/VNxDtoOBA284CokD_p_01vHgA1?pwd=7akc#",
            description: "清纯女神萌芽儿高清写真集38套的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "2024.01.19 No.7992 鱼子酱[80+1P275M]",
            url: "https://pan.xunlei.com/s/VNxDtrtOf_ucQU3ZHFA23JGuA1?pwd=e8vm#",
            description: "2024.01.19 No.7992鱼子酱写真81张，容量275M的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "XFW0180秀人番外 就是阿朱啊 主题摄影无水印版[155P]",
            url: "https://pan.xunlei.com/s/VNxDttiFTtgXR6_lIFeDbrWVA1?pwd=wdgh#",
            description: "XFW0180秀人番外就是阿朱啊主题摄影无水印版155张的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "娜英超清打包合集",
            url: "https://pan.xunlei.com/s/VNxDu0sl8MvzEmz8cDUwiTs8A1?pwd=95pa#",
            description: "娜英超清写真打包合集的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },
        {
            name: "COS博主",
            url: "https://pan.xunlei.com/s/VNxDvTQTbBd-yNIBPexsSfz1A1?pwd=9gb6#",
            description: "COS博主相关写真图片的迅雷网盘资源",
            tag: "美女",
            subtag: "图片"
        },


        {
            name: "珍藏美女视频（15G）",
            url: "https://pan.quark.cn/s/34ab7557af3a",
            description: "包含15G容量的珍藏美女视频夸克网盘资源",
            tag: "美女",
            subtag: "视频"
        },
        {
            name: "500部短视频美女舞蹈",
            url: "https://pan.quark.cn/s/377413bcb4d8",
            description: "500部精选短视频美女舞蹈合集的夸克网盘资源",
            tag: "美女",
            subtag: "视频"
        },
        {
            name: "【中国女主播热舞】",
            url: "https://pan.quark.cn/s/77914b833976",
            description: "【中国女主播热舞】合集，容量419G，包含8900+视频的夸克网盘资源",
            tag: "美女",
            subtag: "视频"
        },
        {
            name: "美女主播视频",
            url: "https://pan.quark.cn/s/4939062ebb0d",
            description: "美女主播相关视频的夸克网盘资源",
            tag: "美女",
            subtag: "视频"
        },
        {
            name: "美女解说PA，超付你的想象",
            url: "https://pan.xunlei.com/s/VNxDtygxY2N_LVGhD60maZLvA1?pwd=98wj#",
            description: "美女解说PA相关视频的迅雷网盘资源",
            tag: "美女",
            subtag: "视频"
        },
        {
            name: "纯美女资源-小视频",
            url: "https://pan.xunlei.com/s/VNxDrVbdaBrmkRWx-8sYMlNWA1?pwd=e9yw#",
            description: "纯美女资源小视频的迅雷网盘资源",
            tag: "美女",
            subtag: "视频"
        },
        {
            name: "都是韩国小姐姐换装懂的都懂",
            url: "https://pan.xunlei.com/s/VNxDrYz617eKIaE-G898O58cA1?pwd=exda#",
            description: "韩国小姐姐换装相关视频的迅雷网盘资源",
            tag: "美女",
            subtag: "视频"
        },


        // 壁纸资源

        {
            name: "御图网",
            url: "https://yujpg.com/",
            description: "超清壁纸导航平台，汇聚各类高清壁纸资源",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "哲风壁纸",
            url: "https://haowallpaper.com/",
            description: "提供丰富4K和8K高清壁纸资源的平台",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "壁纸爱好者",
            url: "https://www.bizhi66.com/",
            description: "壁纸分享平台，每日限制下载一张原图",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "极简壁纸",
            url: "https://bz.zzzmh.cn/index",
            description: "主打极简风格壁纸的平台，分类清晰，支持高清下载",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "搜图神器",
            url: "http://www.soutushenqi.com/home/",
            description: "聚合多平台壁纸资源的工具，支持按关键词精准搜索",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "花瓣网",
            url: "https://huaban.com/discovery",
            description: "包含大量用户分享的壁纸灵感，支持收藏和分类整理功能",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "彼岸图网",
            url: "https://pic.netbian.com/",
            description: "提供风景、动漫、人物等多类高清壁纸，支持免费下载",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "hdqwalls",
            url: "https://hdqwalls.com/",
            description: "专注高分辨率壁纸的平台，涵盖影视、游戏、自然等主题",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "Wallhalla",
            url: "https://wallhalla.com/",
            description: "提供4K、8K超高清壁纸，支持按设备尺寸适配下载",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "WallHere",
            url: "https://wallhere.com/zh/tag/245",
            description: "国际化壁纸平台，分类细致，支持多语言切换功能",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "Alpha Coders",
            url: "https://alphacoders.com/",
            description: "以动漫、游戏壁纸为主的平台，支持按分辨率和主题筛选",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "3g壁纸",
            url: "https://desk.3gbizhi.com/",
            description: "涵盖手机、电脑壁纸，支持按屏幕尺寸适配的壁纸平台",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "10wallpaper.com",
            url: "https://10wallpaper.com/",
            description: "提供各类主题壁纸，每日更新，支持高清下载服务",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "WallpapersWide",
            url: "https://wallpaperswide.com/",
            description: "壁纸分辨率选择丰富，支持按屏幕比例筛选的平台",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "美桌网",
            url: "http://www.win4000.com/",
            description: "包含电脑桌面、手机壁纸，分类涵盖风景、明星等多种类型",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "WallpapersCraft",
            url: "https://wallpaperscraft.com/",
            description: "提供按主题和分辨率筛选的壁纸，支持免费下载",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "亿图全景图库",
            url: "https://www.yeitu.com/",
            description: "主打全景和高清风景壁纸，涵盖自然、城市等多种场景",
            tag: "壁纸",
            subtag: "综合"
        },

        {
            name: "4k超清壁纸 34.9GB",
            url: "https://pan.quark.cn/s/352b957b0cf4",
            description: "包含34.9GB容量的4K超清壁纸夸克网盘资源",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "3w张高清壁纸",
            url: "https://pan.xunlei.com/s/VNfGIEcTEMujIzh59TEZLeQaA1?pwd=ebr2#",
            description: "包含3万张高清壁纸的迅雷网盘资源",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "手机壁纸 442MB",
            url: "https://pan.baidu.com/s/1Xp4PsWQV-_OI9mqal64T5Q?pwd=1234",
            description: "442MB容量的手机壁纸百度网盘资源",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "手机壁纸 582张",
            url: "https://pan.quark.cn/s/1493a1da61b9",
            description: "包含582张手机壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "手机全面屏壁纸",
            url: "https://pan.quark.cn/s/e67bd863fe24",
            description: "适用于手机全面屏的壁纸夸克网盘资源",
            tag: "壁纸",
            subtag: "综合"
        },
        {
            name: "手机动态壁纸 9.2G",
            url: "https://pan.quark.cn/s/5877fa8c99bf",
            description: "9.2G容量的手机动态壁纸夸克网盘资源",
            tag: "壁纸",
            subtag: "动态壁纸"
        },

        {
            name: "电脑壁纸 风景类",
            url: "https://pan.quark.cn/s/6da972befd2f",
            description: "风景类电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "𝙞𝙋𝙖𝙙壁纸｜纯欲系列",
            url: "https://pan.quark.cn/s/43ad58892b57",
            description: "iPad纯欲系列壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑动态壁纸 371张",
            url: "https://pan.quark.cn/s/b57e4ce3a848",
            description: "包含371张电脑动态壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动态壁纸"
        },
        {
            name: "电脑动态壁纸 53张",
            url: "https://pan.quark.cn/s/5838ecf9b1a3",
            description: "包含53张电脑动态壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动态壁纸"
        },
        {
            name: "电脑壁纸 美女 407张",
            url: "https://pan.quark.cn/s/2b38e95c88df",
            description: "包含407张美女主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑美女壁纸 97张",
            url: "https://pan.quark.cn/s/30798c8a3ac9",
            description: "包含97张电脑美女壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "wallpaper美女壁纸 48G",
            url: "https://pan.quark.cn/s/01623a5dca0c",
            description: "48G容量的wallpaper电脑美女壁纸夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑壁纸 44.7G",
            url: "https://pan.quark.cn/s/40094274de81",
            description: "44.7G容量的电脑壁纸夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑壁纸动漫",
            url: "https://pan.quark.cn/s/623826cd863a",
            description: "动漫主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑壁纸 动漫 809张",
            url: "https://pan.quark.cn/s/ab878a985a01",
            description: "包含809张动漫主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑壁纸 动漫 291张",
            url: "https://pan.quark.cn/s/3a8fef581146",
            description: "包含291张动漫主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑壁纸 动漫 259张",
            url: "https://pan.quark.cn/s/899be947c659",
            description: "包含259张动漫主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑壁纸 动漫 15G",
            url: "https://pan.quark.cn/s/a6f23022553e",
            description: "15G容量的动漫主题电脑壁纸夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "4k动漫电脑壁纸",
            url: "https://pan.quark.cn/s/f83327eb695f",
            description: "4K分辨率动漫电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑壁纸",
            url: "https://pan.quark.cn/s/946d445ab47e",
            description: "电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑壁纸 300 张",
            url: "https://pan.quark.cn/s/3a155f50a470",
            description: "包含300张动漫+风景类电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "wallpaper电脑壁纸 8.2G",
            url: "https://pan.baidu.com/s/1Rt1p4M5k3GEJaEjix5U-lg?pwd=1234",
            description: "8.2G容量的wallpaper电脑壁纸百度网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "国漫女神 电脑壁纸",
            url: "https://pan.quark.cn/s/2ac4c782da86",
            description: "国漫女神主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑壁纸 原神 78张",
            url: "https://pan.quark.cn/s/27f75ce4fab1",
            description: "包含78张原神主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "原神魈 电脑壁纸",
            url: "https://pan.xunlei.com/s/VOU99x3o8VLilF5DhvMQe80SA1?pwd=gq7q#",
            description: "原神魈主题电脑壁纸的迅雷网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "绘梨衣 电脑壁纸",
            url: "https://pan.xunlei.com/s/VOUFepx-n8LOPZuNBqcQ7_KTA1?pwd=m46m#",
            description: "绘梨衣主题电脑壁纸的迅雷网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "火影忍者 电脑壁纸",
            url: "https://pan.quark.cn/s/63ddf8bf214c",
            description: "火影忍者主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "卡提希娅 电脑壁纸",
            url: "https://pan.xunlei.com/s/VOTRzgXJoKFcPwvZMsDOagp6A1?pwd=55jq#",
            description: "卡提希娅主题电脑壁纸的迅雷网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "陈都灵 电脑壁纸",
            url: "https://pan.xunlei.com/s/VOTMizoWs8Zfa2gq9_f6E0gBA1?pwd=trqs#",
            description: "陈都灵主题电脑壁纸的迅雷网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "三国杀 电脑壁纸",
            url: "https://pan.xunlei.com/s/VORdlNUVQUKtXVzBBbcrWT8FA1?pwd=vv3t#",
            description: "三国杀主题电脑壁纸的迅雷网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "电脑壁纸 AI系列",
            url: "https://pan.quark.cn/s/83f3f054916f",
            description: "AI系列电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "鞠婧祎 电脑壁纸",
            url: "https://pan.xunlei.com/s/VOOHE4tDrot0Lpl1JZzioP8aA1?pwd=np4a#",
            description: "鞠婧祎主题电脑壁纸的迅雷网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "轻音少女 电脑壁纸",
            url: "https://pan.quark.cn/s/ab6f2a3495c7",
            description: "轻音少女主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "若叶睦电脑壁纸",
            url: "https://pan.quark.cn/s/6e19ae2f8ed9",
            description: "若叶睦主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "海贼王电脑壁纸",
            url: "https://pan.quark.cn/s/9835847fb12d",
            description: "海贼王主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "灵魂潮汐 电脑壁纸",
            url: "https://pan.quark.cn/s/3f7693ae2a66",
            description: "灵魂潮汐主题电脑壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },
        {
            name: "治愈系电脑壁纸云兮",
            url: "https://pan.quark.cn/s/b2d5bf5f3861",
            description: "治愈系电脑壁纸云兮的夸克网盘资源",
            tag: "壁纸",
            subtag: "电脑壁纸"
        },

        {
            name: "Pixiviz",
            url: "https://pixiviz.xyz/",
            description: "二次元插画及艺术作品分享平台，提供各类动漫插画资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "Chnci",
            url: "https://www.chnci.cc/",
            description: "专注于探索二次元美学的平台，汇聚各类二次元艺术作品",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "SomeACG",
            url: "https://www.someacg.top/",
            description: "ACG壁纸精选平台，提供优质动漫、游戏相关壁纸资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "樱花廊",
            url: "https://sakuradisplay.com/",
            description: "聚焦高质量精美二次元美图的分享平台",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "PixivNow",
            url: "https://www.pixivs.cn/",
            description: "二次元插画资源平台，提供插画浏览与分享服务",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "Anime pictures",
            url: "https://anime-pictures.net",
            description: "专注于动漫图片的分享平台，涵盖各类动漫角色与场景插画",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "次元小镇",
            url: "https://dimtown.com/",
            description: "二次元爱好者社区，提供动漫、插画等内容交流与分享",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "米卡插画",
            url: "https://mikagogo.com/",
            description: "插画作品分享平台，聚集各类二次元及原创插画资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "插画世界",
            url: "https://www.vilipix.com/",
            description: "综合性插画平台，提供二次元及各类风格插画作品浏览",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "萌图社",
            url: "https://moetu.club/",
            description: "专注于萌系二次元图片的分享平台，汇聚各类萌系插画资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "触站",
            url: "https://www.huashi6.com/",
            description: "综合性艺术创作平台，涵盖二次元插画、漫画等多种创作形式",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "shuushuu",
            url: "https://e-shuushuu.net/",
            description: "二次元图片分享平台，提供动漫、游戏相关插画与壁纸资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "Zerochan",
            url: "https://www.zerochan.net/",
            description: "知名二次元图片数据库，涵盖动漫、游戏角色等各类插画资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "Wallspic",
            url: "https://wallspic.com/cn",
            description: "提供各类壁纸资源的平台，包含二次元主题壁纸分类",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "不移之火",
            url: "https://www.byzhihuo.com/",
            description: "二次元文化及插画分享平台，聚焦动漫艺术内容",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "微元素",
            url: "https://www.element3ds.com/",
            description: "涵盖游戏、动漫等数字艺术的创作社区，提供资源与交流服务",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "pixiv 插画交流网站",
            url: "https://www.pixiv.net/",
            description: "全球知名的插画交流平台，汇聚大量二次元创作者及作品",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "Pixiv Illustration Collection",
            url: "https://pixivic.com/?VNK=f11d0d22",
            description: "Pixiv插画合集展示平台，提供插画分类浏览与发现服务",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "pixivision",
            url: "https://www.pixivision.net/zh/",
            description: "Pixiv官方旗下的插画主题内容平台，提供创作解析与推荐",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "アボガド6",
            url: "https://www.avogado6.com/",
            description: "日本知名插画师个人平台，展示其独特风格的二次元插画作品",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "BoBoPic",
            url: "https://bobopic.com/",
            description: "图片分享平台，包含二次元插画、壁纸等多种类型资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "CGWallpapers",
            url: "https://www.cgwallpapers.com/",
            description: "CG风格壁纸平台，涵盖动漫、游戏等二次元相关CG壁纸",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "GameWallpapers",
            url: "https://www.gamewallpapers.com/",
            description: "游戏主题壁纸平台，包含大量二次元游戏相关壁纸资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },

        {
            name: "动漫壁纸 白丝",
            url: "https://pan.quark.cn/s/3ff0e81e6cff",
            description: "白丝主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "动漫壁纸 476张",
            url: "https://pan.quark.cn/s/e1e5726e35ec",
            description: "包含476张动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "动漫壁纸 245张",
            url: "https://pan.quark.cn/s/bb9a694941a7",
            description: "包含245张动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "动漫壁纸 812MB",
            url: "https://pan.baidu.com/s/1PSxbx6YOvEqL4bWtCrqBWQ?pwd=1234",
            description: "812MB容量的动漫壁纸百度网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "动漫壁纸合集",
            url: "https://pan.quark.cn/s/26bba35b9bb7",
            description: "动漫壁纸合集的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "WLOP鬼刀壁纸",
            url: "https://pan.xunlei.com/s/VONhQXu2rtGGsiWF0DdWLXToA1?pwd=4ijr#",
            description: "WLOP鬼刀系列动漫壁纸的迅雷网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "花火-崩铁",
            url: "https://pan.quark.cn/s/fd4c969fb3a9",
            description: "崩坏：星穹铁道花火主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "fate系列",
            url: "https://pan.quark.cn/s/237c8066cd70",
            description: "Fate系列动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "古风水墨少女",
            url: "https://pan.baidu.com/s/14wANVYaYerUdV-_LVU72xw?pwd=1234",
            description: "古风水墨风格少女动漫壁纸的百度网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "国漫女神壁纸 1697张",
            url: "https://pan.quark.cn/s/a8a14d5aaf42",
            description: "包含1697张国漫女神主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "陆雪琪#诛仙",
            url: "https://pan.quark.cn/s/c8dc0e7557f6",
            description: "诛仙陆雪琪主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "原神壁纸 2400张",
            url: "https://pan.quark.cn/s/fd13aeb7dca4",
            description: "包含2400张原神主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "原神壁纸",
            url: "https://pan.quark.cn/s/232446b66ee7",
            description: "原神主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "水墨风刻晴",
            url: "https://pan.quark.cn/s/08ea2c6970a0",
            description: "水墨风格原神刻晴主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "原神古风花嫁",
            url: "https://pan.quark.cn/s/b2ecded3a0db",
            description: "原神古风花嫁主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "海贼王 女帝",
            url: "https://pan.quark.cn/s/843ae648166d",
            description: "海贼王女帝主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "崩坏星穹铁道 45张",
            url: "https://pan.quark.cn/s/1c2243fa1551",
            description: "包含45张崩坏星穹铁道主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "鸣潮壁纸64张",
            url: "https://pan.quark.cn/s/1f8234b061ca",
            description: "包含64张鸣潮主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "卡芙卡壁纸",
            url: "https://pan.quark.cn/s/1887f9db37a9",
            description: "崩坏星穹铁道卡芙卡主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "孤独摇滚 波奇酱",
            url: "https://pan.quark.cn/s/7643d2bd5819",
            description: "孤独摇滚波奇酱主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },
        {
            name: "鬼灭之刃壁纸",
            url: "https://pan.quark.cn/s/a4550aebfa02",
            description: "鬼灭之刃主题动漫壁纸的夸克网盘资源",
            tag: "壁纸",
            subtag: "动漫壁纸"
        },


        // 音乐素材

        {
            name: "5sing音乐",
            url: "http://5sing.kugou.com/index.html",
            description: "酷狗音乐开放平台",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "歌曲宝",
            url: "https://www.gequbao.com/",
            description: "歌曲下载平台，提供各类歌曲的搜索与下载服务",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "网易云音乐",
            url: "https://music.163.com/#",
            description: "版权音乐不多，但评论区强大的音乐平台，涵盖多类型歌曲与社区互动功能",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "千千音乐",
            url: "https://music.taihe.com/",
            description: "百度旗下的音乐平台，提供丰富音乐资源及在线听歌、下载等服务",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "熊猫无损音乐",
            url: "https://www.xmwav.com/",
            description: "专注于音乐无损下载的平台，提供高品质无损音乐资源",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "多多DJ",
            url: "http://www.duoduodj.com/",
            description: "提供DJ车载音乐下载的平台，收录多种风格DJ音乐",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "品 • 歌",
            url: "https://music.heheda.top/#/music/playlist",
            description: "在线音乐网站，提供各类音乐播放及歌单资源",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "MyFreeMP3",
            url: "https://tool.liumingye.cn/music/?page=homePage#/",
            description: "支持MP3免费下载的平台，可搜索并获取免费音乐文件",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "听蛙纯音乐",
            url: "https://www.itingwa.com/",
            description: "专注轻音乐纯音乐分享、试听、下载、推荐及排行的平台",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "灯社",
            url: "http://www.dengshe.com/",
            description: "提供灯社演唱会下载资源的平台",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "音乐直链搜索",
            url: "https://music.liuzhijin.cn/",
            description: "支持多平台音乐资源一键搜索的工具，方便快速查找音乐",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "CD包音乐网",
            url: "https://www.cdbao.net/",
            description: "专业的无损音乐论坛，提供APE、FLAC、WAV等格式音乐专辑资源",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "动漫FM",
            url: "http://www.dongman.fm/",
            description: "有逼格的动漫社区，提供动漫相关音乐及内容",
            tag: "音乐",
            subtag: "音乐网站"
        },
        {
            name: "猫耳FM",
            url: "https://www.missevan.com/",
            description: "专注二次元音频内容的平台，提供动漫原声、广播剧等资源",
            tag: "音乐",
            subtag: "音乐网站"
        },

        {
            name: "猫看",
            url: "https://www.maokan.cc/",
            description: "在线白噪音网站，体验宁静与专注的氛围",
            tag: "音乐",
            subtag: "白噪音"
        },
        {
            name: "ambiphone",
            url: "https://ambiph.one/",
            description: "在线白噪音网站，适合睡眠和工作等场景，打开即用，无需注册",
            tag: "音乐",
            subtag: "白噪音"
        },
        {
            name: "FreeMind",
            url: "https://freemind.fit/",
            description: "专注、冥想、放松、睡眠类白噪音平台，轻松创建专注或放松的音乐氛围",
            tag: "音乐",
            subtag: "白噪音"
        },
        {
            name: "Earth.fm",
            url: "https://earth.fm/",
            description: "提供自然环境相关白噪音的在线平台",
            tag: "音乐",
            subtag: "白噪音"
        },
        {
            name: "Rainyscope",
            url: "https://rainyscope.com/",
            description: "以雨声等自然白噪音为核心的在线网站",
            tag: "音乐",
            subtag: "白噪音"
        },
        {
            name: "lofi.co",
            url: "https://lofi.co/",
            description: "提供lofi风格白噪音及音乐的在线平台，适合专注或放松场景",
            tag: "音乐",
            subtag: "白噪音"
        },
        {
            name: "tree.fm",
            url: "https://www.tree.fm/",
            description: "以自然环境音（如树林声）为主的白噪音在线网站",
            tag: "音乐",
            subtag: "白噪音"
        },
        {
            name: "Rainy Mood",
            url: "https://www.rainymood.com/",
            description: "主打雨声白噪音的平台，适用于睡眠和学习场景",
            tag: "音乐",
            subtag: "白噪音"
        },
        {
            name: "保持专注",
            url: "https://www.noisli.com/",
            description: "提供各类白噪音资源，帮助用户保持专注的在线平台",
            tag: "音乐",
            subtag: "白噪音"
        },

        {
            name: "Beyond音乐合集",
            url: "https://pan.quark.cn/s/4487c2d622f4",
            description: "【无损音乐集合】Beyond经典重现，无损音乐合集的夸克网盘资源",
            tag: "音乐",
            subtag: "音乐资源"
        },

        {
            name: "车载U盘音乐",
            url: "https://pan.quark.cn/s/f36bc513516c",
            description: "包含3000首MP3和200个MV的车载U盘音乐夸克网盘资源",
            tag: "音乐",
            subtag: "音乐资源"
        },
        {
            name: "AI孙燕姿歌曲",
            url: "https://pan.quark.cn/s/beada755068b",
            description: "精选300首AI孙燕姿歌曲的夸克网盘资源",
            tag: "音乐",
            subtag: "音乐资源"
        },
        {
            name: "文姬MV",
            url: "https://pan.quark.cn/s/2db7a0ba46ad",
            description: "文姬MV的夸克网盘资源",
            tag: "音乐",
            subtag: "音乐资源"
        },
        {
            name: "【中国女主播热舞】",
            url: "https://pan.quark.cn/s/77914b833976",
            description: "419G容量【中国女主播热舞】视频资源的夸克网盘资源",
            tag: "音乐",
            subtag: "音乐资源"
        },
        {
            name: "3000首英文歌曲",
            url: "https://pan.quark.cn/s/595601de998c",
            description: "28G容量3000首英文歌曲精选合集的夸克网盘资源",
            tag: "音乐",
            subtag: "音乐资源"
        },
        {
            name: "抖音车载DJ音乐精选串烧 26G",
            url: "https://pan.quark.cn/s/26d6f7bd2be3",
            description: "26G容量抖音车载DJ音乐精选串烧的夸克网盘资源",
            tag: "音乐",
            subtag: "音乐资源"
        },


        {
            "name": "山音.apk",
            "url": "https://pan.quark.cn/s/6248d166ffe2",
            "description": "体积仅 495KB 的轻量音乐软件，支持歌曲下载与 MV 下载，安卓端版本",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "11 款车机听歌软件",
            "url": "https://pan.quark.cn/s/02c4e965daac",
            "description": "包含 11 款车机专属听歌软件，适合多种车型，提供终身 VIP 权益",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "咕咕音乐",
            "url": "https://pan.quark.cn/s/9fd6c280a6f5",
            "description": "咕咕音乐软件，提供海量歌曲免费听歌服务",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "免费铃声秀",
            "url": "https://pan.quark.cn/s/1da952a147e2",
            "description": "免费铃声秀工具，提供海量好听铃声资源",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "11 款免费听歌软件",
            "url": "https://pan.quark.cn/s/53c6a1abc168",
            "description": "包含 11 款免费听歌软件，无充值要求，可免费使用音乐功能",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "咪咕爱唱",
            "url": "https://pan.quark.cn/s/f85218fa7f3f",
            "description": "咪咕爱唱 v4_10_001 盒子版，会员版，支持唱歌相关功能",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "尼卡音乐.apk",
            "url": "https://pan.quark.cn/s/eef6d974af7f",
            "description": "功能全面的免费音乐 APP，安卓端版本",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "小旋风 V1.1.6",
            "url": "https://pan.quark.cn/s/76e36dd72175",
            "description": "版本号为 V1.1.6 的小旋风软件，可收听全国免费广播",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "洛雪音乐",
            "url": "https://pan.quark.cn/s/7f10feb66c0b",
            "description": "洛雪音乐软件，支持全网付费歌曲免费试听下载，更新多个音源",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "听下音乐 Plus",
            "url": "https://pan.quark.cn/s/f8b79a6d2d37",
            "description": "一款插画 UI 风格的音乐下载神器，无视付费限制，可免费下载音乐",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "聆听音乐 v1.6.0",
            "url": "https://pan.quark.cn/s/4d503b22e699",
            "description": "版本号为 v1.6.0 的聆听音乐软件，小巧简洁，可搜索全网无损音质音源，无广告免费版",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "海贝音乐 4.3.1",
            "url": "https://pan.quark.cn/s/0f4a8cb178ae",
            "description": "版本号为 4.3.1 的海贝音乐软件，提供专业音乐播放服务",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "酷狗概念版_4.0.0",
            "url": "https://pan.quark.cn/s/0fa3c32e8771",
            "description": "版本号为 4.0.0 的酷狗概念版软件，具备特色音乐播放功能",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "波点音乐_4.4.5",
            "url": "https://pan.quark.cn/s/468ee59b00c9",
            "description": "版本号为 4.4.5 的波点音乐软件，去广告版，全新升级，完全免费",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "音乐软件",
            "url": "https://pan.quark.cn/s/cf1908c69bc7",
            "description": "包含各类音乐相关功能的软件资源",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "椒盐音乐_8.7.3.apk",
            "url": "https://pan.quark.cn/s/717c0b83a0eb",
            "description": "版本号为 8.7.3 的椒盐音乐软件，安卓端版本，提供音乐播放服务",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "Fly 音乐 Plus_1.2.5",
            "url": "https://pan.quark.cn/s/68b869cf4380",
            "description": "版本号为 1.2.5 的 Fly 音乐 Plus 软件，具备音乐相关特色功能",
            "tag": "音乐",
            "subtag": "音乐APP"
        },
        {
            "name": "我的听书",
            "url": "https://pan.quark.cn/s/d56e554ce0e8",
            "description": "专注于听书功能的软件，提供各类有声内容收听服务",
            "tag": "音乐",
            "subtag": "音乐APP"
        },






        // 书籍资源
        {
            name: "书韵斋",
            url: "https://xiaobaoxia.com/yuedu.html",
            description: "电子书资源导航",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "微信读书",
            url: "https://weread.qq.com",
            description: "提供极致阅读体验",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "一单书",
            url: "https://yidanshu.com/",
            description: "读有价值的书",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "Z-Library",
            url: "https://zh.zlibrarye.ru/",
            description: "世界上最大的电子图书馆。自由访问知识和文化。",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "阅读链",
            url: "https://www.yuedu.pro",
            description: "好书相伴，成就非凡",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "爱思想",
            url: "https://www.aisixiang.com/",
            description: "学习型社会领航者",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "电子书100G",
            url: "https://pan.xunlei.com/s/VOMkAtmfrVwSqhl8srrSo0H_A1?pwd=42v7#",
            description: "迅雷网盘资源",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "烟海",
            url: "http://www.yanhainav.cn/",
            description: "中国古典学术资源导航",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "电子书",
            url: "https://545c.com/dir/7823036-11625293-090948",
            description: "诚通网盘电子书",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "精品电子书",
            url: "https://dylanbai8.github.io/ideahub/#X:/%E7%B2%BE%E5%93%81%E8%B5%84%E6%BA%90",
            description: "82个分卷 共2492本电子书 合计 9.66 GB",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "超星读书",
            url: "http://book.chaoxing.com/",
            description: "电子书在线免费阅读网站-中文免费电子书阅读网站",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "畅想之星",
            url: "https://www.cxstar.com/",
            description: "优质电子书",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "书籍知识库",
            url: "https://www.zhishikoo.com/",
            description: "优质mobi,azw3,TXT,PDF,epub格式电子书分享站",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "快吧软件",
            url: "https://www.fast8.com/list/6_1.html",
            description: "电子书籍类电子书籍，mobi、epub、azw3、PDF和txt等各种版本供您选择下载。",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "点书网",
            url: "https://dianshu.xyz/",
            description: "提供丰富的电子图书、畅销书排行榜。",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "书山有路",
            url: "http://www.ssylu.com",
            description: "博客式电子书分享下载站",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "精品电子书",
            url: "https://dylanbai8.github.io/ideahub",
            description: "基于github，约10G电子书",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "风陵渡书屋",
            url: "http://www.eybook.com",
            description: "只上传好书",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "推书圈",
            url: "http://www.vzhuanba.com",
            description: "新站，书较少",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "KDBooks",
            url: "https://www.kdlbook.cn",
            description: "精选书单",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "读书小站",
            url: "https://ibooks.org.cn",
            description: "悦读不孤读",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "书伴",
            url: "https://bookfere.com",
            description: "Kindle伴侣：为净心阅读而生",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "多读",
            url: "http://www.duodu.cc",
            description: "电子书网盘资源下载",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "苦瓜书盘",
            url: "https://www.kgbook.com",
            description: "古典、现代文学类书籍",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "看医学",
            url: "http://www.kanyixue.com",
            description: "医学类书籍",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "偶书",
            url: "https://obook.cc",
            description: "小站，书单不错",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "译言图书",
            url: "http://book.yeeyan.com",
            description: "自主、高效的图书协作翻译平台",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "E书联盟",
            url: "https://www.book118.com/index.html",
            description: "PDF电子书",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "恩京书房",
            url: "https://www.enjing.com",
            description: "界面非常好，提供多种格式下载",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "个人学习网",
            url: "http://www.pdfbook.cn/",
            description: "经济管理、艺术摄影等书籍",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "花卷妈",
            url: "http://www.huajuanma.com",
            description: "专注儿童电子书资源",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "云阅读",
            url: "http://cajviewer.cnki.net/cajcloud/",
            description: "知网研发的阅读器，看论文",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "Z-Library",
            url: "https://z-library.sk",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "安娜的档案",
            url: "https://zh.annas-archive.org",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "一起读书",
            url: "https://www.17dushu.cn",
            description: "电子书下载",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "知轩藏书",
            url: "https://new.zxcs.info",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "古登堡计划",
            url: "https://www.gutenberg.org",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "书葵网",
            url: "https://www.shukui.net/",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "偶书",
            url: "https://obook.cc/",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "爱悦读",
            url: "https://www.iyd.wang/",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "书伴",
            url: "https://bookfere.com/",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "雅书",
            url: "https://yabook.org",
            description: "个人学习好书推荐与知识分享",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "文渊阁",
            url: "https://www.wenyuange.org",
            description: "开源网站",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "恩京的书屋",
            url: "http://www.enjing.net",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "多阅读",
            url: "https://moreread.me",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "熊猫速读",
            url: "https://qread.xmsoushu.com",
            description: "收集精品视频读书笔记或好书分享的网站",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "Open Access Library",
            url: "https://www.oalib.com",
            description: "期刊投稿",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "文泉书局",
            url: "https://wqbook.wqxuetang.com/m/home",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "书籍知识库",
            url: "https://www.zhishikoo.com",
            description: "优质mobi,azw3,TXT,PDF,epub格式电子书分享站",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "高教书苑",
            url: "https://ebook.hep.com.cn",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "豆瓣",
            url: "https://m.douban.com/book",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "点书网",
            url: "http://dianshu.xyz",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "kindle 吧",
            url: "https://www.kindle8.net",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "小鱼速读",
            url: "https://www.xysudu.com/",
            description: "收集了大量B站上的书籍解读视频，快速了解书籍",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "什么值得读",
            url: "https://book.jiandan.link/",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "小木虫",
            url: "http://mob.muchong.com",
            description: "学术科研互动社区",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "四大名著",
            url: "http://www.sdmzh.com.cn",
            description: "名著解读讨论",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "北大法宝",
            url: "https://www.pkulaw.com/law",
            description: "法律法规数据库",
            tag: "电子书",
            subtag: "电子书平台"
        },
        {
            name: "免费医学电子书",
            url: "http://freebooks4doctors.com/",
            description: "",
            tag: "电子书",
            subtag: "电子书平台"
        },

        {
            name: "知乎付费1090篇合集",
            url: "https://pan.quark.cn/s/c005feadb461",
            description: "精选知乎各领域的深度好文的夸克网盘资源",
            tag: "电子书",
            subtag: "资源"
        },
        {
            name: "天涯神贴全集整理",
            url: "https://pan.quark.cn/s/8be8a3e39efe",
            description: "天涯神贴全集整理的夸克网盘资源",
            tag: "电子书",
            subtag: "资源"
        },
        {
            name: "道教法术",
            url: "https://pan.quark.cn/s/f675df737a43",
            description: "道教法术【PDF】格式的夸克网盘资源",
            tag: "电子书",
            subtag: "资源"
        },
        {
            name: "李宗吾厚黑系列",
            url: "https://pan.baidu.com/s/1ljYVVVxh95I4QuMZ_pyaLQ?pwd=1234",
            description: "包含9本李宗吾厚黑系列书籍的百度网盘资源",
            tag: "电子书",
            subtag: "资源"
        },
        {
            name: "营销书籍",
            url: "https://pan.baidu.com/s/1WcIbWY5TOSVPW19I2zNx0Q?pwd=1234",
            description: "营销类书籍的百度网盘资源",
            tag: "电子书",
            subtag: "资源"
        },
        {
            name: "赚钱的隐秘法则",
            url: "https://pan.quark.cn/s/2ce720469e79",
            description: "赚钱的隐秘法则【PDF】格式的夸克网盘资源",
            tag: "电子书",
            subtag: "资源"
        },
        {
            name: "电子书100G",
            url: "https://pan.xunlei.com/s/VOMkAtmfrVwSqhl8srrSo0H_A1?pwd=42v7#",
            description: "100G容量电子书的迅雷网盘资源",
            tag: "电子书",
            subtag: "资源"
        },
        {
            name: "啃书网小说22W本",
            url: "https://pan.quark.cn/s/868b60f33d6b",
            description: "包含22万本小说、640G容量的夸克网盘资源",
            tag: "电子书",
            subtag: "资源"
        },

        // 学习资源

        {
            name: "阳光高考网",
            url: "https://gaokao.chsi.com.cn/",
            description: "教育部高校招生阳光工程指定平台",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "广东省教育考试院",
            url: "https://eea.gd.gov.cn/index.html",
            description: "",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "简单学习论坛",
            url: "https://bbs.jd100.com/",
            description: "中高考学习交流社区",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "元素周期表",
            url: "https://pt.ziziyi.com/",
            description: "在线学习元素周期表",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "电子课本",
            url: "http://www.dzkbw.com/",
            description: "",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "中小学智慧教育平台",
            url: "https://basic.smartedu.cn/",
            description: "由教育部在“国家中小学网络云平台”基础上改版升级而来，是官方重要的智慧教育平台",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "国家教育资源公共服务平台",
            url: "http://www.eduyun.cn/",
            description: "资源丰富，包含教学设计、教学课件等，适合不同学科和年级的师生，搜索功能强大，界面友好",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "第二教育网",
            url: "https://www.dearedu.com/",
            description: "为学校及教师提供教案、课件、试题、学案、素材、安全教育、清北学霸公开课、教师成长培训、学生学习方法等资源和课程",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "21世纪教育网",
            url: "https://www.21cnjy.com/",
            description: "国内排名前列的中小学教育资源网，提供全国中小学各版本教材的课件、教案、学案、备课素材、试卷练习等资源下载",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "中国数字科技馆",
            url: "http://www.cdstm.cn/",
            description: "专注于科普教育，提供丰富的数字化科普资源，如图片、动漫、音像等，有助于拓展学生知识面",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "一师一优课网站",
            url: "http://1s1yk.eduyun.cn/",
            description: "官方影响力大，积累了大量优质教育资源，包括视频和课件等",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "吾课网",
            url: "http://www.51wk.com/",
            description: "提供“状元成才路慕课堂”优质教学资源，涵盖小学、初中、高中全科的视频资源",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "中小学视频网",
            url: "http://www.zxxsp.com/",
            description: "提供大量免费的中小学视频资源，内容丰富",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "教视网",
            url: "https://zujuan.xkw.com/",
            description: "提供丰富的教育视频资源，包括教学案例、名师讲堂等",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "中华语文第一报",
            url: "https://www.zhyww.cn/",
            description: "语文报社被誉为“中华语文第一报”，是全国中语会、小语会会报，创建于1978年，拥有《语文报》《语文教学通讯》及语文报官网三大优秀文化品牌",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "语文迷",
            url: "https://www.yuwenmi.com/",
            description: "专业的语文学习网站，开设汉字、词语、成语、句子、段落、作文、古诗、故事、国学、文章阅读等栏目，致力于提升语文爱好者听、说、读、写、思等能力",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "中小学生作文网",
            url: "https://www.zuowen.com/",
            description: "提供专业、原创中小学生作文，包括中考满分作文、高考满分作文、优秀作文大全、作文素材、作文辅导、英语作文等，支持投稿",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "奥数网",
            url: "https://www.aoshu.com/",
            description: "专业的小学升学门户网站，提供及时的小学升学政策、小学考试、特长生、奥数题及答案、重点中学等升学信息",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "中学化学资料网",
            url: "http://www.e-huaxue.com/",
            description: "专注化学学科，精编各地精华高中化学、初中化学资料，包括备课资料、章末复习与测试、专题总结与训练、各类考试试题、课件、教案等",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "中国历史教学园地",
            url: "http://www.zxls.com/",
            description: "包含高中旧教材相关的中学历史教学资源",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "学而思",
            url: "https://online.xueersi.com/",
            description: "课程设计以兴趣探索为出发点，培养孩子通过现象看本质的能力和掌握解决问题的工具，致力于把孩子的特长发展成未来立足社会的竞争力，培养多元化人才",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "素养瑞文网",
            url: "https://www.ruiwen.com/",
            description: "提供优质实用美文，包含随笔、日记、古诗文、实用文、总结、计划、祝福语、句子、职场文档等，为写作提供指导和素材",
            tag: "学习",
            subtag: "中小学"
        },
        {
            name: "中学学科网",
            url: "https://www.zxxk.com/",
            description: "为教师提供优质的试题、试卷、课件、教案等教学资源，内容涵盖K12领域小学、初中、高中、中职全部学科学段，服务教师教学教研和家校协同育人",
            tag: "学习",
            subtag: "中小学"
        },

        {
            name: "爱课程",
            url: "https://www.icourses.cn/home/",
            description: "",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "简答题",
            url: "https://www.jiandati.com/",
            description: "简洁、实用的找答案题库",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "中国大学MOOC",
            url: "https://www.icourse163.org/",
            description: "优质在线课程学习平台",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "大学资源网",
            url: "https://www.dxzy163.com/",
            description: "自我提升的学习平台",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "大学课件下载",
            url: "http://download.cucdc.com/",
            description: "",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "学堂在线",
            url: "https://www.xuetangx.com/",
            description: "一个非常棒的在线学习平台，与众多国内外高校合作，提供丰富的课程资源。",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "网易云课堂",
            url: "https://study.163.com/",
            description: "除了大学课程，网易云课堂还提供各种实用技能课程，如编程语言、设计软件、职场技能等。",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "高教书苑",
            url: "https://ebook.hep.com.cn/index.html#/index",
            description: "",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "科学文库",
            url: "https://book.sciencereading.cn/shop/main/Login/shopFrame.do",
            description: "",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "图灵社区",
            url: "https://www.ituring.com.cn/book",
            description: "",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "中国国家图书馆",
            url: "https://www.nlc.cn/web/index.shtml",
            description: "中国国家数字图书馆 · 国家典籍博物馆",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "大学教材教辅",
            url: "http://www.tushu007.com/jiaocaijiaofu/daxuejiaocaijiaofu/",
            description: "",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "谷歌学术",
            url: "https://gfsoso.99lb.net/scholar.html",
            description: "",
            tag: "学习",
            subtag: "大学"
        },
        {
            name: "百度学术",
            url: "https://xueshu.baidu.com/",
            description: "保持学习的态度",
            tag: "学习",
            subtag: "大学"
        },

        {
            name: "网易公开课",
            url: "https://open.163.com/",
            description: "提供海量高质量公开课视频，涵盖多个学科领域。",
            tag: "学习",
            subtag: "公开课"
        },
        {
            name: "爱课程",
            url: "http://www.icourses.cn/",
            description: "中国大学精品开放课程",
            tag: "学习",
            subtag: "公开课"
        },
        {
            name: "新浪公开课",
            url: "http://open.sina.com.cn/",
            description: "",
            tag: "学习",
            subtag: "公开课"
        },
        {
            name: "国图公开课",
            url: "http://open.nlc.cn/onlineedu/client/index.htm",
            description: "",
            tag: "学习",
            subtag: "公开课"
        },
        {
            name: "中国大学MOOC",
            url: "https://www.icourse163.org/",
            description: "优质在线课程学习平台",
            tag: "学习",
            subtag: "公开课"
        },
        {
            name: "TED",
            url: "https://www.ted.com",
            description: "",
            tag: "学习",
            subtag: "公开课"
        },
        {
            name: "好知网",
            url: "http://www.howzhi.com/",
            description: "重拾学习乐趣",
            tag: "学习",
            subtag: "公开课"
        },
        {
            name: "edX",
            url: "https://www.edx.org/",
            description: "Build new skills. Advance your career.",
            tag: "学习",
            subtag: "公开课"
        },
        {
            name: "Coursera",
            url: "https://www.coursera.org/",
            description: "一流教育者提供在线课程和证书。免费加入",
            tag: "学习",
            subtag: "公开课"
        },

        {
            name: "UMOOCs",
            url: "https://moocs.unipus.cn/",
            description: "提供免费并且丰富的的外语课程。",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "田间小站",
            url: "https://www.tjxz.cc/",
            description: "高级英语学习",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "简明日语",
            url: "https://www.nhk.or.jp/lesson/zh/",
            description: "免费学习日语",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "LingoHut",
            url: "https://www.lingohut.com/",
            description: "用自己的母语来学习超过45 种语言",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Mangapanda",
            url: "https://mangapanda.onl/search",
            description: "看漫画学英语",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "柯帕斯英语网",
            url: "https://www.cpsenglish.com",
            description: "提供高考英语真题翻译，各种英语语法",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "趣词词典",
            url: "https://www.quword.com/",
            description: "有助记提示，帮你更好的记住单词",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "泸江英语",
            url: "https://www.hjenglish.com/",
            description: "零基础学英语、四六级考试、考研英语、商务英语",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "可可英语",
            url: "https://www.kekenet.com/read/news/",
            description: "提供英语新闻文章，在学习英语中，增长自己的见识，了解时事。",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "老烤鸭雅思",
            url: "http://www.laokaoya.com/",
            description: "专注雅思备考的一个网站，提供雅思听力、口语、阅读、写作等多个方面的内容，还有备考策略和留学申请攻略。",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "英语流利说",
            url: "https://www.liulishuo.com/",
            description: "轻松学英语，用人工智能老师",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "英语台词社",
            url: "https://www.taicishe.com/",
            description: "为广大英语爱好者服务，目前已经搜集54000+电影，110000+集美剧台词",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Linggle",
            url: "https://linggle.com/",
            description: "提供英文写作、阅读、词典功能。写作方面有文法改錯等；阅读有随贴随读等；词典支持创新搜索方式",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Toucan",
            url: "https://jointoucan.com/",
            description: "一款免费浏览器扩展程序，可在浏览网页时学习新语言，提供即时翻译、测验游戏，还能跟踪学习进度",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Cambly",
            url: "https://www.cambly.com/",
            description: "在线英语学习平台，提供与母语者的实时对话课程，课程类型多样，满足不同年龄段和学习目标的需求",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Grammarly",
            url: "https://app.grammarly.com/",
            description: "AI写作辅助工具，可检查语法错误、优化文本，有免费和付费版本，适用于个人和企业",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Ludwig",
            url: "https://ludwig.guru/",
            description: "英语写作增强平台，提供多种写作工具，如语法检查、句子改写等，帮助用户提升写作水平",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "爱拓奇italki",
            url: "https://www.italki.cn/",
            description: "在线语言学习平台，提供150多种语言的一对一课程，教师资源丰富，可满足不同预算和时间安排",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Babbel",
            url: "https://www.babbel.com/",
            description: "在线语言学习平台，采用有效学习方法，提供个性化课程，帮助用户学习多种语言，提升语言技能",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "LingoDeer",
            url: "https://www.lingodeer.com/",
            description: "支持多语言学习的应用，课程由专家设计，有详细语法解释、高清音频等，学习方式有趣有效",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Rosetta Stone",
            url: "https://www.rosettastone.com/",
            description: "为企业、教育机构和培训中心提供外语培训解决方案，通过云计算平台实现个性化学习",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Visuwords",
            url: "https://visuwords.com/",
            description: "可视化词典和同义词库，以视觉方式呈现语言，方便用户探索词汇关系，适用于学习和创作",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "TV5MONDE",
            url: "https://enseigner.tv5monde.com/",
            description: "为法语教师提供免费教学资源的网站，资源涵盖不同年龄段和水平，形式多样",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "田间小站",
            url: "https://www.tianfateng.cn/",
            description: "分享英语词汇、词源知识，还有好书下载等内容，帮助用户深入学习英语词汇",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Duolingo",
            url: "https://www.duolingo.com/",
            description: "免费有趣的语言学习平台，采用科学教学方法，提供个性化学习体验，涵盖多种语言",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Memrise",
            url: "https://www.memrise.com/",
            description: "语言学习应用，提供母语者视频，通过情景练习和AI反馈提升口语能力",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "百词斩",
            url: "http://www.baicizhan.com/",
            description: "超2亿人使用的背单词APP，专注考试词汇，通过图形记忆等方式帮助用户高效背单词",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "每日英语听力",
            url: "http://dict.eudic.net/ting",
            description: "提供丰富英语听力资源，包括新闻、影视原声、公开课等，助力提升听力水平",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "Maspeak",
            url: "https://www.maspeak.com/",
            description: "有趣的语言词汇学习平台，帮助用户学习新语言的词汇",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "ESLBUZZ",
            url: "https://www.eslbuzz.com/",
            description: "为语言学习者提供教育内容的网站，涵盖学术写作、文学知识、语法学习等方面",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "HiNative",
            url: "https://lang-8.com/",
            description: "语言学习问答社区，提供文本纠正、发音检查等功能，帮助学习者解决语言学习问题",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "声同小语种论坛",
            url: "http://www.somdom.com/",
            description: "小语种学习交流论坛，提供多种小语种学习资料和交流平台",
            tag: "学习",
            subtag: "外语学习"
        },
        {
            name: "有道精品课",
            url: "https://ke.youdao.com/",
            description: "提供各类课程，包括AI产品、升学规划、素养培养等，师资力量雄厚，有多种课程类型",
            tag: "学习",
            subtag: "外语学习"
        },

        {
            name: "剪映基础剪辑教程",
            url: "https://pan.quark.cn/s/52015b341fa1",
            description: "剪映APP基础剪辑教程的夸克网盘资源",
            tag: "学习",
            subtag: "拍摄剪辑"
        },
        {
            name: "剪映专业版剪辑课程",
            url: "https://pan.quark.cn/s/ace52ea75f49",
            description: "2025年剪映专业版剪辑课程的夸克网盘资源",
            tag: "学习",
            subtag: "拍摄剪辑"
        },
        {
            name: "剪映视频剪辑",
            url: "https://pan.quark.cn/s/4524e971b97d",
            description: "《剪映视频剪辑从小白到大师(教程+PDF+配套素材)》的夸克网盘资源",
            tag: "学习",
            subtag: "拍摄剪辑"
        },
        {
            name: "手机短视频拍摄课程",
            url: "https://pan.quark.cn/s/ce4a36524bd7",
            description: "《手机运镜短视频拍摄剪辑课程》的夸克网盘资源",
            tag: "学习",
            subtag: "拍摄剪辑"
        },
        {
            name: "PR入门教程",
            url: "https://pan.quark.cn/s/f2ccf96f4339",
            description: "《PR从零基础入门到视频剪辑大神教程》(100集全)的夸克网盘资源",
            tag: "学习",
            subtag: "拍摄剪辑"
        },
        {
            name: "抖音高清剪辑全教程",
            url: "https://pan.quark.cn/s/55828102be17",
            description: "《抖音高清剪辑全教程》的夸克网盘资源",
            tag: "学习",
            subtag: "拍摄剪辑"
        },
        {
            name: "手机短视频快速入门",
            url: "https://pan.quark.cn/s/a49e391283a5",
            description: "《从0到1玩转手机短视频：从前期拍摄到后期剪辑，结合实操案例，快速入门》的夸克网盘资源",
            tag: "学习",
            subtag: "拍摄剪辑"
        },
        {
            name: "零基础学习手机剪辑",
            url: "https://pan.quark.cn/s/fd614ed0a0f0",
            description: "《零基础学习手机剪辑入门到精通》全套视频教程+课件的夸克网盘资源",
            tag: "学习",
            subtag: "拍摄剪辑"
        },
        {
            name: "PS课程初、中、高合集",
            url: "https://pan.quark.cn/s/d8c02f0b4f40",
            description: "PS教程PS课程初、中、高合集的夸克网盘资源",
            tag: "学习",
            subtag: "拍摄剪辑"
        },


        // 软件资源

        {
            name: "软件库",
            url: "https://pan.quark.cn/s/7a5ce061845b",
            description: "各类软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "动漫软件",
            url: "https://pan.quark.cn/s/7170dc15a462",
            description: "动漫相关软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "漫画软件",
            url: "https://pan.quark.cn/s/149ce566377b",
            description: "漫画阅读及相关软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "影视软件",
            url: "https://pan.quark.cn/s/f60f8bd70e5f",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "磁力软件",
            url: "https://pan.quark.cn/s/2c9fafc04df2",
            description: "磁力相关工具软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "小说软件",
            url: "https://pan.quark.cn/s/21fbf9005e6b",
            description: "小说阅读类软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "壁纸软件",
            url: "https://pan.quark.cn/s/17c63d978c69",
            description: "壁纸获取及设置类软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "音乐听书",
            url: "https://pan.quark.cn/s/cf1908c69bc7",
            description: "音乐播放及听书类软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "海外软件",
            url: "https://pan.quark.cn/s/7a09493ba80e",
            description: "海外地区相关软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "播放器",
            url: "https://pan.quark.cn/s/b26dbee12f9e",
            description: "各类视频音频播放器软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "实用工具",
            url: "https://pan.quark.cn/s/c014db5bc919",
            description: "实用工具类软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "学习软件",
            url: "https://pan.quark.cn/s/0c731605fa1a",
            description: "学习辅助类软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "拍摄美化",
            url: "https://pan.quark.cn/s/61e8023bf4cf",
            description: "拍摄及图片美化类软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "电脑软件",
            url: "https://pan.quark.cn/s/c152c86d489c",
            description: "电脑端各类软件资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "ios免费看剧app",
            url: "https://pan.quark.cn/s/39f2d67643e5",
            description: "iOS系统免费看剧类APP资源的夸克网盘集合",
            tag: "软件",
            subtag: "软件资源"
        },
        {
            name: "小爆虾软件站",
            url: "https://xiaobaoxia.com/app.html",
            description: "软件资源导航",
            tag: "软件",
            subtag: "软件站"
        },


        // 游戏资源

        {
            name: "游戏资源 6.5TB",
            url: "https://pan.quark.cn/s/720a4bd60401",
            description: "游戏资源大合集 6.5TB的夸克网盘资源",
            tag: "游戏",
            subtag: "游戏资源"
        },
        {
            name: "主播之光（57.7G）",
            url: "https://pan.quark.cn/s/64721bbc86a2",
            description: "第一人称真人互动叙事产品。你需集训山与海传媒的五位 “问题” 女主播，借休比交易获得 “探心” 能力，在完成集训 KPI 的同时，揭开她们不为人知的内心世界。的夸克网盘资源",
            tag: "游戏",
            subtag: "游戏资源"
        },
        {
            name: "WeMod",
            url: "https://pan.quark.cn/s/f8f15983c797",
            description: "适用于 PC 单机游戏的修改器应用，它提供了上千款游戏的修改器，包括作弊、训练器和模组等的夸克网盘资源",
            tag: "游戏",
            subtag: "游戏资源"
        },
        {
            name: "NES游戏合集923个",
            url: "https://pan.quark.cn/s/a6e0a25d3f73",
            description: "FC游戏 红白机 NES游戏合集923个的夸克网盘资源",
            tag: "游戏",
            subtag: "游戏资源"
        },
        {
            name: "vam虚拟女友",
            url: "https://pan.xunlei.com/s/VNyQAunukYrAC5NlGgJBbVNOA1?pwd=v2t6#",
            description: "最强的女友模拟器vam，支持VR的迅雷网盘资源",
            tag: "游戏",
            subtag: "游戏资源"
        },
        {
            name: "女神保卫战：我的同居女神竟是小姨子",
            url: "https://pan.quark.cn/s/d6da9c867435",
            description: "女神保卫战：我的同居女神竟是小姨子的夸克网盘资源",
            tag: "游戏",
            subtag: "游戏资源"
        },
        {
            name: "请做coser的主人6",
            url: "https://pan.quark.cn/s/c7d7314a560a",
            description: "请做coser的主人6的夸克网盘资源",
            tag: "游戏",
            subtag: "游戏资源"
        },


        {
            name: "酷搜",
            url: "https://koyso.com/",
            description: "单机游戏下载站",
            tag: "游戏",
            subtag: "游戏网站"
        },
        {
            name: "资源避难所",
            url: "https://www.flysheep6.com/",
            description: "免费的游戏资源下载站",
            tag: "游戏",
            subtag: "游戏网站"
        },
        {
            name: "乐猪游戏",
            url: "https://www.lezhugame.com/",
            description: "提供单机游戏下载、安卓游戏、网游及单机手机游戏的平台",
            tag: "游戏",
            subtag: "游戏网站"
        },
        {
            name: "玖大猫游戏",
            url: "http://www.9dmgamemod.com/",
            description: "mod论坛及单机游戏下载平台",
            tag: "游戏",
            subtag: "游戏网站"
        },
        {
            name: "玉米粒游戏",
            url: "https://www.ymlyx.com/",
            description: "免费下载电脑单机游戏、安卓游戏、电脑软件等资源的平台",
            tag: "游戏",
            subtag: "游戏网站"
        },
        {
            name: "Git游戏",
            url: "http://www.gityx.com/",
            description: "提供汉化游戏资源的平台",
            tag: "游戏",
            subtag: "游戏网站"
        },
        {
            name: "山海之花",
            url: "https://cbge.top/",
            description: "免费游戏下载站，提供包含PC游戏、苹果游戏、安卓游戏和Switch游戏的夸克网盘资源",
            tag: "游戏",
            subtag: "游戏网站"
        },
        {
            name: "梨子乐游戏",
            url: "http://lzlgo.com/",
            description: "免费游戏下载平台",
            tag: "游戏",
            subtag: "游戏网站"
        },
        {
            name: "老六游戏站",
            url: "https://www.laoliuyouxi.cn/",
            description: "游戏资源相关网站",
            tag: "游戏",
            subtag: "游戏网站"
        },
        {
            name: "麋鹿游戏",
            url: "https://www.mlyouxi.com/",
            description: "提供Steam清单下载、大型单机游戏下载及游戏资源的网站",
            tag: "游戏",
            subtag: "游戏网站"
        },


        {
            name: "CrazyGames",
            url: "https://www.crazygames.com",
            description: "提供各类在线游戏的平台",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "小霸王",
            url: "https://www.yikm.net",
            description: "提供红白机、FC在线游戏、街机游戏及街机在线游玩服务",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "益智游戏",
            url: "https://www.gamesforthebrain.com/",
            description: "专注于益智类在线游戏的平台",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "Fun Game Center",
            url: "https://quickriddle.online/",
            description: "提供趣味游戏的在线游戏中心",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "海拥",
            url: "https://game.haiyong.site/",
            description: "包含2000+免费热门小游戏的在线平台",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "Unblocked Games",
            url: "https://unblocked-games76.org/zh",
            description: "提供未被屏蔽的在线游戏资源",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "小时候玩的游戏",
            url: "http://famicn.com/",
            description: "专注于提供童年经典游戏在线游玩的平台",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "在线网页游戏",
            url: "https://8090-game.online/zh/nes",
            description: "提供NES等类型在线网页游戏的平台",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "4399 小游戏",
            url: "https://www.4399.com",
            description: "知名的小游戏聚合平台，提供海量各类在线小游戏",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "Poki",
            url: "https://poki.com/zh",
            description: "提供多种类型在线游戏的平台",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "Gamebol",
            url: "https://gamebol.com/",
            description: "在线游戏平台，提供各类游戏资源",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "slivergame",
            url: "https://www.silvergames.com/zh",
            description: "提供中文在线游戏的平台",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "低端游戏",
            url: "https://ddyx.me",
            description: "提供各类在线游戏的平台",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "人生重开模拟器",
            url: "https://liferestart.syaro.io/public/index.html",
            description: "人生重开主题的在线模拟游戏",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "在线五子棋",
            url: "https://papergames.io/zh/%E4%BA%94%E5%AD%90%E6%A3%8B",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "在线喂金鱼",
            url: "https://feedgoldfish.top/",
            description: "以喂金鱼为主题的在线小游戏",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "贪吃蛇游戏",
            url: "http://slither.io/",
            description: "经典贪吃蛇主题的在线游戏",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "自由钢琴",
            url: "https://www.autopiano.cn/",
            description: "以钢琴弹奏为主题的在线音乐游戏",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "星际乱战",
            url: "http://2starwar.top/",
            description: "星际主题的在线对战游戏",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "小黑屋",
            url: "https://game.ur1.fun/adarkroom/",
            description: "小黑屋主题的在线游戏",
            tag: "游戏",
            subtag: "在线游戏"
        },
        {
            name: "BGame",
            url: "https://www.bgame.cn/",
            description: "提供各类在线游戏的平台",
            tag: "游戏",
            subtag: "在线游戏"
        },

        //工作

        {
            name: "演界网",
            url: "http://www.yanj.cn/",
            description: "部分免费，模版好看的PPT资源平台",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "变色龙PPT",
            url: "http://www.ppt20.com/",
            description: "提供PPT相关资源的平台",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "PPT素材库",
            url: "https://www.pptmall.net/",
            description: "PPT素材分享与下载平台",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "51PPT模板网",
            url: "https://www.51pptmoban.com",
            description: "幻灯片演示模板及素材免费下载平台",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "熊猫办公",
            url: "https://www.tukuppt.com/",
            description: "提供PPT模板等办公资源的平台",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "管理资源吧",
            url: "https://www.glzy8.com/ppt/",
            description: "提供最新PPT免费模版下载的平台",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "泡泡糖办公",
            url: "https://www.ppt.cn/",
            description: "支持Aippt模板一键生成的办公平台",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "爱PPT",
            url: "https://www.2ppt.com/",
            description: "PPT模板免费下载平台",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "PPT 超级市场",
            url: "https://www.pptsupermarket.com/ppts",
            description: "提供各类PPT资源的平台",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "20000+PPT模板",
            url: "https://pan.quark.cn/s/1a7828977d66",
            description: "20000+PPT付费模板合集的夸克网盘资源",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "PPT资源合集",
            url: "https://pan.quark.cn/s/853cf51aeff1",
            description: "PPT资源合集，上万份模板，涉及多个行业的夸克网盘资源",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "PPT实用教程",
            url: "https://pan.quark.cn/s/8912305eca23",
            description: "PPT从菜鸟到高手实用教程的夸克网盘资源",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "excel教程",
            url: "https://pan.quark.cn/s/f20cabf30f16",
            description: "一套价值8800元的excel教程的夸克网盘资源",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "高质量毕业答辩PPT",
            url: "https://pan.quark.cn/s/ab974d0537d6",
            description: "160套收费高质量毕业答辩PPT模板的夸克网盘资源",
            tag: "工作",
            subtag: "PPT"
        },
        {
            name: "30000套PPT模版",
            url: "https://pan.quark.cn/s/32ea9b329347",
            description: "30000套PPT模版（已分类）的夸克网盘资源",
            tag: "工作",
            subtag: "PPT"
        },

        {
            name: "极简简历",
            url: "https://www.polebrief.com/index",
            description: "在线简历引领者，带给你不一样的体验",
            tag: "工作",
            subtag: "简历"
        },
        {
            name: "超级简历",
            url: "https://www.wondercv.com/",
            description: "HR推荐简历模板,智能简历制作工具,专业中英文简历模板免费下载",
            tag: "工作",
            subtag: "简历"
        },
        {
            name: "简历本",
            url: "https://www.jianliben.com/",
            description: "一个专门写简历的网站_简历模板下载",
            tag: "工作",
            subtag: "简历"
        },
        {
            name: "五百丁简历",
            url: "https://www.500d.me/",
            description: "全国领先的专业简历制作平台，支持手机在线编辑，智能高效，海量精美模板，HR专家推荐使用",
            tag: "工作",
            subtag: "简历"
        },
        {
            name: "牛客网",
            url: "https://www.zhiyeapp.com/",
            description: "找工作神器|笔试题库|面试经验|实习招聘内推，求职就业一站解决",
            tag: "工作",
            subtag: "简历"
        },
        {
            name: "乔布简历",
            url: "http://cv.qiaobutang.com/",
            description: "个人空白简历表格|英文简历模板|求职简历模板免费下载",
            tag: "工作",
            subtag: "简历"
        },
        {
            name: "全民简历网",
            url: "https://www.qmjianli.com",
            description: "个人简历模板大全",
            tag: "工作",
            subtag: "简历"
        },
        {
            name: "108套简历模板",
            url: "https://pan.quark.cn/s/787618cb844d",
            description: "【108套】基础型简历模板的夸克网盘资源",
            tag: "工作",
            subtag: "简历"
        },
        {
            name: "复试简历模板",
            url: "https://pan.quark.cn/s/a663da9b3779",
            description: "【简历模板】19套复试简历模板【封面+简历+自荐信+封底】-华图法硕的夸克网盘资源",
            tag: "工作",
            subtag: "简历"
        },



        // 生活

        {
            name: "涂鸦王国",
            url: "https://www.gracg.com/home",
            description: "原创绘画平台，聚集众多插画师与绘画爱好者，提供作品展示、交流及创作资源分享的社区。",
            tag: "生活",
            subtag: "兴趣"
        },
        {
            name: "中国摄影在线",
            url: "https://www.cphoto.net/",
            description: "专注于摄影学习与交流的平台，提供摄影教程、作品展示、器材评测及行业资讯等内容。",
            tag: "生活",
            subtag: "兴趣"
        },
        {
            name: "花卉网",
            url: "http://www.aihuhua.com/",
            description: "专注于花卉种植及花卉养殖技术的专业网站，提供品种介绍、养护技巧、病虫害防治等知识。",
            tag: "生活",
            subtag: "兴趣"
        },
        {
            name: "学唱歌",
            url: "https://pan.quark.cn/s/610e5db58389",
            description: "面向零基础人群的唱歌学习资源平台，提供入门教程、技巧讲解及练习素材。",
            tag: "生活",
            subtag: "兴趣"
        },


        {
            name: "追女孩必修课",
            url: "https://pan.quark.cn/s/aced3443ac5b",
            description: "追女孩必修课的夸克网盘资源",
            tag: "生活",
            subtag: "情感"
        },
        {
            name: "约会升级关系",
            url: "https://pan.quark.cn/s/20983f04f1f9",
            description: "约会升级关系30天内部直播课的夸克网盘资源",
            tag: "生活",
            subtag: "情感"
        },
        {
            name: "攻克社交障碍",
            url: "https://pan.quark.cn/s/fc5113027493",
            description: "八节课帮你攻克社交障碍的夸克网盘资源",
            tag: "生活",
            subtag: "情感"
        },
        {
            name: "高情商接话技巧",
            url: "https://pan.quark.cn/s/304c470b30a2",
            description: "高情商接话技巧：会说话不如会接话｜会接话才是高手的夸克网盘资源",
            tag: "生活",
            subtag: "情感"
        },
        {
            name: "《心理操纵术大全集》",
            url: "https://pan.quark.cn/s/78a50216ac8c",
            description: "《心理操纵术大全集》百科书式人际关系心理学必读的夸克网盘资源",
            tag: "生活",
            subtag: "情感"
        },
        {
            name: "一本书解决男性身体养护问题",
            url: "https://pan.quark.cn/s/e5ef9bdcf628",
            description: "一本书解决男性身体养护问题的夸克网盘资源",
            tag: "生活",
            subtag: "情感"
        },

        {
            name: "校园霸凌案列及应对方法",
            url: "https://pan.quark.cn/s/c1eafc35fae7",
            description: "校园霸凌案列及应对方法的夸克网盘资源",
            tag: "生活",
            subtag: "情感"
        },














    ]
};