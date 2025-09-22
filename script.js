let selectedOperator = '+';

// Handle operator selection
document.querySelectorAll('.operator-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class from all buttons
        document.querySelectorAll('.operator-btn').forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        this.classList.add('active');
        // Set selected operator
        selectedOperator = this.dataset.operator;
        
        // Check if inputs are empty
        const angka1 = document.getElementById('angka1').value.trim();
        const angka2 = document.getElementById('angka2').value.trim();
        
        if (angka1 === '' && angka2 === '') {
            // Show error message if both inputs are empty
            showErrorMessage();
        } else {
            // Calculate result if at least one input has value
            calculateResult();
        }
    });
});

// Set default active operator
document.querySelector('[data-operator="+"]').classList.add('active');

// Handle Enter key press
document.getElementById('angka1').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('angka2').focus();
    }
});

document.getElementById('angka2').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculateResult();
    }
});

function showErrorMessage() {
    const hasilElement = document.getElementById('hasil');
    const errorContainer = document.getElementById('error-container');
    
    // Hide error container
    errorContainer.classList.remove('show');
    
    // Add error styling to result value
    hasilElement.classList.add('error');
    // Show error message in result table
    hasilElement.textContent = 'Input tidak valid. Harap masukkan angka yang benar.';
}

function extractNumber(value) {
    // Extract numbers from the string, including decimal points and negative signs
    const match = value.match(/-?\d+\.?\d*/);
    return match ? parseFloat(match[0]) : NaN;
}

function calculateResult() {
    const angka1 = document.getElementById('angka1').value;
    const angka2 = document.getElementById('angka2').value;
    const hasilElement = document.getElementById('hasil');
    const errorContainer = document.getElementById('error-container');
    
    // Hide error message
    errorContainer.classList.remove('show');
    // Remove error styling from result value
    hasilElement.classList.remove('error');
    
    // Validate inputs - check if inputs are empty
    if (angka1.trim() === '' && angka2.trim() === '') {
        // Reset to 0 if both inputs are empty
        hasilElement.textContent = '0';
        return;
    }
    
    // Extract numbers from inputs
    const num1 = extractNumber(angka1);
    const num2 = extractNumber(angka2);
    
    // Check if inputs contain valid numbers
    if (isNaN(num1) || isNaN(num2)) {
        // Add error styling to result value
        hasilElement.classList.add('error');
        // Show error message in result table
        hasilElement.textContent = 'Input tidak valid. Harap masukkan angka yang benar.';
        return;
    }
    
    let hasil;
    
    try {
        switch(selectedOperator) {
            case '+':
                hasil = num1 + num2;
                break;
            case '-':
                hasil = num1 - num2;
                break;
            case '*':
                hasil = num1 * num2;
                break;
            case '/':
                if (num2 === 0) {
                    throw new Error('Tidak bisa membagi dengan nol!');
                }
                hasil = num1 / num2;
                break;
            default:
                throw new Error('Operator tidak valid!');
        }
        
        // Format hasil
        if (Number.isInteger(hasil)) {
            hasilElement.textContent = hasil;
        } else {
            hasilElement.textContent = hasil.toFixed(2);
        }
        
        // Add animation only for valid results
        hasilElement.style.transform = 'scale(1.1)';
        setTimeout(() => {
            hasilElement.style.transform = 'scale(1)';
        }, 200);
        
    } catch (error) {
        // Add error styling to result value
        hasilElement.classList.add('error');
        // Show error message in result table
        hasilElement.textContent = 'Input tidak valid. Harap masukkan angka yang benar.';
    }
}

// Auto-calculate when inputs change
document.getElementById('angka1').addEventListener('input', calculateResult);
document.getElementById('angka2').addEventListener('input', calculateResult);