// AlienAIStudio 製作或延伸的網站／平台清單。
// 新增作品時，在陣列中加入一筆物件即可，頁面會自動顯示。
// url 留空時，按鈕會顯示「即將上線」且無法點擊。
// tags 為各語系共用的標籤（可直接寫中文或英文）。
const projects = [
    {
        id: 'yuehao',
        name: { 'zh-TW': '約好', en: 'Yuehao' },
        url: 'https://yuehao.alienaistudio.tw/',
        status: 'new', // 'new' | 'live' | 'beta'
        description: {
            'zh-TW': '給靠 IG 接單的個人工作者的線上預約平台。3 分鐘開好預約頁，客人免註冊就能挑時段、轉帳付訂金，逾期未付自動取消，不用再私訊來回喬時間。',
            en: 'A booking platform for solo businesses that take orders on Instagram. Set up a booking page in 3 minutes; clients pick a slot and pay a deposit without signing up, and unpaid bookings cancel automatically.',
        },
        tags: ['預約系統', '訂金', 'IG 接單'],
        // 截圖路徑，放在 public/ 底下
        image: '/works/yuehao.jpg',
    },
    {
        id: 'tapplay',
        name: 'TapPlay',
        url: 'https://tapplay.alienaistudio.tw/',
        status: 'new',
        description: {
            'zh-TW': '免下載的網頁遊戲導覽站。依類型挑遊戲，先看截圖和介紹，喜歡再點開來玩；還有熱門排行和玩家留言，不用註冊就能按喜歡、留心得。',
            en: 'A guide to browser games you can play without downloading. Browse by genre, check screenshots and descriptions first, then jump in. Includes rankings and player comments, with no sign-up needed to like or comment.',
        },
        tags: ['網頁遊戲', '遊戲導覽', '玩家留言'],
        image: '/works/tapplay.jpg',
    },
    {
        id: 'pickleball',
        name: { 'zh-TW': '匹克衝衝', en: 'Pickleball Rush' },
        url: 'https://pickleball.alienaistudio.tw/',
        status: 'new',
        description: {
            'zh-TW': '免費、免下載的匹克球遊戲，手機單手就能玩。角色會自己跑位，你只要選球種、抓準時機出手；有巡迴賽、雙打和每日挑戰，也能傳連結找朋友線上對打。',
            en: 'A free pickleball game that runs in your browser and plays with one hand. Your character moves on its own; you pick the shot and time the swing. Includes a tour, doubles, daily challenges, and online matches with friends by link.',
        },
        tags: ['網頁遊戲', '匹克球', '線上對戰'],
        image: '/works/pickleball.jpg',
    },
];

export default projects;
