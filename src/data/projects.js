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
];

export default projects;
