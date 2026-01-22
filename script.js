// Data
const featuredStreams = [
    {
        id: 1,
        title: "World Championship Finals",
        game: "League of Legends",
        team1: { name: "SKT T1", logo: "🏆" },
        team2: { name: "G2 Esports", logo: "⚡" },
        viewers: "125.7K",
        status: "LIVE",
        thumbnail:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=450&fit=crop",
        timeLeft: "Best of 5",
    },
    {
        id: 2,
        title: "Major Tournament Semi-Finals",
        game: "CS:GO",
        team1: { name: "FaZe Clan", logo: "🔥" },
        team2: { name: "Astralis", logo: "⭐" },
        viewers: "89.2K",
        status: "LIVE",
        thumbnail:
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=450&fit=crop",
        timeLeft: "Map 3/3",
    },
    {
        id: 3,
        title: "Valorant Champions Tour",
        game: "Valorant",
        team1: { name: "Sentinels", logo: "🛡️" },
        team2: { name: "100 Thieves", logo: "💎" },
        viewers: "67.4K",
        status: "UPCOMING",
        thumbnail:
            "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=800&h=450&fit=crop",
        timeLeft: "Starts in 2h",
    },
];

const liveStreams = [
    {
        id: 1,
        title: "EU Masters Spring Split Finals",
        game: "League of Legends",
        streamer: "RiotGames",
        viewers: "45.2K",
        thumbnail:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop",
        category: "Tournament",
        language: "EN",
        duration: "3h 24m",
    },
    {
        id: 2,
        title: "IEM Katowice Highlights",
        game: "CS:GO",
        streamer: "ESL_CSGO",
        viewers: "32.1K",
        thumbnail:
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=225&fit=crop",
        category: "Professional",
        language: "EN",
        duration: "2h 15m",
    },
    {
        id: 3,
        title: "Valorant Champions Tour",
        game: "Valorant",
        streamer: "ValorantEsports",
        viewers: "28.7K",
        thumbnail:
            "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=225&fit=crop",
        category: "Championship",
        language: "EN",
        duration: "1h 45m",
    },
    {
        id: 4,
        title: "Overwatch League Grand Finals",
        game: "Overwatch 2",
        streamer: "OverwatchLeague",
        viewers: "19.4K",
        thumbnail:
            "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=225&fit=crop",
        category: "League",
        language: "EN",
        duration: "4h 12m",
    },
    {
        id: 5,
        title: "Dota 2 The International",
        game: "Dota 2",
        streamer: "Dota2TI",
        viewers: "67.8K",
        thumbnail:
            "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=400&h=225&fit=crop",
        category: "Major",
        language: "EN",
        duration: "5h 33m",
    },
    {
        id: 6,
        title: "Rocket League Championship",
        game: "Rocket League",
        streamer: "RocketLeague",
        viewers: "15.3K",
        thumbnail:
            "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=225&fit=crop",
        category: "Championship",
        language: "EN",
        duration: "2h 28m",
    },
];

const topTeams = [
    {
        id: 1,
        name: "SKT T1",
        logo: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=center",
        game: "League of Legends",
        rank: 1,
        region: "Korea",
        winRate: "87%",
        totalWins: "124",
        recentForm: [true, true, true, false, true],
        prize: "$2.4M",
        followers: "1.2M",
        trending: true,
    },
    {
        id: 2,
        name: "FaZe Clan",
        logo: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop&crop=center",
        game: "CS:GO",
        rank: 2,
        region: "Europe",
        winRate: "82%",
        totalWins: "98",
        recentForm: [true, true, false, true, true],
        prize: "$1.8M",
        followers: "890K",
        trending: false,
    },
    {
        id: 3,
        name: "Sentinels",
        logo: "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=100&h=100&fit=crop&crop=center",
        game: "Valorant",
        rank: 3,
        region: "North America",
        winRate: "79%",
        totalWins: "87",
        recentForm: [true, false, true, true, true],
        prize: "$1.5M",
        followers: "756K",
        trending: true,
    },
    {
        id: 4,
        name: "G2 Esports",
        logo: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=100&h=100&fit=crop&crop=center",
        game: "League of Legends",
        rank: 4,
        region: "Europe",
        winRate: "76%",
        totalWins: "102",
        recentForm: [false, true, true, true, false],
        prize: "$1.9M",
        followers: "934K",
        trending: false,
    },
    {
        id: 5,
        name: "Team Liquid",
        logo: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100&h=100&fit=crop&crop=center",
        game: "Dota 2",
        rank: 5,
        region: "North America",
        winRate: "74%",
        totalWins: "79",
        recentForm: [true, true, false, false, true],
        prize: "$2.1M",
        followers: "823K",
        trending: true,
    },
    {
        id: 6,
        name: "Cloud9",
        logo: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=100&h=100&fit=crop&crop=center",
        game: "CS:GO",
        rank: 6,
        region: "North America",
        winRate: "71%",
        totalWins: "65",
        recentForm: [true, false, true, false, true],
        prize: "$1.3M",
        followers: "612K",
        trending: false,
    },
];

