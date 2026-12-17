<p align="center">
    <img src="./icon/windows12.svg" width="100" height="100">
</p>
<h1 align="center">Win12 Online</h1>
<p align="center" class="shields">
  <span href="https://github.com/win12-online/win12/issues" style="text-decoration:none">
    <img src="https://img.shields.io/github/issues/win12-online/win12.svg" alt="GitHub issues"/>
  </span>
  <span href="https://github.com/win12-online/win12/stargazers" style="text-decoration:none">
    <img src="https://img.shields.io/github/stars/win12-online/win12.svg" alt="GitHub stars"/>
  </span>
  <span href="https://github.com/win12-online/win12/network" style="text-decoration:none">
    <img src="https://img.shields.io/github/forks/win12-online/win12.svg" alt="GitHub forks"/>
  </span>
  <span href="https://status.win12.tech/status/win12" style="text-decoration:none">
    <img src="https://status.win12.tech/api/badge/5/status?style=plastic" alt="GitHub forks"/>
  </span>
</p>
<p align="center">
  <a href="https://trendshift.io/repositories/115" target="_blank">
    <img src="https://trendshift.io/api/badge/repositories/115" alt="win12-online%2Fwin12 | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/>
  </a>
</p>
<p align="center" class="language" title="Language selection 语言选择">
  <a href="readme/README_en_us.md">English</a> | 
  <b>简体中文</b> | 
  <a href="readme/README_fr_fr.md">Français</a> |
  <a href="readme/README_zh_tw.md">繁體中文</a>
</p>
<details align="center">
  <summary>Star History</summary>
  <a href="https://star-history.dera.page/#win12-online/win12&Date" style="text-decoration:none">
    <img src="https://star-history.dera.page/svg?repos=win12-online/win12&type=Date" alt="Star History Chart">
  </a>
</details>

## 目录

