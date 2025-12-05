
function showTab(tab) {
    document.querySelectorAll('.method').forEach(e => e.style.display = "none");
    document.querySelectorAll('.tab').forEach(e => e.classList.remove('active'));
    document.getElementById(tab).style.display = "block";
    event.target.classList.add("active");
}

function payNow() {
    document.getElementById("msg").style.display = "block";
    setTimeout(() => alert("🎉 Payment Completed Successfully!"), 1000);
}