const upcomingTournaments = [
    {
        id: 1,
        name: "World Championship 2024",
        game: "League of Legends",
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        location: "Seoul, South Korea",
        prizePool: "$2,225,000",
        teams: 24,
        format: "Double Elimination",
        organizer: "Riot Games",
        thumbnail:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=200&fit=crop",
        status: "Registration Open",
        featured: true,
    },
    {
        id: 2,
        name: "IEM Katowice 2024",
        game: "CS:GO",
        startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        location: "Katowice, Poland",
        prizePool: "$1,000,000",
        teams: 16,
        format: "Single Elimination",
        organizer: "ESL Gaming",
        thumbnail:
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=200&fit=crop",
        status: "Coming Soon",
        featured: false,
    },
    {
        id: 3,
        name: "VCT Champions",
        game: "Valorant",
        startDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
        location: "Los Angeles, USA",
        prizePool: "$1,500,000",
        teams: 16,
        format: "Double Elimination",
        organizer: "Riot Games",
        thumbnail:
            "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=200&fit=crop",
        status: "Qualifiers",
        featured: true,
    },
    {
        id: 4,
        name: "The International 2024",
        game: "Dota 2",
        startDate: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000),
        location: "Singapore",
        prizePool: "$15,000,000",
        teams: 20,
        format: "Swiss + Playoffs",
        organizer: "Valve Corporation",
        thumbnail:
            "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=400&h=200&fit=crop",
        status: "TBD",
        featured: true,
    },
];

const newsArticles = [
    {
        id: 1,
        title: "SKT T1 Dominates World Championship Qualifiers",
        excerpt:
            "The Korean powerhouse showcases exceptional teamwork and strategy in their latest victory against G2 Esports.",
        author: "Sarah Chen",
        publishedAt: "2 hours ago",
        readTime: "3 min read",
        thumbnail:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop",
        category: "League of Legends",
        trending: true,
        views: "12.5K",
        comments: 243,
    },
    {
        id: 2,
        title: "New Meta Changes Shake Up CS:GO Competitive Scene",
        excerpt:
            "Professional teams adapt to recent weapon balancing updates that have significantly impacted tournament strategies.",
        author: "Marcus Rodriguez",
        publishedAt: "4 hours ago",
        readTime: "5 min read",
        thumbnail:
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=250&fit=crop",
        category: "CS:GO",
        trending: false,
        views: "8.7K",
        comments: 156,
    },
    {
        id: 3,
        title: "Valorant Champions Tour 2024 Format Revealed",
        excerpt:
            "Riot Games announces exciting changes to the tournament structure with increased prize pools and regional representation.",
        author: "Alex Thompson",
        publishedAt: "6 hours ago",
        readTime: "4 min read",
        thumbnail:
            "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=250&fit=crop",
        category: "Valorant",
        trending: true,
        views: "15.2K",
        comments: 387,
    },
];

