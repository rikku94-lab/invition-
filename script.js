document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const friendNameInput = document.getElementById('friendName');
    const displayGuestName = document.getElementById('displayGuestName');
    const previewContainer = document.getElementById('previewContainer');
    const downloadBtn = document.getElementById('downloadBtn');
    const invitationCard = document.getElementById('invitationCard');

    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');

    // Generate Button Click Formatter
    generateBtn.addEventListener('click', () => {
        const nameValue = friendNameInput.value.trim();

        if (nameValue === "") {
            alert("Please enter your name to generate the invitation.");
            return;
        }

        // Set the dynamic name
        displayGuestName.textContent = nameValue;

        // Show the preview
        previewContainer.classList.add('show');

        // Scroll to card on mobile
        if (window.innerWidth <= 900) {
            setTimeout(() => {
                previewContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    });

    // Enter Key Support Trigger
    friendNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateBtn.click();
        }
    });

    // Handle Background Music
    musicToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            bgMusic.play().catch(error => {
                console.log("Audio playback failed. The browser may require user interaction first.", error);
            });
        } else {
            bgMusic.pause();
        }
    });

    // Handle Download button to capture image
    downloadBtn.addEventListener('click', () => {
        // Change button state
        const originalText = downloadBtn.innerHTML;
        downloadBtn.innerHTML = "Generating Image...";
        downloadBtn.disabled = true;

        // Use html2canvas to take a snapshot of the card
        html2canvas(invitationCard, {
            scale: 2, // High resolution
            useCORS: true,
            backgroundColor: '#ffffff'
        }).then(canvas => {
            // Create image string
            const image = canvas.toDataURL('image/png', 1.0);

            // Create a temporary link element and click it
            const link = document.createElement('a');
            link.download = `Wedding-Invitation-${displayGuestName.textContent.trim().replace(/\s+/g, '-')}.png`;
            link.href = image;
            link.click();

            // Restore button
            downloadBtn.innerHTML = originalText;
            downloadBtn.disabled = false;
        }).catch(err => {
            console.error("Error generating image:", err);
            alert("Oops! Something went wrong while generating the image.");
            downloadBtn.innerHTML = originalText;
            downloadBtn.disabled = false;
        });
    });
});
