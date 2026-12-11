// Website plans shown on the home and pricing pages.
// Edit prices or wording here, then push to deploy.
//
// recommendation_level: 1 = 最受歡迎, 2 = 精選推薦, 0 = none
// is_special: shows the opening-special badge and the original price

export const plans = [
    {
        id: 1,
        series: 'Series A: Quick Launch',
        name: 'AI 銷售導購版',
        price: '6800',
        original_price: '8500',
        description: '適合靠 IG 接單的個人工作者和小店。一頁就把你是誰、做什麼、多少錢、怎麼預約講清楚，客人看完直接私訊或下單。',
        features: [
            '一頁式網站，手機滑一下就看完',
            '放上作品、價格和常見問題',
            '連結 IG、LINE、預約或下單按鈕',
            '最快 3 天上線',
        ],
        recommendation_level: 1,
        is_special: true,
    },
    {
        id: 2,
        series: 'Series B: Corporate Brand',
        name: '極致靜態版',
        price: '18800',
        original_price: '23500',
        description: '適合想要一個正式官網的公司和品牌。介紹公司、服務、作品和聯絡方式，讓客戶搜得到、看了會信任。',
        features: [
            '5～8 頁完整官網',
            '打開速度快，手機電腦都好看',
            '基本 SEO 設定，Google 搜得到',
            '沒有後台要管理，也比較不容易被入侵',
        ],
        recommendation_level: 2,
        is_special: true,
    },
    {
        id: 3,
        series: 'Series B: Corporate Brand',
        name: '動態管理版',
        price: '38800',
        original_price: '48500',
        description: '適合要常常發消息、寫文章的品牌。有自己的後台，不用找人就能隨時更新內容，文章越多越容易被搜尋到。',
        features: [
            '自己就能改內容的管理後台',
            '最新消息、部落格文章功能',
            '每篇文章都能設定搜尋關鍵字',
            '之後要加會員、預約等功能也能接著做',
        ],
        recommendation_level: 0,
        is_special: true,
    },
];