const highlights = [
    {
        id: 1,
        title: "INSANE 1v5 Clutch in Grand Finals",
        game: "CS:GO",
        player: "s1mple",
        team: "NAVI",
        duration: "2:34",
        views: "1.2M",
        thumbnail:
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=200&fit=crop",
        trending: true,
    },
    {
        id: 2,
        title: "Faker's Legendary Outplay Montage",
        game: "League of Legends",
        player: "Faker",
        team: "SKT T1",
        duration: "4:12",
        views: "856K",
        thumbnail:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=200&fit=crop",
        trending: false,
    },
    {
        id: 3,
        title: "Perfect Breach Ultimate Combo",
        game: "Valorant",
        player: "TenZ",
        team: "Sentinels",
        duration: "1:47",
        views: "623K",
        thumbnail:
            "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=300&h=200&fit=crop",
        trending: true,
    },
    {
        id: 4,
        title: "Pro Genji Gameplay Breakdown",
        game: "Overwatch 2",
        player: "Profit",
        team: "Seoul Dynasty",
        duration: "3:28",
        views: "445K",
        thumbnail:
            "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=300&h=200&fit=crop",
        trending: false,
    },
];

// Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("open");
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
        if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
            mobileMenu.classList.remove("open");
        }
    });

    // Close menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll(".mobile-link");
    mobileLinks.forEach((link) => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("open");
        });
    });
}

// Hero Section Carousel
let currentStreamIndex = 0;
const heroBackground = document.getElementById("heroBackground");
const heroStatus = document.getElementById("heroStatus");
const heroGame = document.getElementById("heroGame");
const heroTitle = document.getElementById("heroTitle");
const team1 = document.getElementById("team1");
const team2 = document.getElementById("team2");
const heroViewers = document.getElementById("heroViewers");
const heroTime = document.getElementById("heroTime");
const featuredStreamsContainer = document.getElementById("featuredStreams");
const heroIndicators = document.getElementById("heroIndicators");

function updateHero(index) {
    const stream = featuredStreams[index];
    if (!stream) return;

    if (heroBackground) {
        heroBackground.style.backgroundImage = `url(${stream.thumbnail})`;
    }
    if (heroStatus) {
        heroStatus.textContent = stream.status;
        heroStatus.className =
            stream.status === "LIVE" ? "badge live-badge" : "badge";
    }
    if (heroGame) heroGame.textContent = stream.game;
    if (heroTitle) heroTitle.textContent = stream.title;
    if (team1) team1.textContent = stream.team1.name;
    if (team2) team2.textContent = stream.team2.name;
    if (heroViewers) heroViewers.textContent = stream.viewers;
    if (heroTime) heroTime.textContent = stream.timeLeft;

    // Update indicators
    if (heroIndicators) {
        const indicators = heroIndicators.querySelectorAll(".hero-indicator");
        indicators.forEach((indicator, i) => {
            indicator.classList.toggle("active", i === index);
        });
    }
}

function renderFeaturedStreams() {
    if (!featuredStreamsContainer) return;

    featuredStreamsContainer.innerHTML = featuredStreams
        .map(
            (stream, index) => `
    <div class="featured-stream-card ${index === currentStreamIndex ? "active" : ""
                }" data-index="${index}">
      <div class="featured-stream-thumb">
        <img src="${stream.thumbnail}" alt="${stream.title}">
        ${stream.status === "LIVE"
                    ? '<span class="badge live-badge" style="position: absolute; top: 0.25rem; left: 0.25rem; font-size: 0.625rem;">LIVE</span>'
                    : ""
                }
      </div>
      <div class="featured-stream-info">
        <div class="featured-stream-title">${stream.title}</div>
        <div class="featured-stream-meta">${stream.team1.name} vs ${stream.team2.name
                }</div>
        <div class="featured-stream-meta">👁️ ${stream.viewers} • ${stream.timeLeft
                }</div>
      </div>
    </div>
  `
        )
        .join("");

    // Add click handlers
    const cards = featuredStreamsContainer.querySelectorAll(
        ".featured-stream-card"
    );
    cards.forEach((card, index) => {
        card.addEventListener("click", () => {
            currentStreamIndex = index;
            updateHero(index);
            renderFeaturedStreams();
        });
    });
}

function renderHeroIndicators() {
    if (!heroIndicators) return;

    heroIndicators.innerHTML = featuredStreams
        .map(
            (_, index) => `
    <button class="hero-indicator ${index === currentStreamIndex ? "active" : ""
                }" data-index="${index}"></button>
  `
        )
        .join("");

    const indicators = heroIndicators.querySelectorAll(".hero-indicator");
    indicators.forEach((indicator, index) => {
        indicator.addEventListener("click", () => {
            currentStreamIndex = index;
            updateHero(index);
            renderFeaturedStreams();
            renderHeroIndicators();
        });
    });
}

