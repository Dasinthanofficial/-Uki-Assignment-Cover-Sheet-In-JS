
let finalResult = document.getElementById("result");
let addButton = document.getElementById("add");


addButton.addEventListener("click", () => {
    let showName = document.getElementById("moviename").value;
    let fshowName = showName.charAt(0);
    if (fshowName == "1" || fshowName == "2" || fshowName == "3" || fshowName == "4" || fshowName == "5" || fshowName == "6" || fshowName == "7" || fshowName == "8" || fshowName == "9" || fshowName == "0" || fshowName == "!" || fshowName == "@" || fshowName == "#" || fshowName == "$" || fshowName == "%" || fshowName == "^" || fshowName == "&" || fshowName == "*" || fshowName == "/") {
        finalResult.innerHTML = "Invalid TV Show Name";

    }
    else {
        finalResult.innerHTML = `${showName} has been added`;
    }

})

