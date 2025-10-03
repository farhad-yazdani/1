document.addEventListener('DOMContentLoaded', () => {
    const mainContainer = document.getElementById('main-container');
    const cardsGrid = document.getElementById('cards-grid');
    const allCards = document.querySelectorAll('.card');
    const header = document.querySelector('header');
    const introSection = document.getElementById('intro-section');

    const renderView = () => {
        // First, reset to gallery view
        document.body.classList.add('gallery-view');
        header.style.display = 'block';
        introSection.style.display = 'block';

        allCards.forEach(card => {
            card.style.display = 'flex';
            card.style.cursor = 'pointer';
        });
        cardsGrid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';

        const existingBackButton = mainContainer.querySelector('.back-button');
        if (existingBackButton) {
            existingBackButton.remove();
        }

        // Check for a specific card hash
        const hash = window.location.hash.substring(1);
        const targetCard = hash ? document.getElementById(hash) : null;

        if (targetCard) {
            // Switch to single card view
            document.body.classList.remove('gallery-view');
            header.style.display = 'none';
            introSection.style.display = 'none';

            allCards.forEach(card => {
                if (card.id !== hash) {
                    card.style.display = 'none';
                } else {
                    card.style.cursor = 'default';
                }
            });

            cardsGrid.className = 'grid grid-cols-1 gap-6';
            
            const backButton = document.createElement('a');
            backButton.href = window.location.pathname; 
            backButton.className = 'back-button inline-flex items-center mb-6 bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors';
            backButton.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor" style="transform: scaleX(-1);">
                  <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
                </svg>
                بازگشت به گالری
            `;
            mainContainer.insertBefore(backButton, introSection);
            
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const handleShare = (e) => {
        const shareButton = e.target.closest('.share-btn');
        if (!shareButton) return;

        e.stopPropagation();

        const card = shareButton.closest('.card');
        const platform = shareButton.dataset.platform;
        
        const shareUrl = card.dataset.qrUrl; // Use the direct QR code URL
        const cardTitle = card.dataset.title;
        const cardArtist = card.dataset.artist;

        const shareText = `اثر «${cardTitle}» از هنرمند «${cardArtist}» را در نمایشگاه دیو نو و دیو کهن ببینید:`;
        
        const encodedUrl = encodeURIComponent(shareUrl);
        const encodedText = encodeURIComponent(shareText);

        let finalUrl;

        switch (platform) {
            case 'twitter':
                finalUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`;
                window.open(finalUrl, '_blank');
                break;
            case 'telegram':
                finalUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
                window.open(finalUrl, '_blank');
                break;
            case 'whatsapp':
                finalUrl = `https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`;
                window.open(finalUrl, '_blank');
                break;
            case 'copy':
                navigator.clipboard.writeText(shareUrl).then(() => {
                    const originalContent = shareButton.innerHTML;
                    shareButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>`;
                    shareButton.disabled = true;
                    setTimeout(() => {
                        shareButton.innerHTML = originalContent;
                        shareButton.disabled = false;
                    }, 2000);
                }).catch(err => {
                    alert('خطا در کپی کردن لینک');
                });
                break;
        }
    };

    cardsGrid.addEventListener('click', handleShare);

    allCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('a, button')) return;
            if (document.body.classList.contains('gallery-view')) {
                 window.location.hash = card.id;
            }
        });
    });

    window.addEventListener('hashchange', renderView);
    
    renderView();
});
