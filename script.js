// 1. تعريف الثوابت: ربط عناصر HTML بـ JavaScript
const kilometersInput = document.getElementById('kilometersInput');
const convertButton = document.getElementById('convertButton');
const clearButton = document.getElementById('clearButton');
const resultDisplay = document.getElementById('resultDisplay');

// 2. معامل التحويل
const CONVERSION_FACTOR = 0.621371; // 1 كيلومتر = 0.621371 ميل

// 3. دالة التحويل الرئيسية
function convertToMiles() {
    const kmValue = parseFloat(kilometersInput.value);

    // معالجة الأخطاء (Error Handling)
    if (isNaN(kmValue) || kmValue === 0 || kmValue < 0) {
        resultDisplay.textContent = 'الرجاء إدخال قيمة رقمية صحيحة موجبة.';
        resultDisplay.style.color = 'red'; 
        return; 
    }

    // عملية التحويل
    const miles = kmValue * CONVERSION_FACTOR;

    // 4. عرض النتيجة
    resultDisplay.textContent = `${kmValue.toLocaleString()} كيلومتر تساوي ${miles.toFixed(4).toLocaleString()} ميل.`;
    resultDisplay.style.color = 'green'; 
}

// 5. دالة المسح
function clearValues() {
    kilometersInput.value = '';
    resultDisplay.textContent = '...';
    resultDisplay.style.color = 'black';
}

// 6. ربط الأحداث (Event Listeners) بالأزرار
convertButton.addEventListener('click', convertToMiles);
clearButton.addEventListener('click', clearValues);