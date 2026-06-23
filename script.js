// const transfer=document.getElementById("transfer")
// const output=document.getElementById("output")
// const phonepay=document.getElementById("phonepay")
// const pass=document.getElementById("pass")
// const amount=document.getElementById("amount")



// transfer.addEventListener("click",()=>{
//     if(phonepay.value===""&&pass.value===""&&amount.value===""){
//         alert("please enter the details")
//     }else{
//         output.innerHTML=""
//         const messages=[
//             "Connecting to bank...",
//             "Verifying account...",
//             "Processing transfer...",
//             "Transfer to DAYASAGAR MAJHI",
//             "SUCCESS"
//         ]
//         messages.forEach((message,index)=>{
//             setTimeout(()=>{
//                 output.innerHTML+=`<p>${message}</p>`
//             },index*3000)
//         })
//     }
    
// })

const transfer = document.getElementById("transfer");
const output = document.getElementById("output");
const phonepay = document.getElementById("phonepay");
const pass = document.getElementById("pass");
const amount = document.getElementById("amount");

transfer.addEventListener("click", () => {

    if (
        phonepay.value.trim() === "" ||
        pass.value.trim() === "" ||
        amount.value.trim() === ""
    ) {
        alert("Please enter all details");
        return;
    }

    output.innerHTML = "";

    document.body.classList.add("processing");

    transfer.disabled = true;
    transfer.innerText = "Processing...";

    const messages = [
        "🔄 Connecting to bank...",
        "🔐 Verifying account...",
        "💳 Processing transfer...",
        "👤 Transfer to DAYASAGAR MAJHI"
    ];

    messages.forEach((message, index) => {
        setTimeout(() => {
            output.innerHTML += `
                <div class="message">
                    ${message}
                </div>
            `;
        }, index * 2000);
    });

    setTimeout(() => {
        output.innerHTML += `
            <div class="success">
                ✅ PAYMENT SUCCESSFUL
                <br>
                ₹${amount.value} transferred successfully
            </div>
        `;

        document.body.classList.remove("processing");

        transfer.disabled = false;
        transfer.innerText = "Transfer";

    }, messages.length * 2000);
});