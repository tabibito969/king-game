const mima = []
const code = 'kinggame'

window.addEventListener('keydown', (e) => {
    mima.push(e.key)
    mima.splice(-code.length - 1,mima.length - code.length)
    console.log(mima);
    if (mima.join('') === code) {
        document.body.innerHTML = '<a href="12.html">welcome to kinggame</a>'
    }
})