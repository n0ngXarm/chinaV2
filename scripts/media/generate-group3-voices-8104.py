#!/usr/bin/env python3
"""Generate dialogue voice assets for the Group 3 8104 lessons (HSK2 L1/L4/L9/L11, HSK3 L2/L7).

Requires edge-tts (`python -m pip install edge-tts`). Only files that do not
already exist are synthesized, so re-runs are safe and lesson-10/lesson-13
audio stays untouched. The manifest is merged into manifest.json.
"""

from __future__ import annotations

import asyncio
import json
from pathlib import Path

import edge_tts


ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "apps/frontend/public/assets/group3/voices"
MANIFEST = OUTPUT / "manifest.json"

VOICE_PROFILES = {
    "wang": {"name": "Wang Yixue", "voice": "zh-CN-XiaoxiaoNeural", "rate": "-12%", "pitch": "+10Hz", "character": "王一雪"},
    "bai": {"name": "Bai Jiayue", "voice": "zh-CN-XiaoxiaoNeural", "rate": "-12%", "pitch": "+10Hz", "character": "白家月"},
    "teacherWang": {"name": "Teacher Wang", "voice": "zh-CN-XiaoyiNeural", "rate": "-6%", "pitch": "-5Hz", "character": "王一飞"},
    "shopAssistant": {"name": "Shop Assistant", "voice": "zh-CN-XiaoyiNeural", "rate": "-6%", "pitch": "-5Hz", "character": "售货员"},
    "cafeServer": {"name": "Cafe Server", "voice": "zh-CN-XiaoyiNeural", "rate": "-6%", "pitch": "-5Hz", "character": "咖啡馆服务员"},
    "restaurantServer": {"name": "Restaurant Server", "voice": "zh-CN-YunyangNeural", "rate": "-8%", "pitch": "-10Hz", "character": "餐馆服务员"},
    "fruitVendor": {"name": "Fruit Vendor", "voice": "zh-CN-YunyangNeural", "rate": "-8%", "pitch": "-10Hz", "character": "水果售货员"},
    "liu": {"name": "Liu Ming", "voice": "zh-CN-YunxiNeural", "rate": "-5%", "pitch": "+3Hz", "character": "刘明"},
    "annie": {"name": "Annie", "voice": "zh-CN-XiaoyiNeural", "rate": "-6%", "pitch": "+8Hz", "character": "安妮"},
    "chen": {"name": "Chen Tianzhong", "voice": "zh-CN-YunjianNeural", "rate": "-4%", "pitch": "-8Hz", "character": "陈天中"},
    "liuXiaoxue": {"name": "Liu Xiaoxue", "voice": "zh-CN-XiaoxiaoNeural", "rate": "-8%", "pitch": "+12Hz", "character": "刘小雪"},
    "liWen": {"name": "Li Wen", "voice": "zh-CN-YunxiaNeural", "rate": "-2%", "pitch": "+5Hz", "character": "李文"},
    "shopServer": {"name": "Waitress", "voice": "zh-CN-XiaoyiNeural", "rate": "-6%", "pitch": "+4Hz", "character": "服务员"},
    "bikeShop": {"name": "Bike Shop Owner", "voice": "zh-CN-YunyangNeural", "rate": "-8%", "pitch": "-10Hz", "character": "自行车店老板"},
    "xiaoyu": {"name": "AI Xiaoyu", "voice": "zh-CN-XiaoyiNeural", "rate": "-4%", "pitch": "+6Hz", "character": "小语"},
    "students": {"name": "The Students", "voice": "zh-CN-XiaoxiaoNeural", "rate": "-8%", "pitch": "+8Hz", "character": "学生们"},
    "yang": {"name": "Yang Tongle", "voice": "zh-CN-YunxiNeural", "rate": "-4%", "pitch": "+8Hz", "character": "杨同乐"},
    "liuXiaoming": {"name": "Liu Xiaoming", "voice": "zh-CN-XiaoxiaoNeural", "rate": "-6%", "pitch": "+18Hz", "character": "刘小明"},
    "hu": {"name": "Dr. Hu", "voice": "zh-CN-YunyangNeural", "rate": "-8%", "pitch": "-12Hz", "character": "胡医生"},
    "yifei": {"name": "Wang Yifei", "voice": "zh-CN-YunjianNeural", "rate": "-4%", "pitch": "-6Hz", "character": "王一飞"},
}

