# ChatGPT Plus 或 Pro 付款失败怎么办？先分清是否已扣款

> **[okai66.com｜查询已付款的 OKAI66 订单](https://okai66.com/order?utm_source=imi0801-subscription-guide-zh&utm_medium=referral&utm_campaign=payment-failed&utm_content=order_lookup)**
>
> 第三方查单入口，非 OpenAI 官方。仅适用于在 OKAI66 下单的用户。官网、Apple 或 Google Play 订单请回原平台核对，别重复付款。

[返回首页](../README.md)

先查银行明细或应用商店订单，分清**未扣款、待处理、已入账**。一条扣款短信不足以判断交易是否完成。状态还没核实之前，不要连续重试，也不要换个平台再买一次。

> 核对日期：2026-12-23。如果排查前还想确认自己所在的地区和支付条件是否满足要求，可先对照[支持地区与付款方式核对](payment-methods.md)。

**如果是在 OKAI66 付款**，先用页首查询入口核对原单状态。保留订单号、金额与付款时间，有疑问联系原商家。不要在公开评论中粘贴订单截图、登录会话或验证码。

## 按交易状态找下一步

| 当前状态 | 先查什么 | 下一步 |
|---|---|---|
| 报错，未见扣款 | 发卡行拒绝提示、账单地址、验证步骤 | 查明原因，再决定是否重试 |
| 收到提醒，交易仍在待处理 | 银行或商店订单状态，是否只是预授权 | 请原平台或银行确认最终状态 |
| 已入账，仍显示 Free 或旧套餐 | 原收据、ChatGPT 账号和工作空间 | 恢复原订阅或联系支持，不要重买 |

如果购买 Pro 时弹出「购买未完成」并指向 Apple 支持，先用[审核提示核对表](apple-review.md)区分待处理与已经完成的交易。

## 1. 未扣款：提示被拒或未获批准怎么办？

不同场景下界面会弹出不同报错原文，例如：
- 中文提示：**“购买不成功，请稍后重试”**、**“您的信用卡被拒绝了”**
- 英文提示：**`Payment was not approved`**、**`Your card was declined`**

需要注意：**错误文字相近，并不代表失败原因相同。** 同样显示“购买不成功，请稍后重试”，背后可能是卡片风控、地区不符、商店账户问题或续费卡片过期。按下面 4 项逐一排查，不要直接连点重试：

1. **查发卡行是否拦单**：查看银行 App 提醒，确认该卡是否允许在线、跨境和周期性扣款。看不出拒绝原因时，联系发卡行。
2. **查账单信息是否与发卡行一致**：核对国家/地区、邮编、持卡人姓名和卡片有效期，确保与发卡行预留一致（字段说明见[支持地区与付款方式核对](payment-methods.md)）。
3. **区分首次开通还是自动续费失败**：如果是已有套餐在自动续费时扣款失败，先确认原绑卡是否过期、余额/额度是否足够，再按原渠道更新付款方式，参考 [Plus 或 Pro 续费付款问题](https://help.openai.com/zh-hans-cn/articles/7242622-troubleshooting-chatgpt-plus-or-pro-renewal-payments)。
4. **检查验证窗口**：如果结账时需要 3D 安全认证（3DS），在银行官方页面或 App 完成验证，不要把验证码发给别人。没有收到验证提示时，先检查弹窗是否被拦截。详见 [为什么我的信用卡交易被拒绝](https://help.openai.com/zh-hans-cn/articles/7232916-why-was-my-credit-card-declined)。

## 2. 待处理：收到短信提醒但界面没变，怎么核对状态？

部分银行在交易验证阶段就会发送消费通知，即便最终结账未通过，账单里也可能短暂挂着一笔“待入账 / 预授权（Pending）”记录。

建议这样做：
- 登录网银或发卡行 App，查看该笔交易的状态是**已入账（Posted）**还是**待处理（Pending）**。
- 如果是应用商店交易，同步打开 Apple 购买记录或 Google Play 订单历史，确认订单状态是“已完成”“待处理”还是“已取消”。
- 交易尚未确定是完成还是撤销时，**不要换卡或换端重复付款**。如果最终入账却仍没开通，继续下一节。

## 3. 已扣款却还是 Free：先查哪个账号和订单？

支付已完成但权益未显示，先核对账号，再查看订单。**商店收据上的邮箱和登录 ChatGPT 用的邮箱可以不同**，不能仅凭邮箱是否相同来判定付错账号。

1. **核对登录账号**：如果另一台设备还能使用会员，先别退出。在那台设备的「设置 > 账户」查看账号邮箱，回忆购买时使用的登录方式，再在当前设备登录同一个 ChatGPT 账号。
2. **核对当前工作空间**：如果你同时有个人账号和团队/工作空间，点击头像或左上角切换回个人工作空间，再到「设置 > 账单」或「我的套餐」查看。
3. **核对原收据并同步商店订阅**：
   - **Apple App Store 订阅**：用购买时的 Apple 账户和原 ChatGPT 账号登录，在 ChatGPT iOS 设置中选择「恢复购买」（如未显示，先点「账户」）。恢复不会把会员转到另一个 ChatGPT 账号。
   - **Google Play 订阅**：在 Google Play「付款和订阅 > 订阅」核对状态，并确认当前手机登录的 Google 账号与下单时一致。
   - **网页端订阅**：在「设置 > 账单」核对当前套餐和历史发票。若找不到记录，准备原始收据编号、扣款日期和金额，联系支持团队协助定位。
4. **检查是否触发了重复订阅或升档同步延迟**：如果你是从 Plus 升级到 Pro 时遇到扣款与显示不一致，可对照[Plus 升级 Pro 账单与排查](plus-to-pro.md)核实原订阅平台；跨端排查参考 [订阅权限和账户变更排查](https://help.openai.com/zh-hans-cn/articles/20001056-troubleshooting-chatgpt-subscription-access-and-account-changes) 与 [如何避免被重复收费](https://help.openai.com/zh-hans-cn/articles/20001043-how-do-i-avoid-being-charged-twice-if-i-subscribe-to-chatgpt-on-ios-android-and-the-web)。

### 确认重复扣款或始终未生效，如何联系支持？

准备好订单编号、扣款日期和金额，通过官方支持渠道提交。截图先遮住个人信息，不要在 GitHub Issue 里公开订单、完整卡号、验证码或登录凭据。取消续费和申请退款是两件事，退款能否获批取决于交易和适用条件。

- **Apple App Store 扣款**：如需退款，直接向 Apple 申请。
- **网页端与 Google Play 扣款**：登录与扣款关联的账号，联系 [OpenAI 支持](https://help.openai.com/) 提交排查或退款申请，具体入口和条件见 [如何申请 ChatGPT 订阅退款](https://help.openai.com/zh-hans-cn/articles/7232895-how-do-i-request-a-refund-for-my-chatgpt-subscription)。

## 官方参考资料（2026-12-23 核对）

- [为什么我的信用卡交易被拒绝](https://help.openai.com/zh-hans-cn/articles/7232916-why-was-my-credit-card-declined)
- [如何避免被重复收费](https://help.openai.com/zh-hans-cn/articles/20001043-how-do-i-avoid-being-charged-twice-if-i-subscribe-to-chatgpt-on-ios-android-and-the-web)
- [订阅权限和账户变更排查](https://help.openai.com/zh-hans-cn/articles/20001056-troubleshooting-chatgpt-subscription-access-and-account-changes)
- [Plus 或 Pro 续费付款问题](https://help.openai.com/zh-hans-cn/articles/7242622-troubleshooting-chatgpt-plus-or-pro-renewal-payments)
- [如何申请订阅退款](https://help.openai.com/zh-hans-cn/articles/7232895-how-do-i-request-a-refund-for-my-chatgpt-subscription)
