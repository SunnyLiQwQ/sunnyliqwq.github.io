/*
 * 左下角 APlayer 音乐播放器
 *
 * 当前歌单为空（只展示播放器界面）。
 * 以后要添加音乐，只需在 AUDIO_LIST 中按下面示例填入歌曲信息：
 *
 *   {
 *     name: '歌曲名',
 *     artist: '歌手',
 *     url: '/music/song.mp3',   // 本地音频或 https 直链
 *     cover: '/img/cover.jpg',  // 可选：封面图
 *     lrc: '/music/song.lrc'    // 可选：歌词文件
 *   }
 */
(function () {
  'use strict'

  var AUDIO_LIST = [
    // 示例：
    // {
    //   name: '歌曲名',
    //   artist: '歌手',
    //   url: '/music/song.mp3',
    //   cover: '/img/cover.jpg',
    //   lrc: '/music/song.lrc'
    // }
  ]

  function initAPlayer () {
    if (typeof APlayer === 'undefined') return
    if (document.getElementById('sunny-aplayer')) return

    var container = document.createElement('div')
    container.id = 'sunny-aplayer'
    document.body.appendChild(container)

    var player = new APlayer({
      container: container,
      fixed: true,
      mini: false,
      autoplay: false,
      loop: 'all',
      order: 'list',
      preload: 'none',
      volume: 0.7,
      theme: '#5b86e5',
      listFolded: true,
      listMaxHeight: '260px',
      audio: AUDIO_LIST
    })

    // APlayer 固定模式在 mini:false 时默认隐藏信息区，这里显式展开为完整播放器条
    var info = container.querySelector('.aplayer-info')
    if (info) info.style.display = 'block'

    if (player.list.audios.length === 0) {
      container.classList.add('aplayer-empty')

      var title = container.querySelector('.aplayer-title')
      var author = container.querySelector('.aplayer-author')
      if (title) title.textContent = '歌单待添加'
      if (author) author.textContent = '暂无歌曲'

      container.querySelectorAll('.aplayer-pic, .aplayer-info .aplayer-controller').forEach(function (el) {
        el.setAttribute('aria-disabled', 'true')
      })

      // 阻止空歌单下点击播放/切歌/进度条触发无效的 audio 操作
      container.addEventListener('click', function (event) {
        var target = event.target
        if (!target || !target.closest) return
        if (target.closest('.aplayer-miniswitcher')) return
        if (target.closest('.aplayer-pic, .aplayer-button, .aplayer-icon, .aplayer-bar-wrap')) {
          event.preventDefault()
          event.stopPropagation()
        }
      }, true)
    }

    window.sunnyAPlayer = player
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAPlayer)
  } else {
    initAPlayer()
  }
})()
