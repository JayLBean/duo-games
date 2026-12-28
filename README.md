# 双人派对

[打开游戏大厅](https://jaylbean.github.io/duo-games/)

两个人共用一部手机或一台电脑就能玩。无需注册、下载素材或开启麦克风。昵称和比分保存在各自浏览器里，可以随时重新开始。

| 游戏 | 怎么玩 |
| --- | --- |
| [戏精对决](https://jaylbean.github.io/duo-games/#acting) | 一人偷看状态词，两人选角即兴表演。演完由搭档六选一。160 种状态，12 类共 240 个双人情景。 |
| [默契电波](https://jaylbean.github.io/duo-games/#sync) | 轮流盲选同一道题，再一起看答案。90 道二选一，记录默契率和连续同选次数。 |
| [套话陷阱](https://jaylbean.github.io/duo-games/#trap) | 两人各自领取秘密词，围绕同一话题聊天。先引导对方说出自己目标词的人得分。共 80 个话题。 |

### 手机游玩

扫码进入大厅。轮流查看秘密任务时，把屏幕转向自己，看完后按提示交给对方。页面不会录音，聊天游戏由两人一起核对结果。

<img src="assets/mobile.svg" width="160" height="160" alt="双人派对二维码">

### 开发与发布

使用 Node.js 20 或更新版本运行以下命令，无需安装依赖。

```sh
node scripts/build.mjs
```

构建脚本会校验题库，并更新 `docs/` 下的站点。GitHub Pages 使用 `main` 分支的 `/docs` 目录。修改后将对应源码与更新的 `docs/` 一起提交。

需要可离线分享的单文件时，运行 `node scripts/build.mjs 双人派对.html` 即可。

- `games/` 中每款游戏都有独立目录，包含交互逻辑、样式和题目。
- `shell.js` 管理游戏入口、浏览器前进后退、昵称和弹窗。各游戏退出时释放监听器。
- `page.html`、`lobby.css`、`phone.css` 和 `assets/` 提供共享界面与适配样式。
- 字体使用 Noto Sans SC 和 Lilita One，图标使用 Phosphor。授权文本位于 `assets/LICENSE-*.txt`。插画使用内置 ImageGen 生成。