// Auto-rotate hero
setInterval(() => {
    currentStreamIndex = (currentStreamIndex + 1) % featuredStreams.length;
    updateHero(currentStreamIndex);
    renderFeaturedStreams();
    renderHeroIndicators();
}, 5000);

// Initialize hero
updateHero(0);
renderFeaturedStreams();
renderHeroIndicators();

// Render Live Streams
function renderLiveStreams() {
    const container = document.getElementById("streamsGrid");
    if (!container) return;

    container.innerHTML = liveStreams
        .map(
            (stream) => `
    <div class="stream-card">
      <div class="stream-thumb">
        <img src="${stream.thumbnail}" alt="${stream.title}">
        <div class="stream-badges">
          <span class="badge live-badge">● LIVE</span>
          <span class="badge" style="background: rgba(0,0,0,0.7); color: white;">👁️ ${stream.viewers}</span>
        </div>
        <div class="stream-overlay">
          <button class="btn btn-primary stream-play-btn">▶ Watch</button>
        </div>
        <div style="position: absolute; bottom: 0.75rem; right: 0.75rem;">
          <span class="badge" style="background: rgba(0,0,0,0.7); color: white;">${stream.duration}</span>
        </div>
      </div>
      <div class="stream-content">
        <div class="stream-meta">
          <span class="badge game-badge">${stream.game}</span>
          <span class="badge" style="background: hsl(var(--primary) / 0.2); color: hsl(var(--primary));">${stream.category}</span>
        </div>
        <h3 class="stream-title">${stream.title}</h3>
        <div class="stream-info">
          <span>👥 ${stream.streamer}</span>
          <span>● ${stream.language}</span>
        </div>
      </div>
    </div>
  `
        )
        .join("");
}

// Render Teams
function getRankClass(rank) {
    if (rank === 1) return "gold";
    if (rank === 2) return "silver";
    if (rank === 3) return "bronze";
    return "";
}

function renderTeams() {
    const container = document.getElementById("teamsGrid");
    if (!container) return;

    container.innerHTML = topTeams
        .map(
            (team) => `
    <div class="team-card">
      <div class="team-card-header">
        <div class="team-logo-wrapper">
          <div class="team-logo">
            <img src="${team.logo}" alt="${team.name}">
            <div class="team-rank ${getRankClass(team.rank)}">#${team.rank
                }</div>
          </div>
          <div>
            <h3 class="team-name">${team.name}</h3>
            <div class="team-region">📍 ${team.region}</div>
          </div>
        </div>
        ${team.trending
                    ? '<span class="badge" style="background: hsl(var(--accent) / 0.2); color: hsl(var(--accent));">📈 Trending</span>'
                    : ""
                }
      </div>
      <span class="badge game-badge" style="margin-bottom: 1rem; display: inline-block;">${team.game
                }</span>
      <div class="team-stats">
        <div class="team-stat">
          <span class="team-stat-label">Win Rate</span>
          <span style="font-weight: 600; color: #22c55e;">${team.winRate}</span>
        </div>
        <div class="team-stat">
          <span class="team-stat-label">Total Wins</span>
          <span style="font-weight: 600;">${team.totalWins}</span>
        </div>
        <div class="team-stat">
          <span class="team-stat-label">Prize Money</span>
          <span style="font-weight: 600; color: hsl(var(--primary));">${team.prize
                }</span>
        </div>
      </div>
      <div class="team-form">
        <span class="team-form-label">Recent Form</span>
        <div class="team-form-badges">
          ${team.recentForm
                    .map(
                        (win) => `
            <div class="form-badge ${win ? "win" : "loss"}">${win ? "W" : "L"
                            }</div>
          `
                    )
                    .join("")}
        </div>
      </div>
      <div class="team-card-footer">
        <div class="team-followers">👥 ${team.followers} followers</div>
        <button class="btn btn-outline btn-sm">⭐ Follow</button>
      </div>
    </div>
  `
        )
        .join("");
}

// Render Tournaments
function formatCountdown(date) {
    const now = new Date().getTime();
    const distance = date.getTime() - now;

    if (distance < 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
    };
}

