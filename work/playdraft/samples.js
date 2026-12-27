export default [
  {
    "slug": "coral",
    "prompt": "游戏名称：《珊瑚巡游》。在海底珊瑚城里冒险。主角是弓箭手，射箭击败螃蟹，收集4颗珍珠后通关，生命值六点。",
    "rules": {
      "title": "珊瑚巡游",
      "mode": "quest",
      "theme": "ocean",
      "hero": {
        "name": "弓箭手",
        "icon": "archer",
        "color": "#288559"
      },
      "objects": [
        {
          "name": "珍珠",
          "icon": "pearl",
          "color": "#70DAFB",
          "effect": "score",
          "move": "still",
          "value": 1,
          "rate": 2
        },
        {
          "name": "螃蟹",
          "icon": "crab",
          "color": "#89C757",
          "effect": "harm",
          "move": "chase",
          "value": 1,
          "rate": 2
        }
      ],
      "seconds": 60,
      "goal": 4,
      "hits": 6,
      "speed": 2,
      "ramp": false,
      "seed": 454990869,
      "adaptation": "海底珊瑚城连续地图。击败螃蟹拾取4颗珍珠。按 M 查看目标。"
    }
  },
  {
    "slug": "journey",
    "prompt": "游戏名称：《月泉镇》。做一款像素动作冒险 RPG。红披风剑士在村庄接下精灵委托，击败史莱姆，找回3颗月晶，开启星门，挑战遗迹首领，回镇交付。生命值5点，简单模式。",
    "rules": {
      "title": "月泉镇",
      "mode": "quest",
      "theme": "village",
      "hero": {
        "name": "剑士",
        "icon": "knight",
        "color": "#CA3731"
      },
      "story": true,
      "objects": [
        {
          "name": "月晶",
          "icon": "crystal",
          "color": "#70DAFB",
          "effect": "score",
          "move": "still",
          "value": 1,
          "rate": 2
        },
        {
          "name": "史莱姆",
          "icon": "slime",
          "color": "#89C757",
          "effect": "harm",
          "move": "chase",
          "value": 1,
          "rate": 2
        }
      ],
      "seconds": 60,
      "goal": 3,
      "hits": 5,
      "speed": 1,
      "ramp": false,
      "seed": 947850487,
      "adaptation": "村庄与郊野连续地图。接取委托，击败史莱姆拾取3颗月晶，挑战首领并返回交付。按 M 查看目标。"
    }
  },
  {
    "slug": "frost",
    "prompt": "游戏名称：《初雪来信》。在雪山动作冒险中扮演紫色披风法师，接取精灵委托，和平探索，找回5片雪花，返回交付。全程无敌人，不打怪。生命值5点。",
    "rules": {
      "title": "初雪来信",
      "mode": "quest",
      "theme": "ice",
      "hero": {
        "name": "法师",
        "icon": "mage",
        "color": "#8644CF"
      },
      "story": true,
      "peaceful": true,
      "objects": [
        {
          "name": "雪花",
          "icon": "snowflake",
          "color": "#70DAFB",
          "effect": "score",
          "move": "still",
          "value": 1,
          "rate": 2
        }
      ],
      "seconds": 60,
      "goal": 5,
      "hits": 5,
      "speed": 2,
      "ramp": false,
      "seed": 1250879598,
      "adaptation": "雪山与冰原连续地图。接取委托，地面拾取5片雪花，回到向导身边交付。按 M 查看目标。"
    }
  },
  {
    "slug": "example",
    "prompt": "一只橙色小狐狸在月夜森林里自由移动。60 秒内收集 15 只金色萤火虫，黑色蝙蝠会追踪我，蓝色水晶提供 5 秒护盾。",
    "rules": {
      "title": "月夜寻萤",
      "mode": "roam",
      "theme": "forest",
      "hero": {
        "name": "小狐狸",
        "icon": "fox",
        "color": "#FFA500"
      },
      "objects": [
        {
          "name": "金色萤火虫",
          "icon": "fire",
          "color": "#FFD700",
          "effect": "score",
          "move": "still",
          "value": 1,
          "rate": 3
        },
        {
          "name": "黑色蝙蝠",
          "icon": "bat",
          "color": "#000000",
          "effect": "harm",
          "move": "chase",
          "value": 1,
          "rate": 2
        },
        {
          "name": "蓝色水晶",
          "icon": "crystal",
          "color": "#00BFFF",
          "effect": "shield",
          "move": "still",
          "value": 5,
          "rate": 1
        }
      ],
      "seconds": 60,
      "goal": 15,
      "hits": 3,
      "speed": 2,
      "ramp": false,
      "seed": 1225062560,
      "adaptation": ""
    }
  },
  {
    "slug": "memory",
    "prompt": "深海的翻牌记忆游戏，90秒内找到8对相同图案。图案有鱼、爱心、水晶和海星。",
    "rules": {
      "title": "深海记忆",
      "mode": "pairs",
      "theme": "ocean",
      "hero": {
        "name": "小海",
        "icon": "fish",
        "color": "#3498DB"
      },
      "objects": [
        {
          "name": "鱼",
          "icon": "fish",
          "color": "#2ECC71",
          "effect": "score",
          "move": "still",
          "value": 1,
          "rate": 4
        },
        {
          "name": "爱心",
          "icon": "heart",
          "color": "#E74C3C",
          "effect": "score",
          "move": "still",
          "value": 1,
          "rate": 2
        },
        {
          "name": "水晶",
          "icon": "crystal",
          "color": "#9B59B6",
          "effect": "score",
          "move": "still",
          "value": 1,
          "rate": 3
        },
        {
          "name": "海星",
          "icon": "star",
          "color": "#F1C40F",
          "effect": "score",
          "move": "still",
          "value": 1,
          "rate": 4
        }
      ],
      "seconds": 90,
      "goal": 8,
      "hits": 3,
      "speed": 2,
      "ramp": false,
      "seed": 2052957672,
      "adaptation": ""
    }
  }
];