# Nanshan’s Portfolio

## Copyright and permissions

© 2026 Nanshan. All rights reserved.

You’re welcome to share a link to this portfolio. Please [email me](mailto:zishan.sierra@gmail.com) for permission before reusing, modifying, reposting, or distributing my original work, including illustrations, pixel art, animations, game assets, project screenshots, and source code. This applies to both personal and commercial projects, except where applicable law or a separate license permits use.

Third-party characters, trademarks, and other materials belong to their respective owners. Each game or linked project may have its own license. The bundled Patrick Hand font is covered by the [SIL Open Font License](assets/fonts/OFL.txt).

## 本地查看

解压后双击 index.html。用 VS Code 的 File → Open Folder 打开包含 index.html 的文件夹。修改后按 Ctrl+S，在浏览器按 Ctrl+R。也可以用 Live Server 扩展自动刷新。无需 npm 或构建。

## 改成自己的作品

- index.html 控制首页文字和图片。搜索 mascot.svg，将 src 改成 assets/images/mascot.png。先把自己的透明 PNG 放在 assets/images 里。建议 800 × 800 像素，角色脚底贴近画布底边，保持水平居中。文件名大小写要一致。原 SVG 自带眨眼，换成 PNG 后只保留网页控制的弹跳。也可以使用透明 GIF 或动态 WebP。
- style.css 顶部的 @font-face 控制全站字体。将可供网页嵌入及分发的字体复制进 assets/fonts，修改 url 里的文件名和扩展名即可。hand 是内部别名，可以保留。当前字体 Patrick Hand 的授权见 assets/fonts/OFL.txt。中文内容请选含中文字形的字体。
- style.css 中 #pet 控制整组图大小，#mascot 控制角色的位置和动画，@keyframes hop 控制跳跃，#shadow 控制阴影。若你的动图已经包含跳跃，在文件末尾加上 #mascot, #shadow { animation: none; } 以免重复弹跳。
- script.js 开头的 pages 是分类和项目简介。前四项是 Projects 子菜单。Commissions 和 Contact Me 是占位信息，公开前请自行更新。若修改这两个按钮的英文名称，记得同步修改 index.html 中的按钮文字。
- .gitignore 默认忽略 Photoshop 和 Clip Studio 的工作文件。建议将绘画原稿另行备份。

## 自己提交到 GitHub

在 GitHub Desktop 选择 File → New repository，填写仓库名，选择父目录，创建一个新的空仓库。把解压后的 lucy-portfolio 内的所有文件和 assets 文件夹复制到新仓库根目录，确保 index.html 与 .git 在同一层。检查 Changes，写入提交说明并 Commit to main，然后自行选择是否 Publish repository。发布仓库与发布网站是两个独立操作。
