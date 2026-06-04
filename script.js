const videoInput = document.getElementById('videoInput');
const previewVideo = document.getElementById('previewVideo');
const videoWrapper = document.getElementById('videoWrapper');
const frameColor = document.getElementById('frameColor');
const frameThickness = document.getElementById('frameThickness');

// ১. ভিডিও ফাইল লোড করা
videoInput.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const URLObj = URL.createObjectURL(file);
        previewVideo.src = URLObj;
        
        // ডিফল্ট ফ্রেম অ্যাপ্লাই করা
        updateFrame();
    }
});

// ২. ফ্রেমের সাইজ এবং রঙ পরিবর্তন করার ফাংশন
function updateFrame() {
    const color = frameColor.value;
    const thickness = frameThickness.value;
    
    // CSS-এর border প্রোপার্টি লাইভ পরিবর্তন করা হচ্ছে
    videoWrapper.style.border = `${thickness}px solid ${color}`;
}

// ইনপুটে হাত দিলে যেন সাথে সাথে ফ্রেম বদলায়
frameColor.addEventListener('input', updateFrame);
frameThickness.addEventListener('input', updateFrame);