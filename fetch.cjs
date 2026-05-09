const https = require('https');
https.get('https://gwttspeed.blogspot.com/2026/05/blog-post.html', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const matches = data.match(/https:\/\/[^"]+\.(?:jpg|jpeg|png|webp|gif)/gi);
    if(matches) console.log(matches.filter(m => !m.includes('blogger_')));
  });
});
