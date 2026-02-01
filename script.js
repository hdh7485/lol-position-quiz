const questions = [
    {
        question: "게임 시작 전, 당신의 마음가짐은?",
        options: [
            { text: "혼자서 상대방을 압도하겠다", scores: { top: 3, mid: 2 } },
            { text: "팀원들을 도와 승리를 만들겠다", scores: { support: 3, jungle: 2 } }
        ]
    },
    {
        question: "팀파이트가 터졌을 때 당신은?",
        options: [
            { text: "앞에서 탱킹하며 딜을 받는다", scores: { top: 3, support: 1 } },
            { text: "뒤에서 안전하게 딜을 넣는다", scores: { adc: 3, mid: 2 } }
        ]
    },
    {
        question: "라인전에서 당신이 중요하게 생각하는 것은?",
        options: [
            { text: "CS를 완벽하게 먹으며 성장한다", scores: { adc: 3, mid: 2 } },
            { text: "상대방을 압박하고 킬을 노린다", scores: { mid: 3, top: 2 } }
        ]
    },
    {
        question: "맵을 보는 당신의 시야는?",
        options: [
            { text: "내 라인에 집중한다", scores: { top: 3, adc: 2 } },
            { text: "전체 맵을 계속 확인한다", scores: { jungle: 3, support: 2 } }
        ]
    },
    {
        question: "아군이 갱킹 당하고 있다면?",
        options: [
            { text: "즉시 달려가서 돕는다", scores: { jungle: 3, support: 2 } },
            { text: "상황을 보고 판단한다", scores: { mid: 3, top: 2 } }
        ]
    },
    {
        question: "오브젝트 싸움에서 당신의 역할은?",
        options: [
            { text: "정면에서 이니시에이팅한다", scores: { top: 3, jungle: 2 } },
            { text: "측면에서 기회를 노린다", scores: { mid: 3, adc: 1 } }
        ]
    },
    {
        question: "게임이 어려워졌을 때?",
        options: [
            { text: "안전하게 파밍하며 후반을 준비한다", scores: { adc: 3, top: 2 } },
            { text: "적극적으로 플레이하여 변수를 만든다", scores: { mid: 3, jungle: 2 } }
        ]
    },
    {
        question: "챔피언을 선택할 때 중요한 것은?",
        options: [
            { text: "1:1 능력과 라인 장악력", scores: { top: 3, mid: 2 } },
            { text: "팀에 필요한 역할", scores: { support: 3, jungle: 2 } }
        ]
    },
    {
        question: "후반 한타에서 당신이 바라는 것은?",
        options: [
            { text: "내가 엄청난 딜을 쏟아붓는다", scores: { adc: 3, mid: 2 } },
            { text: "팀원들이 안전하게 싸울 수 있게 한다", scores: { support: 3, top: 2 } }
        ]
    },
    {
        question: "정글 몬스터/오브젝트에 대한 생각은?",
        options: [
            { text: "내가 직접 챙겨야 안심이 된다", scores: { jungle: 3, mid: 1 } },
            { text: "정글러가 알아서 하겠지", scores: { adc: 3, top: 2 } }
        ]
    },
    {
        question: "와드 설치에 대한 당신의 태도는?",
        options: [
            { text: "적극적으로 시야를 밝힌다", scores: { support: 3, jungle: 2 } },
            { text: "필요할 때만 박는다", scores: { mid: 3, top: 2 } }
        ]
    },
    {
        question: "당신이 선호하는 게임 템포는?",
        options: [
            { text: "초반부터 적극적으로 압박한다", scores: { jungle: 3, mid: 2 } },
            { text: "안정적으로 성장 후 캐리한다", scores: { adc: 3, top: 2 } }
        ]
    }
];

