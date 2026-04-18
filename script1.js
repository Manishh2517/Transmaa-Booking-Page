// ================== SAFE LOAD ==================
document.addEventListener("DOMContentLoaded", () => {

    // ================= TRUCK SELECT =================
    const trucks = document.querySelectorAll(".truck");

    trucks.forEach(truck => {
        truck.addEventListener("click", () => {
            trucks.forEach(t => t.classList.remove("active"));
            truck.classList.add("active");
        });
    });


    // ================= CONFIRM BUTTON =================
    const confirmBtn = document.querySelector(".confirm");

    if (confirmBtn) {
        confirmBtn.addEventListener("click", () => {
            const fromInput = document.querySelector("input[placeholder='Load from...']");
            const toInput = document.querySelector("input[placeholder='Unload to...']");

            const from = fromInput ? fromInput.value : "";
            const to = toInput ? toInput.value : "";

            if (from === "" || to === "") {
                alert("⚠️ Please fill both locations!");
            } else {
                alert(`🚚 Pickup Booked!\nFrom: ${from}\nTo: ${to}`);
            }
        });
    }


    // ================= ACCEPT / REJECT =================
    const acceptBtns = document.querySelectorAll(".accept");
    const rejectBtns = document.querySelectorAll(".reject");

    acceptBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            alert("✅ Order Accepted");
        });
    });

    rejectBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            alert("❌ Order Rejected");
        });
    });


    // ================= NAV CLICK =================
    const navItems = document.querySelectorAll(".nav span");

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            alert(`👉 Clicked: ${item.textContent}`);
        });
    });


    // ================= OTP SYSTEM =================
    let generatedOTP = "";

    const sendOtpBtn = document.querySelector(".btn-send-otp");

    if (sendOtpBtn) {
        sendOtpBtn.addEventListener("click", () => {
            const mobileInput = document.querySelector(".mobile-input input");

            if (!mobileInput || mobileInput.value.length < 10) {
                alert("📱 Enter valid mobile number!");
                return;
            }

            // Generate OTP
            generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();

            alert("✅ OTP Sent: " + generatedOTP);
            console.log("Generated OTP:", generatedOTP);
        });
    }


    // ================= OTP INPUT =================
    const otpInputs = document.querySelectorAll(".otp-inputs input");

    otpInputs.forEach((input, index) => {

        // Auto next
        input.addEventListener("input", () => {
            if (input.value.length === 1 && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        // Backspace previous
        input.addEventListener("keydown", (e) => {
            if (e.key === "Backspace" && input.value === "" && index > 0) {
                otpInputs[index - 1].focus();
            }
        });
    });


    // ================= OTP VERIFY =================
    otpInputs.forEach(input => {
        input.addEventListener("keyup", () => {

            let enteredOTP = "";

            otpInputs.forEach(i => {
                enteredOTP += i.value;
            });

            if (enteredOTP.length === 6) {
                if (enteredOTP === generatedOTP) {
                    alert("🎉 OTP Verified! Login Success");
                } else {
                    alert("❌ Wrong OTP");
                }
            }
        });
    });

});