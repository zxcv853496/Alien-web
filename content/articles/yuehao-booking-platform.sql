insert into public.articles (id, title, description, content, tags, date, is_sticky, created_at, updated_at)
values (
  'yuehao-booking-platform',
  '約好：3 分鐘開好預約頁，靠 IG 接單再也不用私訊喬時間',
  '約好是 Alien AI Studio 推出的線上預約平台，給靠 IG 接單的個人工作者使用。客人免註冊就能挑時段、轉帳付訂金，逾期未付自動取消，不用再私訊來回喬時間。',
  $md$如果你是美甲師、美睫師、按摩師、攝影師，或任何靠 IG 接單的個人工作者，下面這些情況應該不陌生：一個預約要私訊來回問好幾輪，好不容易喬好時間，客人當天卻沒出現；誰轉了訂金、誰還沒轉，還得一筆一筆翻對話紀錄。

**約好**是 Alien AI Studio 推出的線上預約平台，就是為了解決這些麻煩而做的。

![約好首頁：3 分鐘開好預約頁，訂金防放鳥](/articles/yuehao/yuehao-hero.jpg)

## 接單的麻煩，你一定遇過

![接單常見的三個麻煩](/articles/yuehao/yuehao-pain.jpg)

### 客人說好要來卻放鳥
空出來的時段沒辦法再接別人，損失只能自己吞。

### 私訊來回喬時間
一個預約要問好幾輪，還要自己記哪天哪個時段已經被約走。

### 訂金很難追
誰轉了、誰還沒轉，要翻對話和帳戶紀錄一筆筆對。

## 三步驟開始接單

![約好三步驟開始接單](/articles/yuehao/yuehao-steps.jpg)

1. **設定服務與營業時間**：填好服務項目、時長、價錢與訂金，再設定每週營業時間。
2. **把連結貼到 IG 簡介**：你會拿到一個專屬預約連結，貼在 IG 簡介或限動就能用。
3. **在後台確認收款**：客人轉帳後回報帳號末五碼，你在後台按一下就完成確認。

## 接單需要的功能都在這裡

![約好的主要功能](/articles/yuehao/yuehao-features.jpg)

- **自動切好時段**：依服務時長、營業時間、休假與緩衝時間，只顯示真的能約的時段。
- **不會重複預約**：同一個時段只能被約一次，兩個客人同時下單也不會撞期。
- **逾期自動取消**：付款期限（預設 24 小時）內沒付訂金，系統會自動取消並釋出時段，不用自己追。
- **客人免註冊**：填姓名、手機、Email 就能預約，並拿到專屬連結查看或取消。
- **Email 通知**：預約成功、付款提醒、前一天提醒，雙方都會收到通知。
- **平台不抽成**：訂金直接轉進你的帳戶，平台不經手任何款項。

## 常見問題

### 客人需要註冊嗎？
不用。客人只要填姓名、手機與 Email 就能預約。

### 平台會幫我收款嗎？
不會。訂金由客人直接轉進你設定的帳戶，平台不經手任何款項，也不抽成。

### 客人可以改期嗎？
目前沒有改期功能。客人可以在你設定的期限前自行取消，再重新預約。

## 現在測試期間免費使用

約好目前在測試期間，所有功能免費、預約數無上限，正式收費前會提前通知。

👉 立即前往約好：[https://yuehao.alienaistudio.tw/](https://yuehao.alienaistudio.tw/)
$md$,
  array['約好','預約系統','作品介紹'],
  '2026-12-04', false, now(), now()
)
on conflict (id) do update set title=excluded.title, description=excluded.description, content=excluded.content, tags=excluded.tags, updated_at=now();