const positions = {
    top: {
        name: "탑",
        english: "Top Lane",
        emoji: "🛡️",
        color: "#8B4513",
        description: "당신은 고독한 탑솔로입니다! 1:1 대결을 즐기고, 혼자서도 강한 플레이를 선호합니다. 팀파이트에서는 탱커나 브루저로 앞라인을 책임지며, 상대를 압박하는 것을 즐깁니다.",
        traits: ["1:1 강함", "독립적", "탱킹", "지구력"],
        champions: "다리우스, 가렌, 잭스, 카밀, 세트, 오른, 쉔, 말파이트"
    },
    jungle: {
        name: "정글",
        english: "Jungle",
        emoji: "🌲",
        color: "#228B22",
        description: "당신은 맵을 장악하는 정글러입니다! 전체 맵을 보며 전략적으로 움직이고, 타이밍을 노려 갱킹으로 승기를 잡습니다. 오브젝트 컨트롤과 비전 게임에 능숙합니다.",
        traits: ["맵 장악", "갱킹", "전략적", "타이밍"],
        champions: "리 신, 그레이브즈, 카직스, 비에고, 렉사이, 자르반 4세, 세주아니, 아무무"
    },
    mid: {
        name: "미드",
        english: "Mid Lane",
        emoji: "⚔️",
        color: "#DC143C",
        description: "당신은 게임의 중심, 미드 라이너입니다! 높은 영향력으로 게임을 캐리하며, 로밍과 라인전 모두 능숙합니다. 기계적 실력과 판단력으로 팀을 승리로 이끕니다.",
        traits: ["캐리력", "로밍", "영향력", "기계적 실력"],
        champions: "아리, 제드, 야스오, 요네, 신드라, 오리아나, 아지르, 카타리나"
    },
    adc: {
        name: "원딜",
        english: "ADC / Bot Lane",
        emoji: "🏹",
        color: "#FFD700",
        description: "당신은 후반 캐리의 핵심, 원딜입니다! 안정적으로 성장하여 후반 팀파이트에서 엄청난 딜량을 뽑아냅니다. 정확한 포지셔닝과 인내심이 당신의 무기입니다.",
        traits: ["DPS", "후반 캐리", "포지셔닝", "성장형"],
        champions: "징크스, 케이틀린, 이즈리얼, 베인, 카이사, 애쉬, 진, 아펠리오스"
    },
    support: {
        name: "서폿",
        english: "Support",
        emoji: "💚",
        color: "#4169E1",
        description: "당신은 팀의 든든한 버팀목, 서폿입니다! 팀원들을 보호하고 비전을 책임지며, 작은 플레이로 큰 승리를 만들어냅니다. 희생정신과 팀플레이가 당신의 자랑입니다.",
        traits: ["팀플레이", "보조", "비전", "희생정신"],
        champions: "쓰레쉬, 블리츠크랭크, 레오나, 룰루, 소나, 세라핀, 브라움, 나미"
    }
};

let currentQuestion = 0;
let scores = {
    top: 0,
    jungle: 0,
    mid: 0,
    adc: 0,
    support: 0
};

function startQuiz() {
    document.getElementById('start-screen').classList.remove('active');
    document.getElementById('quiz-screen').classList.add('active');
    showQuestion();
}

function showQuestion() {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    
    document.getElementById('progress').style.width = progress + '%';
    document.getElementById('question-number').textContent = `질문 ${currentQuestion + 1} / ${questions.length}`;
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option.text;
        button.onclick = () => selectOption(index);
        optionsContainer.appendChild(button);
    });
}

function selectOption(optionIndex) {
    const option = questions[currentQuestion].options[optionIndex];
    
    // Add scores
    for (let position in option.scores) {
        scores[position] += option.scores[position];
    }
    
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById('quiz-screen').classList.remove('active');
    document.getElementById('result-screen').classList.add('active');
    
    // Find position with highest score
    let maxScore = 0;
    let resultPosition = 'mid';
    
    for (let position in scores) {
        if (scores[position] > maxScore) {
            maxScore = scores[position];
            resultPosition = position;
        }
    }
    
    const pos = positions[resultPosition];
    
    document.getElementById('position-badge').textContent = pos.emoji;
    document.getElementById('position-name').textContent = pos.name;
    document.getElementById('position-name').className = 'position-name ' + resultPosition;
    document.getElementById('position-eng').textContent = pos.english;
    document.getElementById('position-description').textContent = pos.description;
    
    // Traits
    const traitsContainer = document.getElementById('position-traits');
    traitsContainer.innerHTML = '';
    pos.traits.forEach(trait => {
        const traitDiv = document.createElement('div');
        traitDiv.className = 'trait';
        traitDiv.textContent = trait;
        traitsContainer.appendChild(traitDiv);
    });
    
    // Champions
    const championsContainer = document.getElementById('recommended-champions');
    championsContainer.innerHTML = `
        <h4>추천 챔피언</h4>
        <p>${pos.champions}</p>
    `;
}

function shareTwitter() {
    const pos = getResultPosition();
    const text = `나의 LOL 메인 포지션은 ${pos.name}! ${pos.emoji}\n\n당신은 어떤 포지션인가요?`;
    const url = window.location.href;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
}

function copyLink() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        alert('링크가 복사되었습니다!');
    });
}

function getResultPosition() {
    let maxScore = 0;
    let resultPosition = 'mid';
    
    for (let position in scores) {
        if (scores[position] > maxScore) {
            maxScore = scores[position];
            resultPosition = position;
        }
    }
    
    return positions[resultPosition];
}

function restartQuiz() {
    currentQuestion = 0;
    scores = {
        top: 0,
        jungle: 0,
        mid: 0,
        adc: 0,
        support: 0
    };
    
    document.getElementById('result-screen').classList.remove('active');
    document.getElementById('start-screen').classList.add('active');
}
