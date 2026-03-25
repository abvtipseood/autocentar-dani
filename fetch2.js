fetch('https://ibb.co/wZj8c3Nc').then(r=>r.text()).then(t => console.log(t.match(/https:\/\/i\.ibb\.co\/[^\"\'\s]+/g)))
