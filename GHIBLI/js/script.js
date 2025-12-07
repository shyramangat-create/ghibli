// Initialize Materialize components
$(document).ready(function() {
    // Initialize sidenav with options
    $('.sidenav').sidenav({
        edge: 'right',
        draggable: true,
        preventScrolling: true,
        onOpenStart: function() {
            $('body').css('overflow', 'hidden');
        },
        onCloseEnd: function() {
            $('body').css('overflow', 'auto');
        }
    });
    
    // Initialize carousel
    $('.carousel').carousel({
        fullWidth: true,
        indicators: true
    });
    
    // Auto-play carousel
    setInterval(function() {
        $('.carousel').carousel('next');
    }, 5000);
    
    // Initialize modals
    $('.modal').modal();
    
    // Make navbar sticky
    $(window).scroll(function() {
        if ($(window).scrollTop() > 50) {
            $('nav').addClass('scrolled');
        } else {
            $('nav').removeClass('scrolled');
        }
    });
});

// Movie navigation is now handled by links to movie-detail.html

// Character data organized by movie - All 23 Studio Ghibli Films
const charactersByMovie = {
    'nausicaa': [
        { name: 'Nausicaä', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/1/1a/Nausicaa.png', description: 'The princess of the Valley of the Wind who can communicate with the Ohmu and seeks to understand the toxic jungle.' },
        { name: 'Asbel', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Asbel.png', description: 'A prince from Pejite who becomes Nausicaä\'s ally in protecting the world.' },
        { name: 'Ohmu', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/9/9a/Ohmu.png', description: 'Giant insects that protect the toxic jungle and are misunderstood by humans.' }
    ],
    'castle-sky': [
        { name: 'Pazu', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/5/5a/Pazu.png', description: 'A young orphan boy who dreams of finding the floating castle Laputa.' },
        { name: 'Sheeta', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Sheeta.png', description: 'A girl with a mysterious crystal who holds the key to finding Laputa.' },
        { name: 'Dola', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Dola.png', description: 'The leader of a group of air pirates who helps Pazu and Sheeta.' }
    ],
    'grave-fireflies': [
        { name: 'Seita', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/6/6e/Seita.png', description: 'A teenage boy who struggles to care for his younger sister during World War II.' },
        { name: 'Setsuko', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/9/9a/Setsuko.png', description: 'Seita\'s innocent younger sister who suffers from malnutrition during the war.' }
    ],
    'totoro': [
        { name: 'Totoro', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/4/4b/Totoro.png', description: 'A large, friendly forest spirit who lives in a giant camphor tree. Totoro is kind, gentle, and loves to help children.' },
        { name: 'Satsuke', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Satsuke.png', description: 'The older sister who moves to the countryside with her family and befriends Totoro.' },
        { name: 'Mei', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/1/1a/Mei.png', description: 'Satsuke\'s younger sister who first discovers Totoro in the forest.' },
        { name: 'Catbus', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Catbus.png', description: 'A magical cat-shaped bus that helps Totoro and the children travel.' }
    ],
    'kiki': [
        { name: 'Kiki', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/6/6e/Kiki.png', description: 'A 13-year-old witch who moves to a new town to start her own delivery service.' },
        { name: 'Jiji', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/1/1a/Jiji.png', description: 'Kiki\'s black cat companion who can talk and provides comic relief.' },
        { name: 'Tombo', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Tombo.png', description: 'A boy who dreams of flying and becomes Kiki\'s friend.' }
    ],
    'only-yesterday': [
        { name: 'Taeko', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/5/5a/Taeko.png', description: 'A 27-year-old office worker who reflects on her childhood during a trip to the countryside.' },
        { name: 'Toshio', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Toshio.png', description: 'A farmer who helps Taeko reconnect with her past and find her true self.' }
    ],
    'porco-rosso': [
        { name: 'Porco Rosso', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Porco_Rosso.png', description: 'A World War I fighter pilot cursed to look like a pig, who fights air pirates.' },
        { name: 'Fio', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/1/1a/Fio.png', description: 'A young aircraft designer who helps Porco Rosso rebuild his plane.' },
        { name: 'Gina', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/6/6e/Gina.png', description: 'A beautiful hotel owner who has known Porco Rosso since childhood.' }
    ],
    'ocean-waves': [
        { name: 'Taku Morisaki', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/5/5a/Taku.png', description: 'A high school student who becomes involved with Rikako, a transfer student from Tokyo.' },
        { name: 'Rikako Muto', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Rikako.png', description: 'A beautiful but troubled transfer student who struggles with her parents\' divorce.' }
    ],
    'pom-poko': [
        { name: 'Shoukichi', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Shoukichi.png', description: 'A tanuki (raccoon dog) who leads the fight to save their forest from urban development.' },
        { name: 'Gonta', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/1/1a/Gonta.png', description: 'A strong tanuki warrior who helps in the battle to protect the forest.' }
    ],
    'whisper-heart': [
        { name: 'Shizuku Tsukishima', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/6/6e/Shizuku.png', description: 'A 14-year-old girl who loves reading and discovers her passion for writing.' },
        { name: 'Seiji Amasawa', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Seiji.png', description: 'A boy who dreams of becoming a violin maker and inspires Shizuku.' },
        { name: 'The Baron', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Baron.png', description: 'A cat statuette that comes to life in Shizuku\'s imagination.' }
    ],
    'mononoke': [
        { name: 'San (Princess Mononoke)', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/5/5a/San.png', description: 'A young woman raised by wolves who fights to protect the forest from human destruction.' },
        { name: 'Ashitaka', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8c/Ashitaka.png', description: 'A young prince cursed by a demon who seeks peace between humans and nature.' },
        { name: 'Lady Eboshi', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/1/1a/Eboshi.png', description: 'The leader of Irontown who represents human progress and industry.' },
        { name: 'Moro', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/6/6e/Moro.png', description: 'A giant wolf god who raised San as her own daughter.' }
    ],
    'yamadas': [
        { name: 'Takashi Yamada', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/5/5a/Takashi.png', description: 'The father of the Yamada family, often lazy but caring.' },
        { name: 'Matsuko Yamada', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Matsuko.png', description: 'The mother of the Yamada family who keeps the household running.' },
        { name: 'Noboru Yamada', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Noboru.png', description: 'The teenage son of the Yamada family.' }
    ],
    'spirited-away': [
        { name: 'Chihiro Ogino', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/9/9a/Chihiro_Ogino.png', description: 'A 10-year-old girl who becomes trapped in the spirit world and learns courage and responsibility.' },
        { name: 'Haku', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Haku.png', description: 'A mysterious boy who works for Yubaba and is actually a river spirit who lost his name.' },
        { name: 'Yubaba', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/5/5a/Yubaba.png', description: 'The greedy witch who runs the bathhouse and steals people\'s names.' },
        { name: 'No-Face', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/No_Face.png', description: 'A lonely spirit who becomes obsessed with Chihiro and causes chaos in the bathhouse.' },
        { name: 'Kamaji', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/1/1a/Kamaji.png', description: 'A multi-armed boiler man who helps Chihiro get a job at the bathhouse.' }
    ],
    'cat-returns': [
        { name: 'Haru', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/6/6e/Haru.png', description: 'A high school girl who saves a cat and becomes engaged to the Cat Prince.' },
        { name: 'The Baron', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Baron.png', description: 'A dapper cat statuette who comes to life to help Haru escape the Cat Kingdom.' },
        { name: 'Muta', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Muta.png', description: 'A large white cat who helps Haru and the Baron on their adventure.' },
        { name: 'Toto', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/1/1a/Toto.png', description: 'A crow statuette who comes to life and helps Haru escape.' }
    ],
    'howl': [
        { name: 'Howl Pendragon', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/0/0a/Howl_Pendragon.png', description: 'A powerful wizard who lives in a magical moving castle and is known for being vain but kind-hearted.' },
        { name: 'Sophie', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Sophie.png', description: 'A young hat maker who is transformed into an old woman and helps Howl break his curse.' },
        { name: 'Calcifer', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Calcifer.png', description: 'A fire demon bound to Howl\'s moving castle who helps Sophie break the curse.' },
        { name: 'Markl', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/1/1a/Markl.png', description: 'Howl\'s young apprentice who lives in the moving castle.' }
    ],
    'tales-earthsea': [
        { name: 'Arren', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/5/5a/Arren.png', description: 'A young prince who flees his kingdom after killing his father and seeks redemption.' },
        { name: 'Sparrowhawk', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Sparrowhawk.png', description: 'A powerful wizard who becomes Arren\'s mentor and guide.' },
        { name: 'Therru', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Therru.png', description: 'A young girl who has been scarred by fire and holds a mysterious power.' }
    ],
    'ponyo': [
        { name: 'Ponyo', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/4/4c/Ponyo.png', description: 'A goldfish princess who dreams of becoming human after meeting a young boy named Sosuke.' },
        { name: 'Sosuke', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Sosuke.png', description: 'A 5-year-old boy who befriends Ponyo and helps her become human.' },
        { name: 'Fujimoto', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/1/1a/Fujimoto.png', description: 'Ponyo\'s father, a former human who became a wizard of the sea.' },
        { name: 'Granmamare', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/6/6e/Granmamare.png', description: 'Ponyo\'s mother, the goddess of the sea who grants Ponyo\'s wish to become human.' }
    ],
    'arrietty': [
        { name: 'Arrietty', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/6/6e/Arrietty.png', description: 'A 14-year-old Borrower who lives under the floorboards and befriends a human boy.' },
        { name: 'Sho', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Sho.png', description: 'A sickly human boy who discovers Arrietty and forms a friendship with her.' },
        { name: 'Pod', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Pod.png', description: 'Arrietty\'s father, a skilled Borrower who teaches her how to survive.' },
        { name: 'Homily', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/1/1a/Homily.png', description: 'Arrietty\'s mother, who is fearful of humans and worries about her family\'s safety.' }
    ],
    'poppy-hill': [
        { name: 'Umi Matsuzaki', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Umi.png', description: 'A high school girl who runs a boarding house and raises signal flags every morning.' },
        { name: 'Shun Kazama', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/5/5a/Shun.png', description: 'A student who helps save the Latin Quarter and develops feelings for Umi.' }
    ],
    'wind-rises': [
        { name: 'Jiro Horikoshi', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/5/5a/Jiro.png', description: 'An aircraft designer who dreams of creating beautiful airplanes despite their use in war.' },
        { name: 'Naoko Satomi', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Naoko.png', description: 'Jiro\'s wife who suffers from tuberculosis and inspires his work.' },
        { name: 'Giovanni Caproni', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Caproni.png', description: 'An Italian aircraft designer who appears in Jiro\'s dreams as his mentor.' }
    ],
    'kaguya': [
        { name: 'Princess Kaguya', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/6/6e/Kaguya.png', description: 'A tiny girl found in a bamboo stalk who grows into a beautiful princess but longs for her true home on the moon.' },
        { name: 'Okina', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Okina.png', description: 'The bamboo cutter who finds Kaguya and raises her as his daughter.' },
        { name: 'Sutemaru', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Sutemaru.png', description: 'A childhood friend of Kaguya who represents the simple, natural life she longs for.' }
    ],
    'marnie': [
        { name: 'Anna Sasaki', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/5/5a/Anna.png', description: 'A 12-year-old girl sent to the countryside for her health who meets a mysterious girl named Marnie.' },
        { name: 'Marnie', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Marnie.png', description: 'A mysterious blonde girl who becomes Anna\'s friend and helps her discover her family history.' }
    ],
    'boy-heron': [
        { name: 'Mahito Maki', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/5/5a/Mahito.png', description: 'A young boy who moves to the countryside after his mother\'s death and enters a magical world.' },
        { name: 'The Gray Heron', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/8/8a/Heron.png', description: 'A mysterious heron who guides Mahito into the magical world between life and death.' },
        { name: 'Himi', image: 'https://static.wikia.nocookie.net/studio-ghibli/images/3/3a/Himi.png', description: 'A young fire maiden who helps Mahito in the magical world.' }
    ]
};

// Movie titles mapping - All 23 Studio Ghibli Films
const movieTitles = {
    'nausicaa': 'Nausicaä of the Valley of the Wind',
    'castle-sky': 'Castle in the Sky',
    'grave-fireflies': 'Grave of the Fireflies',
    'totoro': 'My Neighbor Totoro',
    'kiki': 'Kiki\'s Delivery Service',
    'only-yesterday': 'Only Yesterday',
    'porco-rosso': 'Porco Rosso',
    'ocean-waves': 'Ocean Waves',
    'pom-poko': 'Pom Poko',
    'whisper-heart': 'Whisper of the Heart',
    'mononoke': 'Princess Mononoke',
    'yamadas': 'My Neighbors the Yamadas',
    'spirited-away': 'Spirited Away',
    'cat-returns': 'The Cat Returns',
    'howl': 'Howl\'s Moving Castle',
    'tales-earthsea': 'Tales from Earthsea',
    'ponyo': 'Ponyo',
    'arrietty': 'Arrietty',
    'poppy-hill': 'From Up on Poppy Hill',
    'wind-rises': 'The Wind Rises',
    'kaguya': 'The Tale of the Princess Kaguya',
    'marnie': 'When Marnie Was There',
    'boy-heron': 'The Boy and the Heron'
};

// Character hover effect
$('.character-card').hover(
    function() {
        $(this).find('.character-overlay').fadeIn(300);
    },
    function() {
        $(this).find('.character-overlay').fadeOut(300);
    }
);

// Handle movie poster click in characters page
$(document).on('click', '.character-movie-card', function() {
    const movieId = $(this).data('movie');
    const characters = charactersByMovie[movieId];
    const movieTitle = movieTitles[movieId];
    
    if (characters) {
        // Hide movies grid and show characters display
        $('#movies-grid').hide();
        $('#characters-display').show();
        $('#characters-movie-title').text(movieTitle + ' Characters');
        
        // Clear and populate characters list
        const charactersList = $('#characters-list');
        charactersList.empty();
        
        characters.forEach(function(character) {
            const characterCard = $('<div>').addClass('character-display-card');
            const imageWrapper = $('<div>').addClass('character-display-image-wrapper');
            const characterImage = $('<img>')
                .attr('src', character.image)
                .attr('alt', character.name)
                .addClass('character-display-image');
            const characterDescription = $('<div>')
                .addClass('character-display-description')
                .text(character.description);
            const characterName = $('<div>').addClass('character-display-name').text(character.name);
            
            imageWrapper.append(characterImage).append(characterDescription);
            characterCard.append(imageWrapper).append(characterName);
            charactersList.append(characterCard);
        });
        
        // Scroll to top of characters section
        $('html, body').animate({
            scrollTop: $('#characters-display').offset().top - 100
        }, 500);
    }
});

// Clicking outside characters or on a new movie poster will show that movie's characters
// The back functionality is removed - users can click another movie poster to switch

// Lightbox for art gallery
$('.art-item').click(function() {
    const imgSrc = $(this).find('img').attr('src');
    const imgAlt = $(this).find('img').attr('alt');
    
    $('#lightbox-img').attr('src', imgSrc);
    $('#lightbox-img').attr('alt', imgAlt);
    $('#lightbox').modal('open');
});