LINES = [
    ('l1-airport-01', 'bai', '请问，您是王一飞老师的姐姐吗？'),
    ('l1-airport-02', 'wang', '是的，你们就是她的学生吧？'),
    ('l1-airport-03', 'bai', '对。我是白家月，她是安妮。'),
    ('l1-airport-04', 'wang', '你们好，我叫王一雪。一飞给我打电话了，让我来接你们。'),
    ('l1-airport-05', 'bai', '谢谢您！'),
    ('l1-airport-06', 'wang', '不客气。'),
    ('l1-car-01', 'wang', '你们是第一次来北京吗？'),
    ('l1-car-02', 'bai', '是的，我们都是第一次来。'),
    ('l1-car-03', 'wang', '你们是来学中文的吗？'),
    ('l1-car-04', 'annie', '不是，我们是来旅游的。'),
    ('l1-car-05', 'wang', '我这几天都不忙，你们有事就找我。'),
    ('l1-car-06', 'bai', '好的，谢谢您。'),
    ('l1-call-01', 'chen', '喂，家月，你明天有时间吗？我想请你帮个忙。'),
    ('l1-call-02', 'bai', '不好意思，天中，我已经到北京了。'),
    ('l1-call-03', 'chen', '你是什么时候到的？'),
    ('l1-call-04', 'bai', '我是今天早上到的。你有事可以叫李文帮忙，他还在学校呢。'),
    ('l1-call-05', 'chen', '好的，那我给他打个电话。'),
    ('l1-call-06', 'bai', '好，再见！'),
    ('l4-mall-01', 'liuXiaoxue', '妈妈，我们来过这家商场吗？'),
    ('l4-mall-02', 'wang', '没来过，这是新开的。'),
    ('l4-mall-03', 'liuXiaoxue', '我们进去看看吧。'),
    ('l4-mall-04', 'wang', '好啊！你想买点儿什么？'),
    ('l4-mall-05', 'liuXiaoxue', '我想买条裤子。'),
    ('l4-mall-06', 'wang', '没问题。'),
    ('l4-pants-01', 'liuXiaoxue', '妈妈，我想买这条白色的裤子。'),
    ('l4-pants-02', 'wang', '你有很多白色的衣服，为什么还买白色的？'),
    ('l4-pants-03', 'liuXiaoxue', '因为我喜欢白色啊！'),
    ('l4-pants-04', 'wang', '我觉得这条白色的不太好看，你试试那条红色的吧。'),
    ('l4-pants-05', 'liuXiaoxue', '我没穿过红色的，红色的好看吗？'),
    ('l4-pants-06', 'wang', '就是因为没穿过，所以要试试啊！'),
    ('l4-schoolbag-01', 'liuXiaoxue', '妈妈，我想买个新书包。'),
    ('l4-schoolbag-02', 'wang', '好，那边卖书包，我们过去看看吧。'),
    ('l4-schoolbag-03', 'liuXiaoxue', '这么多漂亮的书包！'),
    ('l4-schoolbag-04', 'wang', '红色的、绿色的、黑色的，你想买哪个？'),
    ('l4-schoolbag-05', 'liuXiaoxue', '绿色的吧。'),
    ('l4-schoolbag-06', 'wang', '不错，我也觉得绿色的更好看。'),
    ('l9-store-01', 'wang', '儿子的裤子坏了，我们给他买条新的吧。'),
    ('l9-store-02', 'liu', '好啊。'),
    ('l9-store-03', 'wang', '你看这条黑色的怎么样？'),
    ('l9-store-04', 'liu', '没有你上次买的那条好看。'),
    ('l9-store-05', 'wang', '旁边那个男孩儿就穿了这样的裤子，我觉得很好看啊！'),
    ('l9-store-06', 'liu', '儿子的个子没有他那么高，穿上就不会太好看了。'),
    ('l9-store-07', 'wang', '好吧，我们再去那边看看吧。'),
    ('l9-entrance-01', 'wang', '门口有家奶茶店。你想喝杯奶茶吗？'),
    ('l9-entrance-02', 'liu', '我想喝咖啡，还是去咖啡店吧。'),
    ('l9-entrance-03', 'wang', '咖啡店离这儿有点儿远。'),
    ('l9-entrance-04', 'liu', '没关系，那家店的咖啡很好喝。'),
    ('l9-entrance-05', 'wang', '那你等一下，我去买杯奶茶。'),
    ('l9-entrance-06', 'liu', '你不想喝咖啡吗？'),
    ('l9-entrance-07', 'wang', '喝了咖啡，晚上就别想睡觉了。'),
    ('l9-coffee-01', 'liu', '我们打车回去吧。'),
    ('l9-coffee-02', 'wang', '这里离家很近，还是走路吧。'),
    ('l9-coffee-03', 'liu', '要走多长时间？'),
    ('l9-coffee-04', 'wang', '走半个多小时就到了。'),
    ('l9-coffee-05', 'liu', '好的。每天上下班都坐车，今天运动运动吧。'),
    ('l11-classroom-01', 'teacherWang', '家月，都下课了，你怎么还不回家？'),
    ('l11-classroom-02', 'bai', '我头疼，不太舒服。'),
    ('l11-classroom-03', 'teacherWang', '你这几天经常头疼，去医院看看吧。'),
    ('l11-classroom-04', 'bai', '我想休息一下，现在不能动。'),
    ('l11-classroom-05', 'teacherWang', '那你在这儿坐着，我去开车，一会儿送你去医院。'),
    ('l11-classroom-06', 'bai', '谢谢王老师。'),
    ('l11-car-01', 'teacherWang', '现在路上车多，还下着雪，我开慢一点儿。'),
    ('l11-car-02', 'bai', '没问题，现在头没那么疼了。'),
    ('l11-car-03', 'teacherWang', '好。李文来电话了，你帮我接一下。'),
    ('l11-car-04', 'bai', '喂，李文，王老师开着车呢，你找她有事吗？'),
    ('l11-car-05', 'liWen', '没什么事。今天雪这么大，你们开车去哪儿啊？'),
    ('l11-car-06', 'bai', '去医院，我头有点儿疼。'),
    ('l11-car-07', 'liWen', '那我一会儿去看看你。'),
    ('l11-room-01', 'bai', '李文，快请进！'),
    ('l11-room-02', 'liWen', '家月，你怎么样了？头还疼吗？'),
    ('l11-room-03', 'bai', '不那么疼了。医生开了一些药，吃完就好多了。'),
    ('l11-room-04', 'liWen', '那就好！'),
    ('l11-room-05', 'teacherWang', '家月，你想不想吃点儿东西？你最喜欢吃中国菜，我做几个中国菜吧。'),
    ('l11-room-06', 'bai', '好的，谢谢王老师。'),
    ('l2-menu-01', 'wang', '家月、李文，你们看看菜单，想吃点儿什么？'),
    ('l2-menu-02', 'liWen', '谢谢一雪姐，我都可以，你们点吧。'),
    ('l2-menu-03', 'bai', '飞了这么远，现在还真是又饿又渴。'),
    ('l2-menu-04', 'wang', '那多点点儿，别客气。你们喝什么饮料？'),
    ('l2-menu-05', 'bai', '好久没喝中国茶，也好久没吃饺子了。我想喝绿茶、吃饺子，可以吗？'),
    ('l2-menu-06', 'wang', '没问题。你们看看还想吃什么。'),
    ('l2-restaurant-01', 'wang', '服务员，再给我们拿一双筷子、一个勺子和一个碗。'),
    ('l2-restaurant-02', 'shopServer', '好的，请等一下，我马上去拿。'),
    ('l2-restaurant-03', 'wang', '这家饭馆的服务很热情，菜也都做得很好吃。你们尝尝，看喜不喜欢这些菜。'),
    ('l2-restaurant-04', 'bai', '哪个菜都好吃。您点的这些菜真不错。'),
    ('l2-restaurant-05', 'wang', '这里的饭菜又便宜又好吃，我们经常来，服务员都记住我们爱吃的菜了。'),
    ('l2-restaurant-06', 'shopServer', '王姐，您经常来吃饭，今天送您一些水果，请慢用。'),
    ('l2-takeout-01', 'bai', '这个鸡肉饭太好吃了，我要再来吃一次。'),
    ('l2-takeout-02', 'liWen', '你可以拿走这张菜单，看看下次还吃点儿什么。'),
    ('l2-takeout-03', 'wang', '不用拿菜单，在手机上就能看到，也可以选好了让他们给你送。'),
    ('l2-takeout-04', 'bai', '他们家还能送外卖？'),
    ('l2-takeout-05', 'wang', '对，现在很多饭馆都能送外卖，想吃什么就点什么。'),
    ('l2-takeout-06', 'bai', '那真是太方便了！'),
    ('l7-bike-01', 'liu', '一雪，你来这儿干什么？'),
    ('l7-bike-02', 'wang', '我来看自行车。孩子刚学会骑自行车，想给他买一辆。'),
    ('l7-bike-03', 'liu', '这家店卖自行车吗？我看这里都是电动车。'),
    ('l7-bike-04', 'wang', '老师，那边有自行车，我们去那边看看吧。'),
    ('l7-bike-05', 'bikeShop', '您好，两位顾客，您要买自行车吗？欢迎看看我们的车，价钱便宜。'),
    ('l7-bike-06', 'wang', '那辆黄色的自行车不错。老师，您帮我看看，挑一辆吧。'),
    ('l7-skirt-01', 'liu', '这家衣服店很大，我们进去看看吧。'),
    ('l7-skirt-02', 'liu', '那条红色的裙子很好看，你穿上也一定好看。'),
    ('l7-skirt-03', 'wang', '那条红裙子比那条白的好看，也比那条蓝的便宜。'),
    ('l7-skirt-04', 'liu', '颜色和价钱都很合适。你试试吧。'),
    ('l7-skirt-05', 'wang', '好的。…我穿着这条裙子正好，也很舒服。'),
    ('l7-skirt-06', 'liu', '你穿着这条裙子也很好看，那就买这条吧。'),
    ('l7-fruit-01', 'fruitVendor', '您们好，买水果吗？我们店的水果特别好，价钱也很便宜。'),
    ('l7-fruit-02', 'liu', '这种水果叫什么名字？怎么以前没见过？'),
    ('l7-fruit-03', 'fruitVendor', '这叫葡萄，是新疆的特产。你看，这里的葡萄又大又甜。'),
    ('l7-fruit-04', 'wang', '真的很大很甜！这种葡萄不但好吃，而且价钱不贵。'),
    ('l7-fruit-05', 'liu', '而且很新鲜，我们买一些吧。'),
    ('l7-fruit-06', 'wang', '好，就买这个了。'),
    ('h1l1-office-01', 'teacherWang', 'AI小语，你好！'),
    ('h1l1-office-02', 'xiaoyu', '王老师，你好！'),
    ('h1l1-classroom-01', 'teacherWang', '大家好！'),
    ('h1l1-classroom-02', 'students', '老师，您好！'),
    ('h1l1-classroom-03', 'xiaoyu', '你们好！'),
    ('h1l1-classroom-04', 'students', '你好，小语！'),
    ('h1l1-farewell-01', 'students', '谢谢！'),
    ('h1l1-farewell-02', 'xiaoyu', '不客气！'),
    ('h1l1-farewell-03', 'teacherWang', '同学们，再见！'),
    ('h1l1-farewell-04', 'students', '老师，再见！'),
    ('h1l2-classroom-01', 'teacherWang', '请问，你叫什么名字？'),
    ('h1l2-classroom-02', 'chen', '我叫陈天中。'),
    ('h1l2-campus-01', 'chen', '你好，安妮！'),
    ('h1l2-campus-02', 'bai', '你好，陈天中！我不是安妮，我是白家月。'),
    ('h1l2-campus-03', 'chen', '对不起！'),
    ('h1l2-campus-04', 'bai', '没关系！'),
    ('h1l2-firstmeet-01', 'liWen', '你好！我叫李文。'),
    ('h1l2-firstmeet-02', 'bai', '你好！我叫白家月。'),
    ('h1l2-firstmeet-03', 'liWen', '很高兴认识你。'),
    ('h1l2-firstmeet-04', 'bai', '认识你我也很高兴。'),
    ('h1l3-campus-01', 'liWen', '我是中国人。'),
    ('h1l3-campus-02', 'bai', '我是法国人。我的中文老师也是中国人。'),
    ('h1l3-photos-01', 'annie', '这是谁？'),
    ('h1l3-photos-02', 'chen', '这是我女朋友。'),
    ('h1l3-photos-03', 'annie', '你女朋友是哪国人？'),
    ('h1l3-photos-04', 'chen', '她也是泰国人。'),
    ('h1l3-videocall-01', 'wang', '喂，一飞！'),
    ('h1l3-videocall-02', 'teacherWang', '姐姐！'),
    ('h1l3-videocall-03', 'wang', '你工作还忙吗？'),
    ('h1l3-videocall-04', 'teacherWang', '对，还很忙。你也很忙吗？'),
    ('h1l3-videocall-05', 'wang', '我不太忙。我们很想你。'),
    ('h1l3-videocall-06', 'teacherWang', '我也想你们。'),
    ('h1l4-home-01', 'liu', '一飞忙吗？'),
    ('h1l4-home-02', 'wang', '她很忙。'),
    ('h1l4-home-03', 'liu', '她有多少个学生？'),
    ('h1l4-home-04', 'wang', '她有二十个学生。'),
    ('h1l4-company-01', 'wang', '我有两个哥哥，你呢？'),
    ('h1l4-company-02', 'yang', '我没有哥哥。'),
    ('h1l4-company-03', 'wang', '你家有几口人？'),
    ('h1l4-company-04', 'yang', '我家有四口人，爸爸、妈妈、妹妹和我。'),
    ('h1l4-street-01', 'yang', '这是您儿子吗？'),
    ('h1l4-street-02', 'wang', '是的。我有两个孩子，一个儿子，一个女儿。'),
    ('h1l4-street-03', 'yang', '您儿子几岁？'),
    ('h1l4-street-04', 'wang', '他今年五岁。'),
    ('h1l4-street-05', 'yang', '您女儿多大？'),
    ('h1l4-street-06', 'wang', '她今年十二。'),
    ('h1l5-home-01', 'wang', '今天几号？'),
    ('h1l5-home-02', 'liu', '今天9月8号。'),
    ('h1l5-home-03', 'wang', '星期几？'),
    ('h1l5-home-04', 'liu', '星期日。今天我休息。'),
    ('h1l5-cooking-01', 'wang', '你会做饭吗？'),
    ('h1l5-cooking-02', 'yang', '我会做。'),
    ('h1l5-cooking-03', 'wang', '你会做什么？'),
    ('h1l5-cooking-04', 'yang', '我会做面条儿、饺子，也会做一些菜。星期天我也做饭。'),
    ('h1l5-computer-01', 'wang', '同乐，下班吗？'),
    ('h1l5-computer-02', 'yang', '下班。'),
    ('h1l5-computer-03', 'wang', '这是你的新电脑吗？'),
    ('h1l5-computer-04', 'yang', '是的，是我的新电脑。'),
    ('h1l5-computer-05', 'wang', '真好看！'),
    ('h1l5-computer-06', 'yang', '我也很喜欢它。'),
    ('h1l6-number-01', 'liWen', '家月，你的手机号是多少？'),
    ('h1l6-number-02', 'bai', '我的手机号是33601493190。'),
    ('h1l6-number-03', 'liWen', '我的手机号是8613552721160。'),
    ('h1l6-number-04', 'bai', '好的。'),
    ('h1l6-supermarket-01', 'chen', '家月，明天你去哪儿？'),
    ('h1l6-supermarket-02', 'bai', '我想去超市买东西。'),
    ('h1l6-supermarket-03', 'chen', '你去超市买什么？'),
    ('h1l6-supermarket-04', 'bai', '我想买些牛奶。'),
    ('h1l6-family-01', 'wang', '星期天我们去哪儿吃晚饭？'),
    ('h1l6-family-02', 'liu', '我还想去西安饭店。'),
    ('h1l6-family-03', 'liuXiaoxue', '那边的包子非常好吃，我想吃包子。'),
    ('h1l6-family-04', 'liuXiaoming', '妈妈，我想吃米饭，不想吃包子。'),
    ('h1l6-family-05', 'wang', '好的。我们怎么去？'),
    ('h1l6-family-06', 'liu', '坐出租车去。'),
    ('h1l7-time-01', 'bai', '现在几点？'),
    ('h1l7-time-02', 'annie', '早上八点四十。'),
    ('h1l7-time-03', 'bai', '我上午十点十分有课。'),
    ('h1l7-time-04', 'annie', '好的，我们下午两点见吧。'),
    ('h1l7-cinema-01', 'liWen', '下午我想去电影院看电影，你去吗？'),
    ('h1l7-cinema-02', 'bai', '我不想去，下午还有事。'),
    ('h1l7-cinema-03', 'liWen', '好的。明天呢？'),
    ('h1l7-cinema-04', 'bai', '我明天下午两点还上课呢，四点半下课。'),
    ('h1l7-evening-01', 'wang', '喂，你在哪儿呢？'),
    ('h1l7-evening-02', 'liu', '我在家里呢。'),
    ('h1l7-evening-03', 'wang', '我晚上六点半下班。'),
    ('h1l7-evening-04', 'liu', '我八点去医院上班。'),
    ('h1l7-evening-05', 'wang', '好的，你去店里买些菜吧。'),
    ('h1l7-evening-06', 'liu', '好，我十分钟后去。'),
    ('h1l8-cat-01', 'bai', '房间外有一只小猫。'),
    ('h1l8-cat-02', 'chen', '我没看见，它在哪儿呢？'),
    ('h1l8-cat-03', 'bai', '它在桌子下呢。'),
    ('h1l8-cat-04', 'chen', '这只小猫真漂亮！'),
    ('h1l8-bookstore-01', 'bai', '我们在哪儿见呢？'),
    ('h1l8-bookstore-02', 'liWen', '在学校书店前见吧。'),
    ('h1l8-bookstore-03', 'bai', '好的。下午两点你能到吗？'),
    ('h1l8-bookstore-04', 'liWen', '我能到。我在学校吃午饭。'),
    ('h1l8-hospital-01', 'liu', '小胡，还没吃饭呢？'),
    ('h1l8-hospital-02', 'hu', '没吃呢。'),
    ('h1l8-hospital-03', 'liu', '大医院病人多，医生非常忙。'),
    ('h1l8-hospital-04', 'hu', '是的。我爸爸也在医院工作，他也非常忙。'),
    ('h1l8-hospital-05', 'liu', '你家有两个医生？'),
    ('h1l8-hospital-06', 'hu', '对。'),
    ('h1l9-front-01', 'liWen', '学校前边有一家电影院。'),
    ('h1l9-front-02', 'bai', '对。我们晚上去那个电影院看电影吧。'),
    ('h1l9-front-03', 'liWen', '好！我们七点在电影院外边见，好吗？'),
    ('h1l9-front-04', 'bai', '好的，晚上七点见！'),
    ('h1l9-book-01', 'bai', '椅子上有一本中文书，那是谁的书？'),
    ('h1l9-book-02', 'chen', '是我的书，谢谢。这是我的第二本中文书。'),
    ('h1l9-book-03', 'bai', '不客气。你明天上午在哪儿？'),
    ('h1l9-book-04', 'chen', '我明天上午在学校学习。'),
    ('h1l9-saturday-01', 'wang', '明天星期六，你做什么？'),
    ('h1l9-saturday-02', 'yang', '我白天在家里读书，晚上和朋友们去外边唱歌。'),
    ('h1l9-saturday-03', 'wang', '你唱歌很好听。'),
    ('h1l9-saturday-04', 'yang', '谢谢！您星期六做什么？'),
    ('h1l9-saturday-05', 'wang', '我在家里做饭、看电视，和孩子们、小狗玩。'),
    ('h1l9-saturday-06', 'yang', '我也有一只小狗。'),
    ('h1l11-taxi-01', 'yifei', '喂，李文，你什么时候能到饭店？'),
    ('h1l11-taxi-02', 'liWen', '还不知道，正在找呢。它是不是在超市后边？'),
    ('h1l11-taxi-03', 'yifei', '是的。你开车没开车？'),
    ('h1l11-taxi-04', 'liWen', '我没开车，坐车呢。'),
    ('h1l11-restaurant-01', 'yifei', '你还在读大学吗？'),
    ('h1l11-restaurant-02', 'liWen', '对，我读大学呢，还是大学生。'),
    ('h1l11-restaurant-03', 'yifei', '你们学习忙不忙？'),
    ('h1l11-restaurant-04', 'liWen', '非常忙，我学医，我们的课很多。'),
    ('h1l11-brother-01', 'liu', '弟弟起床没起床呢？'),
    ('h1l11-brother-02', 'liuXiaoxue', '没起床呢，还在睡觉。'),
    ('h1l11-brother-03', 'liu', '还睡呢？他今天去不去那里？'),
    ('h1l11-brother-04', 'liuXiaoxue', '去哪里？'),
    ('h1l11-brother-05', 'liu', '去超市。'),
    ('h1l11-brother-06', 'liuXiaoxue', '我昨天问他，他对我说，他不去，他今天要和小朋友玩。'),
]


