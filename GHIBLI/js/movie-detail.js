// Movie data - All 23 Studio Ghibli Films
const movies = {
    'nausicaa': {
        title: 'Nausicaä of the Valley of the Wind',
        year: '1984',
        description: 'Warrior and pacifist Princess Nausicaä desperately struggles to prevent two warring nations from destroying themselves and their dying planet.',
        videoUrl: 'https://www.youtube.com/embed/6zhLBe319KE',
        poster: 'https://m.media-amazon.com/images/M/MV5BZTI3NmJmYTQtNDg4NS00M2VlLTgzZDctZTIyNDFkNjM3NGY1XkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg'
    },
    'castle-sky': {
        title: 'Castle in the Sky',
        year: '1986',
        description: 'A young boy and a girl with a magic crystal must race against pirates and foreign agents in a search for a legendary floating castle.',
        videoUrl: 'https://www.youtube.com/embed/8ykEy-yPBFc',
        poster: 'https://m.media-amazon.com/images/M/MV5BNTg3NjcxYzktY2Y3YS00YzllLWFkZTUtYzQ3NzQwOWJiMGVjXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg'
    },
    'grave-fireflies': {
        title: 'Grave of the Fireflies',
        year: '1988',
        description: 'A young boy and his little sister struggle to survive in Japan during World War II.',
        videoUrl: 'https://www.youtube.com/embed/4vPeTSRd580',
        poster: 'https://m.media-amazon.com/images/M/MV5BZmY2NjUzNDQtNTgxNC00M2Q4LTljOWQtMjNjNDBjNWUxNmJlXkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_.jpg'
    },
    'totoro': {
        title: 'My Neighbor Totoro',
        year: '1988',
        description: 'This acclaimed animated tale by director Hayao Miyazaki follows schoolgirl Satsuke and her younger sister, Mei, as they settle into an old country house with their father and wait for their mother to recover from an illness in an area hospital. As the sisters explore their new home, they encounter and befriend playful spirits in their house and the nearby forest, most notably the massive cuddly creature known as Totoro.',
        videoUrl: 'https://www.youtube.com/embed/92a7Hj0ijLs',
        poster: 'https://m.media-amazon.com/images/M/MV5BYzJjMTYyMjQtZDI0My00ZjE2LTkyNGYtOTFkMjAzODUxYzFkXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg'
    },
    'kiki': {
        title: 'Kiki\'s Delivery Service',
        year: '1989',
        description: 'A young witch named Kiki and her chatty black cat Jiji move to a new town and use her flying ability to earn a living. According to tradition, all young witches must leave home at age 13 to find their own way in the world.',
        videoUrl: 'https://www.youtube.com/embed/4bG17OYs-GA',
        poster: 'https://m.media-amazon.com/images/M/MV5BOTc0ODM1Njk1NF5BMl5BanBnXkFtZTcwMDI5OTEyNw@@._V1_.jpg'
    },
    'only-yesterday': {
        title: 'Only Yesterday',
        year: '1991',
        description: 'A twenty-seven-year-old office worker travels to the countryside while reminiscing about her childhood in Tokyo.',
        videoUrl: 'https://www.youtube.com/embed/x0ZrjocXVJ4',
        poster: 'https://m.media-amazon.com/images/M/MV5BNDE5YmMxYjEtZjNjNC00NjM2LWE2ZjctOTU5NDMxYzE4MDc1XkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg'
    },
    'porco-rosso': {
        title: 'Porco Rosso',
        year: '1992',
        description: 'In 1930s Italy, a veteran World War I fighter pilot has been cursed to look like an anthropomorphic pig.',
        videoUrl: 'https://www.youtube.com/embed/awEC-aLDzjs',
        poster: 'https://m.media-amazon.com/images/M/MV5BZThjZjQ0YzAtYmQ5MC00YjY5LWEyNDYtMWYyYjI2MGNkYzE3XkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg'
    },
    'ocean-waves': {
        title: 'Ocean Waves',
        year: '1993',
        description: 'As a young man returns home after his first year away at college, he recalls his senior year of high school and the iron-willed, big-city girl that turned his world upside down.',
        videoUrl: 'https://www.youtube.com/embed/ByXuk9QqQkk',
        poster: 'https://m.media-amazon.com/images/M/MV5BZjY5YjU3N2QtYzQ5ZC00NzFmLWEwYzctNzY5NTQ5M2Q5MTUzXkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg'
    },
    'pom-poko': {
        title: 'Pom Poko',
        year: '1994',
        description: 'A community of magical shape-shifting raccoon dogs struggle to prevent their forest home from being destroyed by urban development.',
        videoUrl: 'https://www.youtube.com/embed/_7cowIHjCD4',
        poster: 'https://m.media-amazon.com/images/M/MV5BNTkzODA4ODAtYjM5Mi00YmY3LThkMTctZGJmNzE4N2I1NDRjXkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg'
    },
    'whisper-heart': {
        title: 'Whisper of the Heart',
        year: '1995',
        description: 'A love story between a girl who loves reading books, and a boy who has previously read all of the library books she chooses.',
        videoUrl: 'https://www.youtube.com/embed/0pVkiod6V0U',
        poster: 'https://m.media-amazon.com/images/M/MV5BZGNlMjNhYjItYzJhYS00NTFjLWIwYzktY2UzMThmNjNhY2Q2XkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg'
    },
    'mononoke': {
        title: 'Princess Mononoke',
        year: '1997',
        description: 'While protecting his village from a rampaging boar-god, the young warrior Ashitaka becomes afflicted with a deadly curse. To find the cure that will save his life, he journeys deep into sacred depths of the great forest where he meets San, the Mononoke Hime, a girl raised by wolves.',
        videoUrl: 'https://www.youtube.com/embed/4OiMOHRDs14',
        poster: 'https://m.media-amazon.com/images/M/MV5BNGIzY2IzODQtNThmMi00ZDE4LWI5YzAtNzNlZTM1ZjYyYjUyXkEyXkFqcGdeQXVyODEzNjM5OTQ@._V1_.jpg'
    },
    'yamadas': {
        title: 'My Neighbors the Yamadas',
        year: '1999',
        description: 'The Yamadas are a typical middle-class Japanese family in urban Tokyo and this film shows us a variety of episodes of their lives.',
        videoUrl: 'https://www.youtube.com/embed/1C9ujuCPlnY',
        poster: 'https://m.media-amazon.com/images/M/MV5BZjE0ODk2MjktMjI3Mi00ZmUxLWI3ZDMtODRjY2ExOTUxODQxXkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg'
    },
    'spirited-away': {
        title: 'Spirited Away',
        year: '2001',
        description: 'A 10-year-old girl named Chihiro and her parents stumble upon a seemingly abandoned amusement park. After her parents are turned into giant pigs, Chihiro meets the mysterious Haku, who explains that the park is a resort for supernatural beings who need a break from their time in the earthly realm, and that she must work there to free herself and her parents.',
        videoUrl: 'https://www.youtube.com/embed/ByXuk9QqQkk',
        poster: 'https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZDBhYWQ0NTcxNTgyXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg'
    },
    'cat-returns': {
        title: 'The Cat Returns',
        year: '2002',
        description: 'After helping a cat, a seventeen-year-old girl finds herself involuntarily engaged to a cat Prince in a magical world where her only hope of freedom lies with a dapper cat statuette come to life.',
        videoUrl: 'https://www.youtube.com/embed/Gp-H_YOcYTM',
        poster: 'https://m.media-amazon.com/images/M/MV5BMjE3NzY5ODQwMV5BMl5BanBnXkFtZTcwNzY1NzcxNw@@._V1_.jpg'
    },
    'howl': {
        title: 'Howl\'s Moving Castle',
        year: '2004',
        description: 'Sophie, a quiet girl working in a hat shop, finds her life thrown into turmoil when she is literally swept off her feet by a handsome but mysterious wizard named Howl. The vain and vengeful Witch of the Waste, jealous of Sophie\'s unrequited love, transforms the 18-year-old girl into a 90-year-old woman.',
        videoUrl: 'https://www.youtube.com/embed/iwROgK94zcM',
        poster: 'https://m.media-amazon.com/images/M/MV5BNmM4YTFmMmItMGE3Yy00MmRkLWIzMjktM2M4ZDY1MDc3NzcyXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg'
    },
    'tales-earthsea': {
        title: 'Tales from Earthsea',
        year: '2006',
        description: 'In a world where humans and dragons were once united, something has gone wrong. A wizard and a young prince must journey to find the cause.',
        videoUrl: 'https://www.youtube.com/embed/8hxYx3Jq3kI',
        poster: 'https://m.media-amazon.com/images/M/MV5BMTY1NzU3MzY5OV5BMl5BanBnXkFtZTcwOTc1MjE1MQ@@._V1_.jpg'
    },
    'ponyo': {
        title: 'Ponyo',
        year: '2008',
        description: 'A five-year-old boy develops a relationship with Ponyo, a young goldfish princess who longs to become a human after falling in love with him.',
        videoUrl: 'https://www.youtube.com/embed/bsk5X6h2c1E',
        poster: 'https://m.media-amazon.com/images/M/MV5BOTc3NTM5OTg0NF5BMl5BanBnXkFtZTcwNjIzMjEzMw@@._V1_.jpg'
    },
    'arrietty': {
        title: 'Arrietty',
        year: '2010',
        description: 'The Clock family are four-inch-tall people who live anonymously in another family\'s residence, borrowing simple items to make their home. Life changes for the Clocks when their daughter, Arrietty, is discovered.',
        videoUrl: 'https://www.youtube.com/embed/9CtIXPhPo0g',
        poster: 'https://m.media-amazon.com/images/M/MV5BMjE0ODk2Njg2M15BMl5BanBnXkFtZTcwNzQ5Mjc3NQ@@._V1_.jpg'
    },
    'poppy-hill': {
        title: 'From Up on Poppy Hill',
        year: '2011',
        description: 'A group of Yokohama teens look to save their school\'s clubhouse from the wrecking ball in preparations for the 1964 Tokyo Olympics.',
        videoUrl: 'https://www.youtube.com/embed/9nzpk_Br6yo',
        poster: 'https://m.media-amazon.com/images/M/MV5BMTY5NjMzODcxNl5BMl5BanBnXkFtZTcwNTMxNTg3NQ@@._V1_.jpg'
    },
    'wind-rises': {
        title: 'The Wind Rises',
        year: '2013',
        description: 'A look at the life of Jiro Horikoshi, the man who designed Japanese fighter planes during World War II.',
        videoUrl: 'https://www.youtube.com/embed/YrueAaw0RYg',
        poster: 'https://m.media-amazon.com/images/M/MV5BMTU4NDg0MzkzNV5BMl5BanBnXkFtZTgwODA3Mzc1MDE@._V1_.jpg'
    },
    'kaguya': {
        title: 'The Tale of the Princess Kaguya',
        year: '2013',
        description: 'Found inside a shining stalk of bamboo by an old bamboo cutter and his wife, a tiny girl grows rapidly into an exquisite young lady. The mysterious young princess enthralls all who encounter her, but ultimately she must confront her fate, the punishment for her crime.',
        videoUrl: 'https://www.youtube.com/embed/W71mtorCZDw',
        poster: 'https://m.media-amazon.com/images/M/MV5BNThiMDc1YjUtODgzNS00OWY1LWIyMDEtZGI2NzM3ZDQ2NzI3XkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_.jpg'
    },
    'marnie': {
        title: 'When Marnie Was There',
        year: '2014',
        description: 'A young girl is sent to the country for health reasons, where she meets an unlikely friend in the form of Marnie, a young girl with flowing blonde hair.',
        videoUrl: 'https://www.youtube.com/embed/jjmrxqcQdYg',
        poster: 'https://m.media-amazon.com/images/M/MV5BMTUxOTQ0MTk4OV5BMl5BanBnXkFtZTgwMjI3NzU5MjE@._V1_.jpg'
    },
    'boy-heron': {
        title: 'The Boy and the Heron',
        year: '2023',
        description: 'A young boy named Mahito, yearning for his mother, ventures into a world shared by the living and the dead. There, death comes to an end, and life finds a new beginning.',
        videoUrl: 'https://www.youtube.com/embed/t5khm-VjEu4',
        poster: 'https://m.media-amazon.com/images/M/MV5BZjZkNThjNTMtOGU0Ni00ZDliLThmNGUtZmY5ZjE3M2M1MGRmXkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_.jpg'
    }
};

