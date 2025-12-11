const cities = [
    {
        id: 1,
        title: "Samarqand",
        about: "Samarqand – Oʻzbekiston Respublikasi Samarqand viloyatidagi qadimiy shahar. Amir Temur ordeni sohibi[3]. Viloyatning maʼmuriy, iqtisodiy va madaniy markazi (1938-yildan). 1925-1930-yillarda Respublika poytaxti. Toshkentdan 300 km.",
        button: "Chipta",
        img: 'https://picsum.photos/300/200'
    },
    {
        id: 2,
        title: "Andijon",
        about: " Farg'ona vodiysining shimoli-sharqida joylashgan. Aholisi taxminan 3,1 million kishi. Asosiy shahri Andijon. Iqtisodiyoti paxta yetishtirish, ipakchilik va meva-sabzavot ishlab chiqarishga asoslangan. Farg'ona vodiysining muhim qismi.",
        button: "Chipta",
        img: 'https://picsum.photos/300/200'
    },
    {
        id: 3,
        title: "Buxoro",
        about: "O'zbekistonning g'arbiy qismida, Qizilqum cho'lining chekkasida. Aholisi taxminan 1,9 million kishi. Asosiy shahri Buxoro (UNESCOning Butunjahon merosi ro'yxatida). Iqtisodiyoti neft-gaz, qishloq xo'jaligi va turizmga asoslangan. Tarixiy obidalar bilan mashhur.",
        button: "Chipta",
        img: 'https://picsum.photos/300/200'
    },
    {
        id: 4,
        title: "Farg'ona",
        about: "Farg'ona vodiysining markazida. Aholisi taxminan 3,7 million kishi. Asosiy shahri Farg'ona. Iqtisodiyoti paxta, ipak, meva va mashinasozlikka asoslangan. Vodiyning eng zich aholisi joylashgan hududi.",
        button: "Chipta",
        img: 'https://picsum.photos/300/200'
    },
    {
        id: 5,
        title: "Jizzax",
        about: "O'zbekistonning markaziy qismida, Toshkent va Samarqand o'rtasida. Aholisi taxminan 1,4 million kishi. Asosiy shahri Jizzax. Iqtisodiyoti qishloq xo'jaligi (paxta, g'alla), oltin qazib olish va energiyaga asoslangan.",
        button: "Chipta",
        img: 'https://picsum.photos/300/200'
    },
    {
        id: 6,
        title: "Qashqadaryo",
        about: "O'zbekistonning janubida, Afg'oniston bilan chegaradosh. Aholisi taxminan 3,3 million kishi. Asosiy shahri Qarshi. Iqtisodiyoti paxta, g'alla, tabiiy gaz va turizmga asoslangan. Shahrisabz va Boysun kabi tarixiy joylar mavjud.",
        button: "Chipta",
        img: 'https://picsum.photos/300/200'
    },
    {
        id: 7,
        title: "Xorazm",
        about: "O'zbekistonning shimoli-g'arbida, Amudaryo bo'yida. Aholisi taxminan 1,8 million kishi. Asosiy shahri Urganch. Iqtisodiyoti qishloq xo'jaligi (paxta, guruch), gaz va kimyo sanoatiga asoslangan. Xiva shahri UNESCO merosi.",
        button: "Chipta",
        img: 'https://picsum.photos/300/200'
    },
    {
        id: 8,
        title: "Namangan",
        about: " Farg'ona vodiysining shimoli-g'arbida. Aholisi taxminan 2,8 million kishi. Asosiy shahri Namangan. Iqtisodiyoti paxta, ipak, meva va to'qimachilikka asoslangan. Vodiyning muhim sanoat markazi.",
        button: "Chipta",
        img: 'https://picsum.photos/300/200'
    },
];

const card = document.querySelector(".container");
cities.forEach(
    (item) =>
    (card.innerHTML += `
                
            <div class="card" style="width: 18rem;">
            <img src=${item.img} class="card-img-top" alt="...">
            <div class="card-body">
                <h5 class="card-title">${item.title}</h5>
                <p class="card-text">${item.about}</p>
                <a href="#" class="btn btn-primary">${item.button}</a>
            </div>
        </div>
        `
    )
)
