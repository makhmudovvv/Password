const parol = document.getElementById('parol');
const korish = document.getElementById('korish');
const xabar = document.getElementById('xabar');
const chiziq = document.getElementById('chiziq');

parol.oninput = function () {
    const uzunlik = parol.value.length;

    if (uzunlik <= 4) {
        xabar.textContent = 'Juda qisqa';
        xabar.style.color = 'red';
        chiziq.style.width = '25%';
        chiziq.style.background = 'red';
    } else if (uzunlik <= 8) {
        xabar.textContent = 'Oʻrtacha';
        xabar.style.color = 'orange';
        chiziq.style.width = '50%';
        chiziq.style.background = 'orange';
    } else if (uzunlik <= 12) {
        xabar.textContent = 'Excellent';
        xabar.style.color = 'green';
        chiziq.style.width = '100%';
        chiziq.style.background = 'green';
    }
};

korish.onclick = function () {
    if (parol.type === 'password') {
        parol.type = 'text';
        korish.textContent = 'Yashir';
    } else {
        parol.type = 'password';
        korish.textContent = 'Korish';
    }
};
