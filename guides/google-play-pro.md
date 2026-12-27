# Google Play 怎么开通 ChatGPT Pro？Android 购买步骤和找不到 Pro 时的检查方法

**只有 ChatGPT Android 应用提供目标 Pro 档位，并调起 Google Play 订阅确认页，才是通过 Google Play 购买。** 若只看到 Plus，不要先买 Plus 试图解锁 Pro。已有订阅的，先看原平台能否直接升档。

> **[okai66.com｜查看 Pro 100 / 200 / 500 充值价格](https://okai66.com/plus-price?utm_source=imi0801-subscription-guide-zh&utm_medium=referral&utm_campaign=google-play-pro&utm_content=quote)**
>
> 第三方商业推广，非 OpenAI 官方。请核对档位、服务周期与续费条件，不要分享密码、验证码或登录会话。已有有效订阅的请先查原渠道，避免重复购买。

[返回首页](../README.md)

> 核对日期：2026-12-27。还不确定自己该选 Plus 还是 Pro 100 / 200 / 500，可以先看[Pro 开通与档位说明](pro.md)和[订阅价格与税费核算](pricing.md)。

## 1. 动手前先查现有订阅：别把跨渠道重买当成升级

网页端（chatgpt.com）、Apple App Store 和 Google Play 是三套互不打通的计费系统。打开 Android 手机准备下单前，先花 1 分钟做这两步核对：

1. **查 Google Play 现有订阅**：
   - 打开 **Google Play 商店** App，点右上角个人资料头像。
   - 依次进入 **「付款和订阅 > 订阅」**，查看列表里是否已经存在有效或已暂停的 ChatGPT 订阅（如 Plus）。
   - 如果手机上登录了多个 Google 账号，点头像逐一切换后再查一遍；也可以在电脑浏览器打开 [Google 支付中心](https://payments.google.com/) 的「订阅及服务」复核。
2. **查 ChatGPT 应用内当前状态**：
   - 打开 ChatGPT Android App，进入 **「设置 > 账户」** 确认当前登录邮箱，再确认自己处于**个人工作空间**而不是团队工作空间。
   - 查看当前套餐状态：如果你此前已经在**网页端或 Apple App Store** 开通了有效 Plus，**不要在 Google Play 里新买一份 Pro 当作升级**，这只会让你同时背上两份订阅、两边分别扣费。

已有有效 Plus 想升 Pro 时，必须先按原扣款渠道核对升档入口；若确需更换计费平台，按 OpenAI 官方建议应先在原渠道取消自动续费，**等当前已付费周期结束后**，再到新平台开通。具体流程见[Plus 升级 Pro 说明](plus-to-pro.md)。

## 2. 在 Android App 里怎么辨认购买面板和收款主体？

用准备开通的账号进入 ChatGPT Android 应用，切到个人工作空间，打开个人资料菜单或设置中的「升级」选项。选择需要的 Pro 档位后，先看弹出的结算页由谁提供。没看到目标选项时，直接看第 4 节。

**先看确认面板，再决定是否付款。** 下图是 Google 官方文档中的 Android 订阅界面（2026-12-27 核对），示例应用为 MyPhotoApp，并非 ChatGPT Pro 实购凭证。图中金额和试用天数不能套用到 ChatGPT。

<img src="https://developer.android.com/static/images/google/play/billing/purchase-screen.png?hl=zh-cn" alt="Google Play 订阅示例：面板显示应用、优惠期、续订金额、支付方式和订阅按钮" width="300" loading="lazy" referrerpolicy="no-referrer">

原图：[Android Developers，Google Play 购买界面图 1](https://developer.android.com/google/play/billing/integrate?hl=zh-cn#launch)，Android Open Source Project 提供，未修改。[许可与署名](https://developer.android.com/license) · [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/)。

把图中三处换成你自己的信息核实：**应用与档位**是不是要买的 ChatGPT Pro，**首期与后续价格**是不是同一笔金额，**付款方式**属于哪个 Google 账号。没有 Pro 选项时先查第 4 节；已经扣款却没生效时直接看第 5 节。

| 界面特征 | 实际收款渠道 | 后续管理与取消位置 |
|---|---|---|
| 屏幕底部弹出 **Google Play 结算面板**，显示 Google 账号邮箱、Google Play 付款方式、本地货币总价（含税费提示）与「订阅」按钮 | Google Play 结算 | Google Play「付款和订阅 > 订阅」 |
| 点击后跳转系统浏览器打开 `chatgpt.com` 结账页，要求填写银行卡或页面列出的网页支付方式 | OpenAI 网页端结算 | ChatGPT 网页版「设置 > 账单」 |

**确认付款前必核对 3 行信息**：

1. **具体档位名称**：确认页面写明的是你想要的 Pro 档位（如 Pro 100 / Pro 200 / Pro 500），而不是 Plus。
2. **Google 账号与 ChatGPT 账号分别是什么**：面板顶部显示的 Google 邮箱只决定“谁掏钱”，ChatGPT App 里当前登录的账号决定“权益给谁”。**两者邮箱可以不同**，如果你在手机上切错了 ChatGPT 登录方式（例如本来用邮箱密码登录，这次误点了 Google 一键登录），会员会落到另一个新账号上。
3. **实付币种、税费与按月自动续费条款**：应用商店价格按本地化定额与当地税费结算，不一定等于美元标价直接按汇率换算，详见[价格与实付核算指南](pricing.md)。

核对无误后，在 Google Play 面板点「订阅」，按系统要求完成身份验证。若中途退出、认证卡住或已经收到扣款提醒，先查交易状态，不要立即重新付款。

## 3. 买完后怎么核对账号和 Google Play 收据？

完成授权付款后，按这个顺序留存记录、确认生效，**千万不要因为页面几秒没刷新就重复下单**：

1. **核对 ChatGPT 界面**：回到 ChatGPT Android App 个人工作空间，打开「设置」查看套餐是否已更新为目标 Pro 档位。如果仍显示 Free，先彻底退出 App 再重新打开，确认登录邮箱与下单时完全一致。
2. **查 Google Play 订单记录与 GPA 订单号**：
   - 打开 Google Play 商店 → 点击右上角头像 → **「付款和订阅 > 预算与历史记录」**（或在浏览器打开 [play.google.com](https://play.google.com/) / [Google 支付中心](https://payments.google.com/) 查看活动记录）。
   - 同时检查 Google 账号关联邮箱里来自 Google Play 的电子收据邮件，记下以 **`GPA.`** 开头的订单编号、交易状态、扣款金额与日期。
3. **区分“待处理”和“已完成”**：如果 Google Play 记录或银行账单显示交易处于待处理（Pending），先等待渠道完成最终结算，期间不要换卡或去网页端重买。

**举个例子**：用户手机里 Google Play 登录的是 `play-owner@example.com`，但平时用 `b@example.com` 登录 ChatGPT。付款后收据发到了 `play-owner@example.com`，而权益绑定在 `b@example.com`。如果换了新手机却直接用 `play-owner@example.com` 登录 ChatGPT，页面就会显示 Free——此时不是没开通，而是登错了 ChatGPT 账号，切回 `b@example.com` 即可看到原订阅。

## 4. Android 应用内没看到 Pro 选项（Pro 缺失）怎么办？

如果在 ChatGPT Android App 的升级页面里只看到 Plus、看不到 Pro，或看不到你想选的某档 Pro，不要急着找第三方“代充”，按下面 5 步逐一排查：

1. **核对所在地区支持情况**：先查 [OpenAI 支持的国家和地区](https://help.openai.com/zh-hans-cn/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories)，不受支持的地区或受限 Google Play 区域可能无法看到或完成订阅。
2. **检查当前工作空间**：如果你加入了团队或企业工作空间，先在左上角或头像菜单切换回个人工作空间，再重新打开升级菜单。
3. **更新应用并刷新登录态**：在 Google Play 商店将 ChatGPT App 更新到最新版本，确保 Google Play 服务与 Play 商店本身也处于正常登录状态，重新登录 ChatGPT 后再看可选档位。
4. **检查是否受限于现有订阅或未结清订单**：回到 Google Play「付款和订阅 > 订阅」及「预算与历史记录」，确认没有尚未到期的旧订阅、暂停中的订阅或待处理交易需要先核实。
5. **确认无有效商店订阅后，再到网页端核对**：如果前 4 步排查后确认**你当前在任何平台都没有有效 ChatGPT 订阅**，而 Android 应用内依然未提供目标 Pro 档位，可以登录 [ChatGPT 网页端](https://chatgpt.com/) 查看个人账号实际开放的档位与支付方式（详见[首次开通 Pro](pro.md)与[支持地区与付款方式核对](payment-methods.md)）。
   - 如果你**已经有 Google Play 的有效 Plus 订阅**且应用内无法直接升 Pro，请不要直接去网页端重买；参照[Plus 升级 Pro 说明](plus-to-pro.md)，如需改走网页端，应先在 Google Play 取消自动续费，等当前周期到期后再在网页端开通。

## 5. 扣款后未生效、取消续费和退款找谁？

Google Play 订单的**管理续费**和**申请退款**入口并不完全相同，别跑错地方：

- **取消自动续费或更换付款方式**：直接在 Google Play 商店「头像 > 付款和订阅 > 订阅」里操作，卸载 ChatGPT App 不会取消订阅。官方操作见 [取消、暂停或更改在 Google Play 上订阅的项目](https://support.google.com/googleplay/answer/7018481?hl=zh-Hans)。
- **已扣款但界面仍是 Free / 旧套餐，或需要申请退款**：不要重复购买，先对照[付款失败与已扣款排查](payment-failed.md)核实账号与工作空间；确认需要人工排查或退款时，准备好 **GPA 订单号、收据日期、金额与关联 ChatGPT 账号邮箱**，通过 [OpenAI 支持](https://help.openai.com/) 提交（按 OpenAI 现行说明，Google Play 订阅退款由 OpenAI 支持受理，具体条件以官方页面为准，详见 [如何申请 ChatGPT 订阅退款](https://help.openai.com/zh-hans-cn/articles/7232895-how-do-i-request-a-refund-for-my-chatgpt-subscription)）。提交截图时注意遮挡银行卡号与个人敏感信息。

## 官方参考资料（2026-12-24 核对）

- [ChatGPT 定价页](https://chatgpt.com/zh-Hans-CN/pricing/)
- [关于 ChatGPT Pro 套餐档位](https://help.openai.com/zh-hans-cn/articles/9793128-about-chatgpt-pro-tiers)
- [支持的国家和地区](https://help.openai.com/zh-hans-cn/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories)
- [如何避免被重复收费](https://help.openai.com/zh-hans-cn/articles/20001043-how-do-i-avoid-being-charged-twice-if-i-subscribe-to-chatgpt-on-ios-android-and-the-web)
- [订阅权限和账户变更排查](https://help.openai.com/zh-hans-cn/articles/20001056-troubleshooting-chatgpt-subscription-access-and-account-changes)
- [取消 ChatGPT 订阅](https://help.openai.com/zh-hans-cn/articles/7232927-canceling-your-chatgpt-subscription)
- [如何申请订阅退款](https://help.openai.com/zh-hans-cn/articles/7232895-how-do-i-request-a-refund-for-my-chatgpt-subscription)
- [查看 Google Play 订单记录](https://support.google.com/googleplay/answer/2850369?hl=zh-Hans)
- [取消、暂停或更改在 Google Play 上订阅的项目](https://support.google.com/googleplay/answer/7018481?hl=zh-Hans)
- [Google Play 接受的付款方式](https://support.google.com/googleplay/answer/2651410?hl=zh-Hans)
