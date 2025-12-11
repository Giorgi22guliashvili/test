let number1 = prompt("enter corect number")

if (number1 == null) {
    alert("number is cancelled")
} else if (number1 === "") {
    alert("window is empty")
} else {
    if (isNaN(number1)) {
        alert("text is not number")
    } else {

        let number2 = prompt("enter corect number")
        if (number2 == null) {
            alert("number is cancelled")
        } else if (number2 === "") {
            alert("window is empty")
        } else {
            if (isNaN(number2)) {
                alert("text is not number")
            } else {
                let action = prompt(" enter actions +, -, /, *, **, %")
                if (action == null) {
                    alert("cancelled")
                } else if (action === "") {
                    alert("window is empty")
                } else {
                    let result;
                    switch (action) {
                        case "+":
                             result = Number(number1) + Number(number2)
                            alert(result)
                            break
                        case "-":
                            result = Number(number1) - Number(number2)
                            alert(result)
                            break
                        case "*":
                            result = Number(number1) * Number(number2)
                            alert(result)
                            break
                        case "/":
                            result = Number(number1) / Number(number2)
                            alert(result)
                            break
                        case "**":
                            result = Number(number1) ** Number(number2)
                            alert(result)
                            break
                        case "%":
                            result = Number(number1) % Number(number2)
                            alert(result)
                            break
                        default :
                           alert("unknown")
                    }
                }

            }
        }

    }
}