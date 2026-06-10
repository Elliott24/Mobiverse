// ၁။ Cart အတွက် လိုအပ်သော Element များကို လှမ်းယူခြင်း
// (id အစား class ကို ပြောင်းလဲဖမ်းယူရန် querySelectorAll သုံးပါသည်)
const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
const cartCount = document.getElementById('cart-count');

let currentCount = 0;

// ပစ္စည်းခလုတ်အားလုံးကို ပတ်ဖတ်ပြီး စောင့်ကြည့်စစ်ဆေးခြင်း
addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        currentCount++; // ၁ တိုးမယ်
        cartCount.textContent = currentCount; // HTML ရဲ့ 🛒 Cart ဘေးမှာ အရေအတွက် သွားပြောင်းမယ်
        
        // စိတ်လှုပ်ရှားစရာ ကောင်းအောင် ခလုတ်နှိပ်ပြီးကြောင်း Alert လေး ပြပေးခြင်း (ဖြုတ်ချင်ရင် ဖြုတ်နိုင်ပါတယ်)
        alert("Successfully added to cart! Total items: " + currentCount);
    });
});


// ၂။ Dark Mode အတွက် Functionality (မင်းရဲ့ b.css ထဲက body.dark-theme ကို အလုပ်လုပ်စေရန်)
const darkModeToggle = document.getElementById('dark-mode-toggle');

darkModeToggle.addEventListener('click', () => {
    // body tag ထဲကို dark-theme ဆိုတဲ့ class တစ်လှည့်စီ ထည့်/ဖယ် လုပ်ပေးခြင်း
    document.body.classList.toggle('dark-theme');
    
    // ခလုတ်ပေါ်က စာသားကို လိုက်ပြောင်းပေးခြင်း
    if (document.body.classList.contains('dark-theme')) {
        darkModeToggle.textContent = "Light Mode";
    } else {
        darkModeToggle.textContent = "Dark Mode";
    }
});