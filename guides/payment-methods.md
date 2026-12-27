# ChatGPT 订阅怎么付款？银行卡、支付宝和微信怎么核实

**先查所在地区和发卡地区，再看结账页。** 看到商家写“支付宝或微信可以付款”，只能说明该商家接受这种付款方式，不代表 ChatGPT 官网或应用商店也接受。

> **[okai66.com｜查看支付宝、微信充值选项](https://okai66.com/plus-price?utm_source=imi0801-subscription-guide-zh&utm_medium=referral&utm_campaign=payment-methods&utm_content=quote)**
>
> 第三方商业推广，非 OpenAI 官方。这是商家的付款方式，不代表 ChatGPT 官网支持，也不改变服务地区限制。

[返回首页](../README.md)

> 核对日期：2026-12-23。如果你已经尝试付款并遇到报错或扣款异常，请不要反复试扣，直接看[付款失败与已扣款排查](payment-failed.md)。

## 1. 先核对：所在地区和发卡地区是否受支持？

在研究具体用什么卡之前，先确认官方服务支持范围：

1. 打开 [OpenAI 支持的国家和地区](https://help.openai.com/zh-hans-cn/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories) 核对当前所在国家/地区。截至 2026-12-23，**中国大陆不在该列表内**。在不受支持的地区访问服务可能导致账号被暂停或封禁。
2. 网页端用卡付款时，发卡银行也须位于[支持地区](https://help.openai.com/zh-hans-cn/articles/7232916-why-was-my-credit-card-declined)。卡上有 Visa 或 Mastercard 标识，不等于一定能完成订阅。
3. 核对渠道与币种匹配：不同国家/地区在网页端与应用商店呈现的币种与支付方式不同，详见 [多币种计费说明](https://help.openai.com/zh-hans-cn/articles/10421635-multicurrency-billing) 与[价格与实付核算指南](pricing.md)。

例如，人在留学地、银行卡却是在国内办的，所在地与发卡地需要分开查。参见[银联、Visa 和双币卡判断表与银行询问模板](bank-cards.md)。

## 2. 网页、应用商店与常见支付方式怎么逐项核实？

看最终确认页上的收款方，而不是看自己用的是哪台设备：

| 扣款主体 | 谁来收款与管理账单 | 如何核实可用支付方式 |
|---|---|---|
| **官方网页端（chatgpt.com）** | OpenAI 直接结算 | 登录账号进入结账页，以页面实际展示的银行卡品牌与当地支付选项为准 |
| **Apple App Store（iOS）** | Apple 账户代收 | 以你所在受支持地区 Apple 账户当前绑定的合规支付方式或余额为准，详见 [ChatGPT iOS 应用升级说明](https://help.openai.com/zh-hans-cn/articles/7905739-chatgpt-ios-app-upgrading-to-a-paid-subscription) |
| **Google Play（Android）** | Google Play 结算 | 以对应受支持地区 Google Play 账户内可用的支付方式为准 |
| **第三方商家** | 非 OpenAI 第三方收款 | 商家接受的工具只代表商家自己的收银台，不等同于官方支付通道 |

如果想用 [PayPal 或 Apple Pay 付 Plus](paypal-apple-pay.md)，先看账单由谁开。钱包里绑了卡，不等于网页和应用商店都会出现这个按钮。

### 银联、支付宝、微信和手机支付怎么判断？

- **银行卡 / 银联卡**：先查当次结账页列出的卡种，再向发卡行核实是否允许线上及跨境周期扣款。如果收银台没有列出你能使用的方式，不要强行试扣。
- **支付宝 / 微信支付**：官网有没有该按钮、应用商店能不能绑定、第三方商家接不接受，是 3 个独立问题。哪一方收款，就查哪一方的支付选项。
- **iPhone / 安卓**：App Store 或 Google Play 完成的购买，在对应商店管理。iOS 应用如果跳转网页结账，先确认浏览器中登录的是同一 ChatGPT 账号；网页完成的订阅在网页版管理。换设备不需要再买一次。

### 账单地址怎么填？提示“地址无效”先查哪些字段？

网页结账要求填写账单地址时，必须填写**与你发卡行预留一致的真实账单地址**，不要随意编造地址。如果提示地址无效或卡片被拒，先检查这 4 个字段：

1. **国家/地区**：是否与真实账单地址一致，所在地和发卡地是否均受支持。
2. **邮政编码（Postal / ZIP Code）**：格式和位数是否符合该国规范，有没有多余空格。
3. **州 / 省 / 城市拼写**：是否与银行记录相符，并符合结账表单要求的格式。
4. **街道门牌与持卡人姓名**：是否包含结账表单不支持的特殊符号或全角字符。

如果字段都正确，下一步核对银行验证和交易权限，详见 [为什么我的信用卡交易被拒绝](https://help.openai.com/zh-hans-cn/articles/7232916-why-was-my-credit-card-declined)。

### 礼品卡怎么用？先分清卡种和地区

提到“ChatGPT 礼品卡”，常见其实是三种完全不同的东西，使用前一定要看清：

- **OpenAI 官方礼品卡**：按本页核对日的规则，只能在美国境内购买和兑换，兑换时须身处美国并使用美元计费的账户。余额可用于 OpenAI 直接计费的网页版订阅，不能支付 App Store 或 Google Play 的订阅。详见 [购买和兑换 OpenAI 礼品卡](https://help.openai.com/zh-hans-cn/articles/20001491-buying-and-redeeming-openai-gift-cards)。
- **Apple / Google Play 商店礼品卡**：对应的是商店余额。能否用于目标订阅，要查商店、账号地区和结账页，不能据此保证开通 Pro。
- **第三方“卡密”或兑换码**：不属于 OpenAI 官方渠道，风险、有效期和售后完全取决于发售方。

## 3. 如果核对后没有可用支付选项，该怎么做？

如果你核对完支持地区与手头支付工具，确认目前不满足官方开通条件，建议采取稳妥做法：

- **不要尝试绕过地区或支付限制**：不要使用虚假账单地址、不明来源的虚拟卡号、他人验证码，也不要把账号密码或登录 Session / Token 交给任何第三方“代登代付”。
- **不要购买来路不明的共享账号**：共享账号不仅容易随时失效、泄露聊天记录，还直接违反 [OpenAI 账户共享政策](https://help.openai.com/zh-hans-cn/articles/10471989-openai-account-sharing-policy)。
- **如果当前地区不受支持，请停止购买**。只有在地区和账号符合条件后，再按需要查看[首次开通 Plus](plus.md) 或 [首次开通 Pro](pro.md)。

## 官方参考资料（2026-12-23 核对）

- [支持的国家和地区](https://help.openai.com/zh-hans-cn/articles/7947663-chatgpt-and-openai-api-supported-countries-and-territories)
- [ChatGPT iOS 应用升级说明](https://help.openai.com/zh-hans-cn/articles/7905739-chatgpt-ios-app-upgrading-to-a-paid-subscription)
- [多币种计费](https://help.openai.com/zh-hans-cn/articles/10421635-multicurrency-billing)
- [为什么我的信用卡交易被拒绝](https://help.openai.com/zh-hans-cn/articles/7232916-why-was-my-credit-card-declined)
- [购买和兑换 OpenAI 礼品卡](https://help.openai.com/zh-hans-cn/articles/20001491-buying-and-redeeming-openai-gift-cards)
- [OpenAI 账户共享政策](https://help.openai.com/zh-hans-cn/articles/10471989-openai-account-sharing-policy)
