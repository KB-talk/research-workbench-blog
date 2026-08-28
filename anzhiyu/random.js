var posts=["2026/08/09/welcome/","2026/08/13/workbench-msrerbg5td6tw/","2026/08/28/workbench-mtcc9ey3u5h3g/"];function toRandomPost(){
    pjax.loadUrl('/'+posts[Math.floor(Math.random() * posts.length)]);
  };