async def synthesize(stem: str, profile_id: str, text: str, semaphore: asyncio.Semaphore) -> dict:
    profile = VOICE_PROFILES[profile_id]
    destination = OUTPUT / f"{stem}.mp3"
    if destination.exists():
        return {
            "file": destination.name,
            "profile": profile_id,
            "voice": profile["voice"],
            "text": text,
            "bytes": destination.stat().st_size,
            "skipped": True,
        }
    async with semaphore:
        for attempt in range(1, 4):
            try:
                communicate = edge_tts.Communicate(
                    text,
                    profile["voice"],
                    rate=profile["rate"],
                    pitch=profile["pitch"],
                )
                await communicate.save(destination)
                if destination.stat().st_size < 1_000:
                    raise RuntimeError("generated audio was unexpectedly small")
                break
            except Exception:
                destination.unlink(missing_ok=True)
                if attempt == 3:
                    raise
                await asyncio.sleep(attempt * 1.5)
    return {
        "file": destination.name,
        "profile": profile_id,
        "voice": profile["voice"],
        "text": text,
        "bytes": destination.stat().st_size,
    }


async def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    semaphore = asyncio.Semaphore(3)
    generated = await asyncio.gather(
        *(synthesize(stem, profile_id, text, semaphore) for stem, profile_id, text in LINES)
    )
    existing = []
    old_profiles = {}
    if MANIFEST.exists():
        manifest_data = json.loads(MANIFEST.read_text(encoding="utf-8"))
        existing = manifest_data.get("files", [])
        old_profiles = manifest_data.get("profiles", {})
    known = {entry["file"] for entry in existing}
    merged = existing + [entry for entry in generated if entry["file"] not in known]
    manifest = {
        "lesson": "Group 3 lessons (HSK1 L10/L13, HSK2 L1/L4/L9/L11, HSK3 L2/L7)",
        "generator": f"edge-tts {edge_tts.__version__}",
        "profiles": {**old_profiles, **VOICE_PROFILES},
        "files": merged,
    }
    MANIFEST.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    fresh = [entry for entry in generated if not entry.get("skipped")]
    print(f"Synthesized {len(fresh)} new voice lines; manifest now has {len(merged)} files")


if __name__ == "__main__":
    asyncio.run(main())
