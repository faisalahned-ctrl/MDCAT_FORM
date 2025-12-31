document.getElementById('mdcatForm').addEventListener('submit', function(e){
    e.preventDefault();

    const name = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const packageSelected = document.getElementById('package').value;
    let code = document.getElementById('discountCode').value.trim();

    let price = 8500;
    if(code === "MM-FAI-26") price = 6500;

    alert(`Thank you ${name}!\nBundle: ${packageSelected}\nPayable: PKR ${price}\nWe will contact you on WhatsApp soon.`);

    document.getElementById('mdcatForm').reset();
});