- [Win12 Online](#win12-online)
  - [前言](#前言)
  - [免责声明](#免责声明)
  - [在线体验](#在线体验)
  - [桌面版](#桌面版)
  - [效果展示](#效果展示)
  - [前景规划](#前景规划)
  - [开源声明](#开源声明)
  - [贡献须知](#贡献须知)
  - [项目索引](#项目索引)
  - [贡献者](#贡献者)
  - [资助我们](#资助我们)
  - [联系我们](#联系我们)
  - [交流群](#交流群)

## 前言

很久以前 @tjy-gitnub 看到 Windows 12 概念版（Powered by PowerPoint）后深受启发，决定做一个 Windows 12 的网页版（以下称 Win12 Online 或 Win12OL），就像 [Windows 11 网页版](https://win11.blueedge.me/) 一样。它拥有精美的 ui 设计，流畅丰富的动画，各种高级的功能。

于是就有了这个项目（是的）

## 免责声明

Win12 Online（以下简称“Win12OL”或“本项目”）是一个**非商业性的开源兴趣项目**，由[贡献者](https://github.com/win12-online/win12/graphs/contributors?from=2026%2F4%2F18)合作开发，旨在通过 Web 技术探索与模拟图形操作系统的交互体验。

> [!important]
> 您应当充分了解到：本项目**与微软公司（Microsoft Corporation）及其关联实体没有任何隶属、赞助、授权或认可关系**。
>
> - 项目名称“Win12”及类似表述乃描述项目界面风格之参考，不代表微软产品。
> - 项目中一切界面布局设计、配色等视觉元素，系[贡献者](https://github.com/win12-online/win12/graphs/contributors?all=1)基于公开资料进行**独立再创作**的结果，不曾直接复制、修改或分发微软的原始可执行资产。
> - 大多数图标已由[贡献者](https://github.com/win12-online/win12/graphs/contributors?all=1)参考当前版本 Windows 图标进行重绘；其余少数未重绘的图标，仅用于识别与展示目的，其版权归微软公司所有。
> - 本项目不包含任何微软 Windows 操作系统的专有二进制代码、闭源算法及商业机密。
>
> 您应当充分了解到：本项目全部代码、素材及文档等仅供学习与技术研究之用途。您不得利用本项目实施任何侵犯微软或其第三方权利人合法权益的行为。本项目[贡献者](https://github.com/win12-online/win12/graphs/contributors?all=1)不为任何对本项目的使用造成的结果承担任何责任。

## 在线体验

> [!NOTE]
> 目前移动端适配不太完善，开桌面版网站凑合着用吧 `>v-)o`

点击[此处](https://win12-online.github.io/win12/boot.html)即可体验。

## 桌面版

Win12OL 桌面版现已发布！桌面版基于 [Tauri](https://tauri.app/) 构建，支持 Windows、macOS 和 Linux。

- [下载最新版本](https://github.com/win12-online/win12-desktop/releases/latest)
- [查看桌面版仓库](https://github.com/win12-online/win12-desktop)

## 效果展示

![image](https://win12-online.github.io/win12/img/start-menu.png)

_开始菜单_

![image](https://win12-online.github.io/win12/img/colorful-apps.png)

_丰富的应用_

![image](https://win12-online.github.io/win12/img/dark-mode.png)

_深色模式_

![image](https://win12-online.github.io/win12/img/ai-copilot.png)
_AI Copilot([相关信息](./scripts/AI%20Copilot%20service/README.md))_

## 前景规划

关于该项目的路径规划：

- [x] 基本功能与应用
- [x] 外观整体优化
- [x] 加入特效
- [x] 窗口功能
- [x] 应用完善
- [x] 添加更多个性化方面的设置
- [x] 添加 Edge 应用
- [ ] 为更多应用添加标签页
- [x] 完善小组件，添加到桌面等功能
- [ ] 动态壁纸
- [ ] 更多任务栏的自定义
- [ ] 丰富应用生态，添加 Microsoft Store
- [ ] 完善设置及 Windows 更新

下面是一些...呃......畅..想 `~o~)/`：

- [x] 建立文件系统
- [ ] 建立自己的可执行文件机制
- [ ] 将 .exe 文件转化并执行
- [ ] 提供更多 api 供应用调用
- [x] 内置浏览器内核，成为应用
- [ ] 将项目更名为 "Win12"
- [ ] 封装到 Windows 系统中
- [ ] 将启动程序设为此应用
- [ ] 去除多余系统功能，封装成独立的操作系统
- [ ] 将项目更名为 "Doswin 1.0"
- [ ] 适配量子计算机
- [x] 接入 AI
- [ ] 将项目更名为 "550W"

## 开源声明

Win12OL 的内容均采用较为宽松的著作权许可协议授权社会公众使用。

### 计算机程序源代码

Win12OL 是自由软件，采用 Eclipse 基金会发行的 Eclipse Public License 2.0 许可证（网址：<https://www.eclipse.org/legal/epl-2.0/>）进行许可。在遵守该许可证的前提下，您可以自由使用本项目的源代码。

### 媒体文件

Win12 Online 中部分独立创作的媒体文件内容（图形作品、美术作品、视听作品）依照[知识共享 署名 - 相同方式共享 4.0 协议国际版](https://creativecommons.org/licenses/by-sa/4.0/legalcode.en)（CC BY-SA 4.0）公开发表（另有声明的部分除外）；在遵守该许可协议的前提下，您可以自由使用本项目内的媒体文件。

相关文件属于合理使用的范畴，应注意使用相关的媒体文件存在法律风险，请在使用前查阅著作权法律法规之规定。

### 文字内容

本项目中的文字内容采用[知识共享 署名 - 相同方式共享 4.0 协议](https://creativecommons.org/licenses/by-sa/4.0/legalcode.en)（CC BY-SA 4.0）进行许可。

本项目有部分内容引入、修改或翻译自[其他项目](https://github.com/win12-online/win12-locales),（原作者列于[此](https://github.com/win12-online/win12-locales/src/branch/main/TRANSLATORS)），原项目以[知识共享 CC0 1.0 通用公有领域贡献许可协议](https://creativecommons.org/publicdomain/zero/1.0/deed.en)(CC0) 授权。

### 附加条款

> [!CAUTION]
> 以下条款适用于中华人民共和国（不含香港特别行政区、澳门特别行政区、台湾地区）以及“Win12 Online”项目服务器所在地的相关法律、法规、政府规章和其他具有强制性的规定。

1. 任何使用、分享或分发本项目者，必须在项目介绍、文档或相关材料中明确附上原作者信息及原项目链接（<https://github.com/win12-online/win12>）。**您不得故意隐瞒、移除或修改原项目中的署名信息、作者信息或项目链接等；不得限制他人查看这些信息**。
2. 将本项目用于商业用途者，必须标明原作者及项目链接，并以 EPL-2.0 协议开源全部相关源代码。
3. 未经修改的源代码不得用于商业用途。
4. 任何使用或分享本项目者，不得移除、隐藏或限制查看本开源声明。
5. 您在发现他人违反前四款所列各项要求时，请及时[向我们报告](https://github.com/win12-online/win12/issues)，并尽可能及时制止相关内容的发布与传输。
6. 若您实施侵权行为，我们将根据法律规定保留记录，且保留在任何时间以一切方式采取法律行动、追究法律责任的权利（包括但不限于依法向执法机关提交报告、向司法机关提出控告、配合执法机关和司法机关调查等）。

## 贡献须知

详情请见 [贡献指南](./CONTRIBUTING.md)。

本项目使用 i18n 库实现多语言，翻译工作依据[翻译贡献指南](https://github.com/win12-online/win12-locales/blob/main/lang/readme.md)进行。

## 项目索引

由于历史遗留问题，本项目的很多内容分散在不同的仓库或网站中，为了方便大家查找，以下是一些内容的索引。

- [状态监测](https://status.win12.tech/status/win12)
- [主题仓库](https://github.com/win12-online/win12-theme)
- [Wiki 仓库 (@lingbopro 维护)](https://github.com/lingbopro/win12-wiki)
- [Wiki 仓库 (@freedom-323 维护)](https://github.com/freedom-323/win12-wiki)
- [桌面版仓库](https://github.com/win12-online/win12-desktop)

## 贡献者

核心开发者：tjy-gitnub([Bilibili](https://space.bilibili.com/2010692096/))，NB-group([Bilibili](https://space.bilibili.com/1570243738/))，782([Bilibili](https://space.bilibili.com/1046361194/))（三人当年均为初中生）

项目贡献者：详见[此处](https://github.com/win12-online/win12/graphs/contributors)（感谢我们出色的贡献者！）

## 资助我们

如果您喜欢我们的项目，可以向我们的[爱发电账户](https://ifdian.net/a/win12-online)捐款

### 鸣谢

特别感谢以下赞助者：

- CursoR\_光标（<https://afdian.com/a/cursor>）
- Baymax（<https://afdian.com/u/a131cd504dea11eeb6be5254001e7c00>）

## 联系我们

### 邮件联系

有关合作请求、媒体咨询、投诉举报等问题，您可联系本项目的拥有者：`starry-source@outlook.com`

若涉及知识产权投诉，在向前述地址发送邮件的同时，请抄送`ipcomplaint@win12.tech`

有关社区建设、内容维护、咨询建议、其他使用问题，可联系`generalinquiry@win12.tech`

来信时，请尽量留下详细联系方式，以便我们回复。

**注意事项**:以`win12.tech`结尾的邮箱由 @tangyuan0821 负责处理。

## 交流群

我们提供多个供用户、贡献者交流的交流群。

- [Nerimity](https://nerimity.com/i/w2lvf)
- [Microsoft Teams](https://teams.live.com/l/invite/FEA0yrNkE_bAn-ddwI)（不活跃）
