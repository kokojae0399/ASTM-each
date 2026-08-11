function searchStandard() {
    const query = document.getElementById('searchInput').value;
    const results = document.getElementById('searchResults');
    // 실제 서버 연동 시 API 호출 부분
    results.innerHTML = `<div class="result-item"><strong>${query}</strong> 규격 정보를 조회 중입니다...</div>`;
}

function sendMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const userText = chatInput.value;
    
    if(!userText) return;

    chatMessages.innerHTML += `<div class="message user">${userText}</div>`;
    chatInput.value = '';

    // 자동응답 시뮬레이션
    setTimeout(() => {
        chatMessages.innerHTML += `<div class="message bot">질문하신 "${userText}"에 대한 ASTM 데이터를 분석 중입니다. 상세 규격 확인이 필요하시면 관리자에게 문의바랍니다.</div>`;
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

// 스크롤 시 탭 활성화 효과
window.addEventListener('scroll', () => {
    document.querySelectorAll('section').forEach(sec => {
        if(window.scrollY >= sec.offsetTop - 200) {
            document.querySelectorAll('.bookmark-tab').forEach(tab => {
                tab.classList.remove('active');
                if(tab.getAttribute('href') === '#' + sec.id) tab.classList.add('active');
            });
        }
    });
});
