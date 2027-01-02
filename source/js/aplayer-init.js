/*
 * 左下角 APlayer 音乐播放器
 *
 * 曲目来自网易云歌单「Aplayer」：
 * https://music.163.com/playlist?id=18810223889
 * 每首歌使用网易云外链跳转地址，播放时由网易云重定向到音频流；
 * 歌单更新后需要重新生成 AUDIO_LIST。
 */
(function () {
  'use strict'

  var AUDIO_LIST = [
    {
      name: "Life is PIANO",
      artist: "Junk",
      url: "https://music.163.com/song/media/outer/url?id=2063500980.mp3",
      cover: "https://p1.music.126.net/Y9zEzHIv3WAhBkqv8Nyk1w==/109951168735591129.jpg"
    },
    {
      name: "cryout",
      artist: "Ju_E",
      url: "https://music.163.com/song/media/outer/url?id=2002948634.mp3",
      cover: "https://p1.music.126.net/J7BHAOMrAFo4Y1vZWU8tfg==/109951168104694134.jpg"
    },
    {
      name: "Nirv lucE",
      artist: "しーけー",
      url: "https://music.163.com/song/media/outer/url?id=1360575395.mp3",
      cover: "https://p1.music.126.net/k3izDTG8rujRpOiz_-hE3g==/109951164016906995.jpg"
    },
    {
      name: "Altale(アルタール)",
      artist: "削除",
      url: "https://music.163.com/song/media/outer/url?id=30148635.mp3",
      cover: "https://p1.music.126.net/Jjqs_xLCpugzV3NhxelDFg==/109951165315388508.jpg"
    },
    {
      name: "Alice's Suitcase",
      artist: "Endorfin.",
      url: "https://music.163.com/song/media/outer/url?id=1840065158.mp3",
      cover: "https://p1.music.126.net/ju_WBVadQ_4QWY77r9pXNg==/109951165921962313.jpg"
    },
    {
      name: "Paradise",
      artist: "Sound Souler",
      url: "https://music.163.com/song/media/outer/url?id=1320370455.mp3",
      cover: "https://p1.music.126.net/SaNFi9CQ2WOfvxMSBzA9Uw==/109951163624366534.jpg"
    },
    {
      name: "Capella",
      artist: "ARForest",
      url: "https://music.163.com/song/media/outer/url?id=2019021996.mp3",
      cover: "https://p1.music.126.net/1RurdDQTCO7Qf4OzEQyj7g==/109951168280475506.jpg"
    },
    {
      name: "Reinvent",
      artist: "Sound Souler",
      url: "https://music.163.com/song/media/outer/url?id=1320372076.mp3",
      cover: "https://p1.music.126.net/SaNFi9CQ2WOfvxMSBzA9Uw==/109951163624366534.jpg"
    },
    {
      name: "Snow Dance",
      artist: "悠叶いのり",
      url: "https://music.163.com/song/media/outer/url?id=1910425892.mp3",
      cover: "https://p1.music.126.net/E_ghW3hFc1-bA6_cdG8RtQ==/109951166654207509.jpg"
    },
    {
      name: "Last",
      artist: "onoken",
      url: "https://music.163.com/song/media/outer/url?id=1965041412.mp3",
      cover: "https://p1.music.126.net/jfC9Vhlah7CrImvFES_1gA==/109951167689185250.jpg"
    },
    {
      name: "Vainspire",
      artist: "satella",
      url: "https://music.163.com/song/media/outer/url?id=3315229345.mp3",
      cover: "https://p1.music.126.net/-YMPXNNla0SIwMKs9Ub-qg==/109951172244910133.jpg"
    },
    {
      name: "Inverted World",
      artist: "ARForest",
      url: "https://music.163.com/song/media/outer/url?id=2099631232.mp3",
      cover: "https://p2.music.126.net/qxLTt0s1TlZKqALqeRbl-Q==/109951172767054067.jpg"
    },
    {
      name: "epitaxy",
      artist: "かめりあ",
      url: "https://music.163.com/song/media/outer/url?id=2600753558.mp3",
      cover: "https://p1.music.126.net/3JdqA0L5yqolQ3RHFwJRUA==/109951169706800623.jpg"
    },
    {
      name: "白庭",
      artist: "くるぶっこちゃん",
      url: "https://music.163.com/song/media/outer/url?id=2098067918.mp3",
      cover: "https://p1.music.126.net/BUfdNEcSnvJ9S7QKR8PfWA==/109951169042256399.jpg"
    },
    {
      name: "И00.",
      artist: "Se-U-Ra",
      url: "https://music.163.com/song/media/outer/url?id=2614414542.mp3",
      cover: "https://p1.music.126.net/AMjnRbfCfTxAP22ZS8FufA==/109951169845839873.jpg"
    },
    {
      name: "Loveless Dress",
      artist: "かねこちはる",
      url: "https://music.163.com/song/media/outer/url?id=2020852619.mp3",
      cover: "https://p2.music.126.net/H_gTIhy5oAJ1yMvdxby4MA==/109951174567310097.jpg"
    },
    {
      name: "Message",
      artist: "くるぶっこちゃん / Phigros Official",
      url: "https://music.163.com/song/media/outer/url?id=3460954067.mp3",
      cover: "https://p1.music.126.net/csnVVhNVUdqQj92Bi-IILA==/109951174346828525.jpg"
    },
    {
      name: "Arcahv",
      artist: "Feryquitous",
      url: "https://music.163.com/song/media/outer/url?id=1460660311.mp3",
      cover: "https://p1.music.126.net/SXzuf-vOziFMubj8PK-A2A==/109951165115456687.jpg"
    },
    {
      name: "felys (final remix)",
      artist: "onoken",
      url: "https://music.163.com/song/media/outer/url?id=1481157280.mp3",
      cover: "https://p2.music.126.net/3HytY2uLJoZvDb0M5lhoxg==/109951165778694718.jpg"
    },
    {
      name: "クロートーと星の観測者",
      artist: "しーけー",
      url: "https://music.163.com/song/media/outer/url?id=1915007838.mp3",
      cover: "https://p2.music.126.net/KfY1gsES5bpLG3w27X-pUw==/109951166978942970.jpg"
    },
    {
      name: "Breach of Faith",
      artist: "Supire / Eili",
      url: "https://music.163.com/song/media/outer/url?id=2650443963.mp3",
      cover: "https://p1.music.126.net/ugbyeDyLmCdfWJT4e9oMiA==/109951170191277689.jpg"
    },
    {
      name: "Rise of the World",
      artist: "cosMo@暴走P",
      url: "https://music.163.com/song/media/outer/url?id=2075574559.mp3",
      cover: "https://p2.music.126.net/q8kFAqI6KN1RbpiL_5v3Ww==/109951168860238617.jpg"
    },
    {
      name: "彼方へ、名もなき海辺より",
      artist: "打打だいず / 月乃",
      url: "https://music.163.com/song/media/outer/url?id=2718327123.mp3",
      cover: "https://p1.music.126.net/2xUJznHiiJSJ6vgHqVxnHw==/109951171347059044.jpg"
    },
    {
      name: "躯樹の墓守",
      artist: "庭師 / Aoi",
      url: "https://music.163.com/song/media/outer/url?id=2110359751.mp3",
      cover: "https://p2.music.126.net/jz0AxOuZbCleTTjZmkzmEw==/109951169187768213.jpg"
    },
    {
      name: "PRAGMATISM",
      artist: "Laur",
      url: "https://music.163.com/song/media/outer/url?id=1399840117.mp3",
      cover: "https://p1.music.126.net/rR70wmNcne7mFYtl0_NglQ==/109951164459145520.jpg"
    },
    {
      name: "蘭",
      artist: "Feryquitous",
      url: "https://music.163.com/song/media/outer/url?id=34125473.mp3",
      cover: "https://p1.music.126.net/vpCO2pew3KR8ss3_Mv7pag==/109951169504224049.jpg"
    }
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
      mini: true,
      autoplay: false,
      loop: 'all',
      order: 'random',
      preload: 'none',
      volume: 0.5,
      theme: '#5b86e5',
      lrcType: 0,
      listFolded: true,
      listMaxHeight: '260px',
      storageName: 'sunny-aplayer-setting',
      audio: AUDIO_LIST
    })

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