$(document).ready(function() {
    // Get movie ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = urlParams.get('movie');
    
    if (!movieId || !movies[movieId]) {
        // Redirect to movies page if movie not found
        window.location.href = 'movies.html';
        return;
    }
    
    const movie = movies[movieId];
    
    // Generate Netflix-style layout
    const content = `
        <div class="movie-detail-section">
            <div class="movie-detail-background">
                <iframe src="${movie.videoUrl}?autoplay=1&mute=1&loop=1&playlist=${movie.videoUrl.split('/embed/')[1].split('?')[0]}&controls=0&showinfo=0&rel=0" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
            </div>
            <div class="movie-detail-overlay"></div>
            <div class="movie-detail-content">
                <div class="movie-detail-info">
                    <h1 class="movie-detail-title">${movie.title}</h1>
                    <div class="movie-detail-meta">
                        <span class="movie-year">${movie.year}</span>
                    </div>
                    <p class="movie-detail-description">${movie.description}</p>
                    <button id="movie-play-btn" class="movie-play-btn">
                        <i class="material-icons">play_arrow</i>
                        Play
                    </button>
                </div>
            </div>
        </div>
        
        <!-- Video Player Modal -->
        <div id="video-player-modal" class="video-player-modal">
            <button id="video-close-btn" class="video-close-btn">&times;</button>
            <div class="video-player-container"></div>
        </div>
    `;
        $('#movie-detail-content').html(content);
        
        // Handle play button click
        $('#movie-play-btn').on('click', function() {
            // Get base video ID and create play URL without mute
            const videoId = movie.videoUrl.split('/embed/')[1].split('?')[0];
            const playVideoUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&fs=1&controls=1&modestbranding=1`;
            const videoIframe = `<iframe id="video-iframe" src="${playVideoUrl}" frameborder="0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
            $('#video-player-container').html(videoIframe);
            $('#video-player-modal').addClass('show').fadeIn(300);
            $('body').css('overflow', 'hidden');
            $('#video-close-btn').show();
            
            // Check fullscreen state periodically
            checkFullscreenState();
        });
        
        // Handle close button click
        $('#video-close-btn').on('click', function() {
            closeVideoPlayer();
        });
        
        // Close modal when clicking outside (only if not in fullscreen)
        $('#video-player-modal').on('click', function(e) {
            if (e.target === this && !isFullscreen()) {
                closeVideoPlayer();
            }
        });
        
        // Function to check fullscreen state
        function checkFullscreenState() {
            const checkInterval = setInterval(function() {
                if (isFullscreen()) {
                    $('#video-close-btn').hide();
                } else {
                    $('#video-close-btn').show();
                }
                
                // Stop checking if modal is closed
                if (!$('#video-player-modal').is(':visible')) {
                    clearInterval(checkInterval);
                }
            }, 100);
        }
        
        // Function to check if in fullscreen
        function isFullscreen() {
            return !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
        }
        
        // Function to close video player
        function closeVideoPlayer() {
            $('#video-player-modal').removeClass('show').fadeOut(300);
            $('#video-player-container').html('');
            $('body').css('overflow', '');
            $('#video-close-btn').hide();
        }
});
