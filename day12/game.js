let k
const audio = document.querySelector('audio')
const span = document.querySelector('span')
const p = document.querySelector('p')
const bian = document.querySelector('.gamewindow')
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
        document.querySelector('img').src = './src/上.png'
    }
    if (e.key === 'ArrowDown') {
        document.querySelector('img').src = './src/下.png'
    }
    if (e.key === 'ArrowLeft') {
        document.querySelector('img').src = './src/左.png'
    }
    if (e.key === 'ArrowRight') {
        document.querySelector('img').src = './src/右.png'
    }
})
const img = document.querySelector('img')
let x = 0;let tranx = 0;
let y = 0;let trany = 0;
function changeImg() {
    if(game===1){
        img.style.transform = `translate(${-x}px,${-y}px)`
    img.style.transition = 'all 0.2s ease-in-out'
    if(tranx===0){
        x++;
        if(x>=100){
            tranx = 1;
        }
    }else if(tranx===1){
        x--;
        if(x<=0){
            tranx = 0;
        }
    }
    if(trany===0){
        y++;
        if(y>=200){
            trany = 1;
        }
    }else if(trany===1){
        y--;
        if(y<=0){
            trany = 0;
        }
    }
    }
    
}
let game = 0;

window.addEventListener('keydown', (e) => {
    console.log(e.key);
    if (e.key === 'a') {
        if(game===0){game = 1;audio.play()
            if(game===1){
    setInterval(() => {
    changeImg()
    },1);
    setInterval(() => {
        ga()
    }, 1000);
}
        }
        else {game = 0;audio.pause()
            
        }
    }
})
function ga(){
    if(game===1){
        randomNum(1,4)
    if(randomNum(1,4)===1){
        span.className = shang
        k = 'ArrowUp'
    }
    else if(randomNum(1,4)===2){
        span.className = xia
        k = 'ArrowDown'
    }
    else if(randomNum(1,4)===3){
        span.className = zuo
        k = 'ArrowLeft'
    }
    else if(randomNum(1,4)===4){
        span.className = you
        k = 'ArrowRight'
    }
    }
}
const shang = 'iconfont icon-jiantou_shang'
const xia = 'iconfont icon-jiantou_xia'
const zuo = 'iconfont icon-jiantou_zuo'
const you = 'iconfont icon-jiantou_you'
// 生成随机数
function randomNum(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
let cnt = 0;
window.addEventListener('keydown', (e) => {
    if(e.key === k){
        cnt++;
        bian.style.borderColor = 'green'
    }else{
        cnt--;
        bian.style.borderColor = 'red'
    }
    if(game===1){
        p.innerHTML = `分数：${cnt}`
    }
})
