let count = 0;
const tambah = document.querySelector('#tambah')
const reset = document.querySelector('#reset')
const kurang = document.querySelector('#kurang')


tambah.addEventListener('click', function(){
    count++
    document.getElementById('count').textContent = count
})

reset.addEventListener('click', function() {
    count = 0;
    document.getElementById('count').textContent = count
})

kurang.addEventListener('click', function(){
    count--
    document.getElementById('count').textContent = count
})