---
title: 写作与排版指南：Markdown 示例大全
date: 2026-12-21 15:30:00
updated: 2026-12-24 10:00:00
description: 一篇可以当作速查表的 Markdown 示例文章，涵盖标题、列表、引用、代码、表格、提示块等常用排版，也顺便展示本博客的正文样式。
categories:
  - 技术笔记
tags:
  - Markdown
  - Hexo
  - 教程
cover: /img/covers/markdown.svg
top_img: /img/banners/inner.svg
comments: false
---

{% note primary flat %}
这是一篇**排版示例 + 写作速查表**。以后写文章时，可以直接复制这篇里的写法，也可以把不需要的段落删掉。
{% endnote %}

## 一、标题

用 `##` 表示二级标题，`###` 表示三级标题。它们会自动出现在文章右侧的目录里。

### 这是一个三级标题

#### 这是一个四级标题

## 二、文字样式

普通文字，**加粗文字**，*斜体文字*，~~删除线~~，还有 `行内代码`。

需要高亮时可以这样写：

<mark>被高亮的重要句子</mark>

链接写法：[Hexo 官方文档](https://hexo.io/zh-cn/docs/) · [Butterfly 文档](https://butterfly.js.org/)

## 三、列表

无序列表：

- 第一项
  - 嵌套的小项
  - 另一个小项
- 第二项
- 第三项

有序列表：

1. 打开编辑器
2. 写下此刻的想法
3. 保存、提交，然后等待自动发布

任务清单：

- [x] 搭一个小站
- [x] 放上喜欢的头像
- [ ] 写下第一篇真正想写的文章

## 四、引用

> 文字是时间的琥珀。
>
> 把此刻的心情写下来，很久以后再回头看，它会替你记得那时的光。

## 五、代码块

支持语法高亮、行号和复制按钮：

```js
// 把一束光装进变量里
const light = {
  color: '#8fd0ff',
  mood: '温柔',
  capturedAt: '2026-12-21'
};

function record(moment) {
  return `记住这一刻：${moment}`;
}

console.log(record(light.mood));
```

一段 Shell 命令：

```bash
# 新增一篇文章
npx hexo new post "今天的标题"

# 清理并重新生成
npm run clean && npm run build
```

## 六、表格

| 语法 | 写法 | 效果 |
| --- | --- | --- |
| 加粗 | `**文字**` | **文字** |
| 斜体 | `*文字*` | *文字* |
| 行内代码 | `` `代码` `` | `代码` |
| 链接 | `[名称](网址)` | [名称](https://example.com) |

## 七、提示块

Butterfly 内置了几种漂亮的提示样式：

{% note info flat %}
**Info**：一点补充说明。比如，这是一条普通信息。
{% endnote %}

{% note primary flat %}
**Primary**：重点内容，适合放在最显眼的位置。
{% endnote %}

{% note success flat %}
**Success**：事情办成了！今天也要元气满满。
{% endnote %}

{% note warning flat %}
**Warning**：这里需要留意一下，别忘了检查细节。
{% endnote %}

{% note danger flat %}
**Danger**：重要提醒，操作前请三思。
{% endnote %}

## 八、段落与换行

一个段落写完之后，空一行再写下一段，阅读起来会更舒服。

如果只是想在同一个段落里换行，可以在行尾留两个空格，  
像这样。

## 九、还要不要更多？

当然可以！Butterfly 还支持图片说明、选项卡、按钮、画廊、字数统计等许多玩法。等你真正需要的时候再慢慢加，不必一次把工具箱塞满。

写作最重要的是开始，其次是继续。祝下笔顺利 ✍️