function renderCountdown(container, targetDate) {
    const update = () => {
        const time = formatCountdown(targetDate);
        if (container) {
            container.innerHTML = `
        <div class="countdown-item">
          <div class="countdown-value">${time.days}</div>
          <div class="countdown-label">Days</div>
        </div>
        <div class="countdown-item">
          <div class="countdown-value">${time.hours}</div>
          <div class="countdown-label">Hours</div>
        </div>
        <div class="countdown-item">
          <div class="countdown-value">${time.minutes}</div>
          <div class="countdown-label">Min</div>
        </div>
        <div class="countdown-item">
          <div class="countdown-value">${time.seconds}</div>
          <div class="countdown-label">Sec</div>
        </div>
      `;
        }
    };
    update();
    setInterval(update, 1000);
}

function renderTournaments() {
    const featuredContainer = document.getElementById("featuredTournament");
    const gridContainer = document.getElementById("tournamentsGrid");

    const featured = upcomingTournaments.find((t) => t.featured);
    if (featured && featuredContainer) {
        const countdownId = `countdown-${featured.id}`;
        featuredContainer.innerHTML = `
      <div class="featured-tournament-card">
        <div class="featured-tournament-content">
          <div class="featured-tournament-image">
            <img src="${featured.thumbnail}" alt="${featured.name}">
            <div style="position: absolute; top: 1rem; left: 1rem;">
              <span class="badge" style="background: hsl(var(--accent));">Featured</span>
            </div>
            <div style="position: absolute; bottom: 1rem; left: 1rem; right: 1rem;">
              <h3 style="font-family: 'Orbitron', monospace; font-size: 1.5rem; font-weight: 700; color: white; margin-bottom: 0.5rem;">${featured.name}</h3>
              <span class="badge game-badge" style="color: white; border-color: rgba(255,255,255,0.5);">${featured.game}</span>
            </div>
          </div>
          <div class="featured-tournament-info">
            <div>
              <div class="tournament-details">
                <h4 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1rem;">Tournament Details</h4>
                <div class="tournament-detail">📍 ${featured.location}</div>
                <div class="tournament-detail">💰 Prize Pool: ${featured.prizePool}</div>
                <div class="tournament-detail">👥 ${featured.teams} Teams</div>
                <div class="tournament-detail">🏆 ${featured.format}</div>
              </div>
              <div>
                <h4 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1rem;">Starts In</h4>
                <div class="countdown" id="${countdownId}"></div>
              </div>
            </div>
            <div style="display: flex; gap: 0.75rem;">
              <button class="btn btn-primary" style="flex: 1;">🔔 Set Reminder</button>
              <button class="btn btn-outline" style="flex: 1;">📅 View Schedule</button>
            </div>
          </div>
        </div>
      </div>
    `;
        setTimeout(() => {
            const countdownEl = document.getElementById(countdownId);
            if (countdownEl) {
                renderCountdown(countdownEl, featured.startDate);
            }
        }, 100);
    }

    const others = upcomingTournaments.filter(
        (t) => !t.featured || t.id !== featured.id
    );
    if (gridContainer) {
        gridContainer.innerHTML = others
            .map((tournament) => {
                const daysLeft = Math.floor(
                    (tournament.startDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
                );
                return `
        <div class="tournament-card">
          <div class="tournament-thumb">
            <img src="${tournament.thumbnail}" alt="${tournament.name}">
            <div style="position: absolute; top: 0.75rem; left: 0.75rem;">
              <span class="badge" style="background: rgba(0,0,0,0.7); color: white;">${tournament.status}</span>
            </div>
            <div style="position: absolute; bottom: 0.75rem; left: 0.75rem; right: 0.75rem;">
              <h3 style="font-weight: 700; color: white; margin-bottom: 0.25rem; line-clamp: 2; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${tournament.name}</h3>
              <span class="badge game-badge" style="color: white; border-color: rgba(255,255,255,0.5); font-size: 0.75rem;">${tournament.game}</span>
            </div>
          </div>
          <div class="tournament-card-content">
            <div class="tournament-card-meta">
              <div class="tournament-card-meta-item">📍 ${tournament.location}</div>
              <div class="tournament-card-meta-item">💰 ${tournament.prizePool}</div>
              <div class="tournament-card-meta-item">👥 ${tournament.teams} Teams</div>
            </div>
            <div style="margin-bottom: 1rem;">
              <div style="font-size: 0.75rem; color: hsl(var(--muted-foreground)); margin-bottom: 0.5rem;">Starts in:</div>
              <div style="display: inline-block; background: hsl(var(--primary) / 0.1); border-radius: var(--radius); padding: 0.25rem 0.5rem; font-size: 0.75rem;">
                <span style="font-weight: 700; color: hsl(var(--primary));">${daysLeft}</span>
                <span style="color: hsl(var(--muted-foreground)); margin-left: 0.25rem;">days</span>
              </div>
            </div>
            <div class="tournament-actions">
              <button class="btn btn-outline btn-sm" style="flex: 1; font-size: 0.75rem;">🔔 Remind</button>
              <button class="btn btn-outline btn-sm" style="flex: 1; font-size: 0.75rem;">Details</button>
            </div>
          </div>
        </div>
      `;
            })
            .join("");
    }
}

// Render News
function renderNews() {
    const articlesContainer = document.getElementById("newsArticles");
    const highlightsContainer = document.getElementById("highlightsList");

    if (articlesContainer) {
        articlesContainer.innerHTML = newsArticles
            .map(
                (article, index) => `
      <div class="news-article ${index === 0 ? "featured" : ""}">
        <div class="news-article-content">
          <div class="news-article-image">
            <img src="${article.thumbnail}" alt="${article.title}">
            <div class="news-article-badges">
              <span class="badge game-badge" style="color: white; border-color: rgba(255,255,255,0.5);">${article.category
                    }</span>
              ${article.trending
                        ? '<span class="badge" style="background: hsl(var(--accent));">📈 Trending</span>'
                        : ""
                    }
            </div>
          </div>
          <div class="news-article-body">
            <h3 class="news-article-title">${article.title}</h3>
            <p class="news-article-excerpt">${article.excerpt}</p>
            <div class="news-article-meta">
              <div style="display: flex; align-items: center; gap: 1rem;">
                <span>By ${article.author}</span>
                <span style="display: flex; align-items: center; gap: 0.25rem;">⏱️ ${article.readTime
                    }</span>
              </div>
              <span>${article.publishedAt}</span>
            </div>
            <div class="news-article-stats">
              <div class="news-article-stats-left">
                <span>👁️ ${article.views}</span>
                <span>💬 ${article.comments}</span>
              </div>
              <button class="btn btn-outline btn-sm">📤 Share</button>
            </div>
          </div>
        </div>
      </div>
    `
            )
            .join("");
    }

    if (highlightsContainer) {
        highlightsContainer.innerHTML = highlights
            .map(
                (highlight) => `
      <div class="highlight-card">
        <div class="highlight-thumb">
          <img src="${highlight.thumbnail}" alt="${highlight.title}">
          <div style="position: absolute; inset: 0; background: rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <span style="color: white; font-size: 1rem;">▶</span>
          </div>
          <div style="position: absolute; bottom: 0.25rem; right: 0.25rem;">
            <span class="badge" style="background: rgba(0,0,0,0.7); color: white; font-size: 0.625rem;">${highlight.duration
                    }</span>
          </div>
          ${highlight.trending
                        ? '<div style="position: absolute; top: 0.25rem; left: 0.25rem;"><span class="badge live-badge" style="font-size: 0.625rem; padding: 0.125rem 0.25rem;">HOT</span></div>'
                        : ""
                    }
        </div>
        <div class="highlight-info">
          <h4 class="highlight-title">${highlight.title}</h4>
          <div class="highlight-meta">
            <span style="font-weight: 500;">${highlight.player}</span>
            <span>•</span>
            <span>${highlight.team}</span>
          </div>
          <div class="highlight-footer">
            <span class="badge game-badge" style="font-size: 0.75rem;">${highlight.game
                    }</span>
            <span style="display: flex; align-items: center; gap: 0.25rem;">👁️ ${highlight.views
                    }</span>
          </div>
        </div>
      </div>
    `
            )
            .join("");
    }
}

// Initialize all renders
document.addEventListener("DOMContentLoaded", () => {
    renderLiveStreams();
    renderTeams();
    renderTournaments();
    renderNews();
});
